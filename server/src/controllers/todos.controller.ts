import type { Request, Response } from "express";
import type { Todo } from "@prisma/client";
import * as todosService from "../services/todos.service";
import { HttpError } from "../middleware/error.middleware";

function toDto(t: Todo) {
  return {
    id: t.id,
    title: t.title,
    completed: t.completed,
    dueRange: (t.dueStart || t.dueEnd) ? { start: t.dueStart ?? null, end: t.dueEnd ?? null } : null,
    tag: t.tag ?? null,
    note: t.note ?? null,
    createdAt: t.createdAt.getTime(),
    updatedAt: t.updatedAt.getTime(),
  };
}

export async function list(req: Request, res: Response) {
  const userId = req.user!.uid;
  const todos = await todosService.listTodos(userId);
  return res.json(todos.map(toDto));
}

export async function create(req: Request, res: Response) {
  const userId = req.user!.uid;
  const { title, dueRange, tag, note } = req.body ?? {};

  if (!title || typeof title !== "string" || !title.trim()) {
    throw new HttpError(400, "title is required");
  }

  const created = await todosService.createTodo(userId, {
    title: title.trim(),
    dueRange: dueRange ?? null,
    tag: tag ?? null,
    note: note ?? null,
  });

  return res.status(201).json(toDto(created));
}

export async function update(req: Request, res: Response) {
  const userId = req.user!.uid;
  const { id } = req.params;

  const updated = await todosService.updateTodo(userId, id, req.body ?? {});
  if (!updated) throw new HttpError(404, "Todo not found");

  return res.json(toDto(updated));
}

export async function remove(req: Request, res: Response) {
  const userId = req.user!.uid;
  const { id } = req.params;

  const ok = await todosService.deleteTodo(userId, id);
  if (!ok) throw new HttpError(404, "Todo not found");

  return res.status(204).send();
}
