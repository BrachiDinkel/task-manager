import React from "react";
import { formatDueRange, applyDateClick } from "../../lib/dateFormat";
import type { Todo, DateRange, TodoTag } from "../../types/todo";
import { Check, X, Pencil, Trash2 } from "lucide-react";
import type { WeatherResult } from "../../types/weather";

export type DraftTodo = {
  title: string;
  dueRange: DateRange | null;
  tag: TodoTag;
  note: string;
};

type Props = {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: () => void;

  isEditing: boolean;
  draft?: DraftTodo;
  setDraft?: React.Dispatch<React.SetStateAction<DraftTodo>>;

  onSave: () => void;
  onCancel: () => void;

  weather?: WeatherResult | null;
};

function tagStyle(tag: Todo["tag"]) {
  switch (tag) {
    case "Low":
      return "bg-gray-200 text-gray-700";
    case "Medium":
      return "bg-yellow-200 text-yellow-800";
    case "High":
      return "bg-pink-200 text-pink-800";
    case "Urgent":
      return "bg-red-200 text-red-800";
    case "Not urgent":
      return "bg-slate-200 text-slate-700";
    default:
      return "bg-transparent text-gray-500";
  }
}

export default function TaskRow({
  todo,
  onToggle,
  onDelete,
  onEdit,
  isEditing,
  draft,
  setDraft,
  onSave,
  onCancel,
  weather,
}: Props) {
  const canEdit = isEditing && draft && setDraft;
  const dueText = formatDueRange(todo.dueRange);

  return (
    <div className="grid grid-cols-[40px_1fr_160px_140px_160px_140px] items-center gap-2 border-t border-gray-100 px-4 py-2">
      <input
        type="checkbox"
        className="accent-emerald-500"
        checked={todo.completed}
        onChange={onToggle}
      />

      <div className="min-w-0">
        {canEdit ? (
          <input
            value={draft.title}
            onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
            className="h-8 w-full rounded-md border border-gray-200 px-3 text-sm"
          />
        ) : (
          <div className={`truncate text-sm ${todo.completed ? "line-through text-gray-400" : ""}`}>
            {todo.title}
          </div>
        )}
      </div>
      <div>
        {canEdit ? (
          <input
            type="date"
            value={draft.dueRange?.end ?? draft.dueRange?.start ?? ""}
            onChange={(e) => {
              const selected = e.target.value;
              if (!selected) {
                setDraft((p) => ({ ...p, dueRange: null }));
                return;
              }
              setDraft((p) => ({
                ...p,
                dueRange: applyDateClick(p.dueRange, selected),
              }));
            }}
            className="h-8 w-full rounded-md border border-gray-200 px-2 text-sm"
          />
        ) : (
          <div className="text-sm text-gray-700">{dueText}</div>
        )}
      </div>
      <div>
        {canEdit ? (
          <select
            value={draft.tag ?? ""}
            onChange={(e) => setDraft((p) => ({ ...p, tag: (e.target.value || null) as TodoTag }))}
            className="h-8 w-full rounded-md border border-gray-200 px-2 text-sm"
          >
            <option value="">—</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
            <option value="Not urgent">Not urgent</option>
          </select>
        ) : (
          todo.tag && (
            <span className={`inline-flex h-5 items-center rounded px-2 text-xs ${tagStyle(todo.tag)}`}>
              {todo.tag}
            </span>
          )
        )}
      </div>
      <div className="truncate text-sm text-gray-500">
        {todo.note}
        {weather ? ` (* ${Math.round(weather.tempC)} °C)` : ""}
      </div>
      <div className="flex justify-end gap-3">
        {isEditing ? (
          <>
            <button onClick={onSave}><Check className="h-4 w-4" /></button>
            <button onClick={onCancel}><X className="h-4 w-4" /></button>
          </>
        ) : (
          <>
            <button onClick={onEdit}><Pencil className="h-4 w-4" /></button>
            <button onClick={onDelete}><Trash2 className="h-4 w-4" /></button>
          </>
        )}
      </div>
    </div>
  );
}
