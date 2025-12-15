import React from "react";
import type { Todo } from "../../types/todo";
import TaskRow, { type DraftTodo } from "./TaskRow";
import { AlignJustify, Calendar, Tag, AlignLeft } from "lucide-react";
import type { WeatherResult } from "../../types/weather";
import { applyDateClick } from "../../lib/dateFormat";

type Props = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;

  editingId: string | null;
  editDraft: DraftTodo;
  setEditDraft: React.Dispatch<React.SetStateAction<DraftTodo>>;
  onSaveEdit: (id: string) => void;
  onCancelEdit: () => void;

  isAdding: boolean;
  createDraft: DraftTodo;
  setCreateDraft: React.Dispatch<React.SetStateAction<DraftTodo>>;
  onCreate: () => void;
  onCancelCreate: () => void;

  weatherById: Record<string, WeatherResult | null>;
};

export default function TaskTable({
  todos,
  onToggle,
  onDelete,
  onEdit,
  editingId,
  editDraft,
  setEditDraft,
  onSaveEdit,
  onCancelEdit,
  isAdding,
  createDraft,
  setCreateDraft,
  onCreate,
  onCancelCreate,
  weatherById,
}: Props) {
  return (
    <div className="rounded-md border border-gray-200 bg-white shadow-sm">
      <div className="grid grid-cols-[40px_1fr_160px_140px_160px_140px] items-center gap-2 border-b border-gray-100 px-4 py-2 text-[11px] text-gray-500">
        <div>
          <input type="checkbox" className="accent-emerald-500" disabled />
        </div>

        <div className="flex items-center gap-2">
          <AlignJustify className="h-4 w-4 text-gray-800" />
          <span>Task name</span>
        </div>

        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-gray-800" />
          <span>Due date</span>
        </div>

        <div className="flex items-center gap-2">
          <Tag className="h-4 w-4 text-gray-800" />
          <span>Tag</span>
        </div>

        <div className="flex items-center gap-2">
          <AlignLeft className="h-4 w-4 text-gray-800" />
          <span>Note</span>
        </div>

        <div className="text-right pr-1">Actions</div>
      </div>

      <div>
        {todos.map((t) => {
          const isEditing = editingId === t.id;

          return (
            <TaskRow
              key={t.id}
              todo={t}
              onToggle={() => onToggle(t.id)}
              onDelete={() => onDelete(t.id)}
              onEdit={() => onEdit(t.id)}
              isEditing={isEditing}
              draft={isEditing ? editDraft : undefined}
              setDraft={isEditing ? setEditDraft : undefined}
              onSave={() => onSaveEdit(t.id)}
              onCancel={onCancelEdit}
              weather={weatherById[t.id]}
            />
          );
        })}
        {isAdding && (
          <div className="grid grid-cols-[40px_1fr_160px_140px_160px_140px] items-center gap-2 border-t border-gray-100 px-4 py-2">
            <div>
              <input type="checkbox" className="accent-emerald-500" disabled />
            </div>

            <input
              autoFocus
              value={createDraft.title}
              onChange={(e) => setCreateDraft((p) => ({ ...p, title: e.target.value }))}
              placeholder="Write a task here..."
              className="h-8 w-full rounded-md border border-emerald-300 px-3 text-sm outline-none focus:border-emerald-400"
              onKeyDown={(e) => {
                if (e.key === "Enter") onCreate();
                if (e.key === "Escape") onCancelCreate();
              }}
            />
            <input
              type="date"
              value={createDraft.dueRange?.end ?? createDraft.dueRange?.start ?? ""}
              onChange={(e) => {
                const selected = e.target.value;
                if (!selected) {
                  setCreateDraft((p) => ({ ...p, dueRange: null }));
                  return;
                }
                setCreateDraft((p) => ({
                  ...p,
                  dueRange: applyDateClick(p.dueRange, selected),
                }));
              }}
              className="h-8 w-full rounded-md border border-gray-200 px-2 text-sm outline-none focus:border-gray-300"
            />

            <select
              value={createDraft.tag ?? ""}
              onChange={(e) =>
                setCreateDraft((p) => ({ ...p, tag: (e.target.value || null) as Todo["tag"] }))
              }
              className="h-8 w-full rounded-md border border-gray-200 px-2 text-sm outline-none focus:border-gray-300"
            >
              <option value="">—</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Urgent">Urgent</option>
              <option value="Not urgent">Not urgent</option>
            </select>

            <input
              value={createDraft.note}
              onChange={(e) => setCreateDraft((p) => ({ ...p, note: e.target.value }))}
              placeholder="Note"
              className="h-8 w-full rounded-md border border-gray-200 px-3 text-sm outline-none focus:border-gray-300"
            />

            <div className="flex justify-end gap-3 pr-1">
              <button
                type="button"
                onClick={onCreate}
                className="text-[12px] font-semibold text-emerald-600 hover:underline"
              >
                Save
              </button>
              <button
                type="button"
                onClick={onCancelCreate}
                className="text-[12px] font-semibold text-gray-600 hover:underline"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
