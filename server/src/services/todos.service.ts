import { prisma } from "../config/prisma";
import type { CreateTodoInput, PatchTodoInput } from "../types/todos.types";

export async function listTodos(userId: string) {
  return prisma.todo.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function createTodo(userId: string, data: CreateTodoInput) {
  return prisma.todo.create({
    data: {
      userId,
      title: data.title,
      completed: false,
      dueStart: data.dueRange?.start ?? null,
      dueEnd: data.dueRange?.end ?? null,
      tag: data.tag ?? null,
      note: data.note ?? null,
    },
  });
}

export async function updateTodo(userId: string, id: string, patch: PatchTodoInput) {
  const data: Record<string, any> = {};

  if (typeof patch.title === "string") data.title = patch.title;
  if (typeof patch.completed === "boolean") data.completed = patch.completed;
  if ("dueRange" in patch) {
    data.dueStart = patch.dueRange?.start ?? null;
    data.dueEnd = patch.dueRange?.end ?? null;
  }

  if ("tag" in patch) data.tag = patch.tag;
  if ("note" in patch) data.note = patch.note;

  if (Object.keys(data).length === 0) {
    return prisma.todo.findFirst({ where: { id, userId } });
  }

  const result = await prisma.todo.updateMany({
    where: { id, userId },
    data,
  });

  if (result.count === 0) return null;

  return prisma.todo.findFirst({ where: { id, userId } });
}

export async function deleteTodo(userId: string, id: string) {
  const result = await prisma.todo.deleteMany({ where: { id, userId } });
  return result.count > 0;
}
