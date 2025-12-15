import { useEffect, useMemo, useState } from "react";
import TopBar from "../components/todo/TopBar";
import Section from "../components/todo/Section";
import TaskTable from "../components/todo/TaskTable";
import type { Todo } from "../types/todo";
import type { DraftTodo } from "../components/todo/TaskRow";
import * as todosService from "../services/todos.service";
import * as weatherService from "../services/weather.service";
import type { WeatherResult } from "../types/weather";
import { useSnackbar } from "../contexts/SnackbarContext";

const EMPTY_DRAFT: DraftTodo = {
  title: "",
  dueRange: null,
  tag: null,
  note: "",
};

export default function TodoPage() {
  const { success, error, info } = useSnackbar();

  const [loading, setLoading] = useState(true);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<DraftTodo>(EMPTY_DRAFT);

  const [isAdding, setIsAdding] = useState(false);
  const [createDraft, setCreateDraft] = useState<DraftTodo>(EMPTY_DRAFT);
  const [weatherById, setWeatherById] = useState<Record<string, WeatherResult | null>>({});

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await todosService.listTodos();
        setTodos(data);
      } catch (e) {
        console.error("Failed to load todos", e);
        error("Failed to load tasks");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return todos;

    return todos.filter(
      (t) => t.title.toLowerCase().includes(q) || (t.note ?? "").toLowerCase().includes(q)
    );
  }, [todos, search]);

  const todosToDo = useMemo(() => filtered.filter((t) => !t.completed), [filtered]);
  const todosDone = useMemo(() => filtered.filter((t) => t.completed), [filtered]);

  useEffect(() => {
    if (loading) return;

    (async () => {
      const list = filtered.slice(0, 30);

      for (const t of list) {
        if (weatherById[t.id] !== undefined) continue;

        try {
          const w = await weatherService.getWeatherForText(t.title);
          setWeatherById((p) => ({ ...p, [t.id]: w }));
        } catch {
          setWeatherById((p) => ({ ...p, [t.id]: null }));
        }
      }
    })();
  }, [loading, filtered]);

  async function refresh() {
    try {
      const data = await todosService.listTodos();
      setTodos(data);
    } catch (e) {
      console.error("Failed to refresh todos", e);
      error("Failed to refresh tasks");
    }
  }

  async function toggle(id: string) {
    const current = todos.find((t) => t.id === id);
    if (!current) return;

    try {
      await todosService.updateTodo(id, { completed: !current.completed });
      await refresh();
      success(current.completed ? "Marked as not done" : "Marked as done");
    } catch (e) {
      console.error("Failed to toggle todo", e);
      error("Failed to update task");
    }
  }

  async function remove(id: string) {
    const current = todos.find((t) => t.id === id);

    try {
      await todosService.deleteTodo(id);
      await refresh();
      success(current ? `Deleted: ${current.title}` : "Task deleted");
    } catch (e) {
      console.error("Failed to delete todo", e);
      error("Failed to delete task");
    }
  }

  function startEdit(id: string) {
    const t = todos.find((x) => x.id === id);
    if (!t) return;

    setEditingId(id);
    setEditDraft({
      title: t.title,
      dueRange: t.dueRange,
      tag: t.tag,
      note: t.note ?? "",
    });
  }

  async function saveEdit(id: string) {
    const title = editDraft.title.trim();
    if (!title) {
      info("Title is required");
      return;
    }

    const prev = todos.find((t) => t.id === id);
    const prevTitle = prev?.title ?? "";

    const cleanDue =
      editDraft.dueRange && (editDraft.dueRange.start || editDraft.dueRange.end)
        ? editDraft.dueRange
        : null;

    try {
      await todosService.updateTodo(id, {
        title,
        dueRange: cleanDue,
        tag: editDraft.tag,
        note: editDraft.note.trim() ? editDraft.note.trim() : null,
      });

      setEditingId(null);
      setEditDraft(EMPTY_DRAFT);
      await refresh();
      success("Task saved");

      if (title !== prevTitle) {
        weatherService.invalidateWeather(prevTitle);

        try {
          const w = await weatherService.getWeatherForText(title);
          setWeatherById((p) => ({ ...p, [id]: w ?? null }));
        } catch {
          setWeatherById((p) => ({ ...p, [id]: null }));
        }
      }
    } catch (e) {
      console.error("Failed to save edit", e);
      error("Failed to save task");
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setEditDraft(EMPTY_DRAFT);
  }

  function openAddRow() {
    setIsAdding(true);
    setCreateDraft(EMPTY_DRAFT);
  }

  async function create() {
    const title = createDraft.title.trim();
    if (!title) {
      info("Title is required");
      return;
    }

    const cleanDue =
      createDraft.dueRange && (createDraft.dueRange.start || createDraft.dueRange.end)
        ? createDraft.dueRange
        : null;

    try {
      await todosService.createTodo({
        title,
        dueRange: cleanDue,
        tag: createDraft.tag,
        note: createDraft.note.trim() ? createDraft.note.trim() : null,
      });

      setIsAdding(false);
      setCreateDraft(EMPTY_DRAFT);
      await refresh();
      success("Task created");
    } catch (e) {
      console.error("Failed to create todo", e);
      error("Failed to create task");
    }
  }

  function cancelCreate() {
    setIsAdding(false);
    setCreateDraft(EMPTY_DRAFT);
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <TopBar search={search} onSearchChange={setSearch} />

      <div className="px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto -mt-6 pb-16">
          <button
            onClick={openAddRow}
            className="mt-3 inline-flex h-9 items-center gap-2 rounded-md bg-emerald-500 px-4 text-sm font-semibold text-white hover:bg-emerald-600 active:scale-[0.99]"
          >
            + Add task
          </button>

          {loading ? (
            <div className="mt-10 text-sm text-gray-500">Loading...</div>
          ) : (
            <>
              <Section title="Tasks to do" defaultOpen>
                <TaskTable
                  todos={todosToDo}
                  onToggle={toggle}
                  onDelete={remove}
                  onEdit={startEdit}
                  editingId={editingId}
                  editDraft={editDraft}
                  setEditDraft={setEditDraft}
                  onSaveEdit={saveEdit}
                  onCancelEdit={cancelEdit}
                  isAdding={isAdding}
                  createDraft={createDraft}
                  setCreateDraft={setCreateDraft}
                  onCreate={create}
                  onCancelCreate={cancelCreate}
                  weatherById={weatherById}
                />
              </Section>

              <Section title="Tasks done" defaultOpen>
                <TaskTable
                  todos={todosDone}
                  onToggle={toggle}
                  onDelete={remove}
                  onEdit={startEdit}
                  editingId={editingId}
                  editDraft={editDraft}
                  setEditDraft={setEditDraft}
                  onSaveEdit={saveEdit}
                  onCancelEdit={cancelEdit}
                  isAdding={false}
                  createDraft={createDraft}
                  setCreateDraft={setCreateDraft}
                  onCreate={create}
                  onCancelCreate={cancelCreate}
                  weatherById={weatherById}
                />
              </Section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
