import type {
  Todo,
  CreateTodoInput,
  PatchTodoInput,
} from "../types/todo";
import { getIdToken } from "./auth.service";

const API_URL = import.meta.env.VITE_API_URL as string;
if (!API_URL) {
  throw new Error("Missing VITE_API_URL. Please set it in frontend/.env");
}

async function getAuthHeaders() {
  const token = await getIdToken();
  if (!token) throw new Error("Not authenticated");

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

async function parseError(res: Response) {
  const text = await res.text();
  try {
    const json = JSON.parse(text);
    return json?.message ? String(json.message) : text;
  } catch {
    return text || `${res.status} ${res.statusText}`;
  }
}

export async function listTodos(): Promise<Todo[]> {
  const res = await fetch(`${API_URL}/api/todos`, {
    headers: await getAuthHeaders(),
  });

  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function createTodo(
  input: CreateTodoInput
): Promise<Todo> {
  const res = await fetch(`${API_URL}/api/todos`, {
    method: "POST",
    headers: await getAuthHeaders(),
    body: JSON.stringify(input),
  });

  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function updateTodo(
  id: string,
  patch: PatchTodoInput
): Promise<Todo> {
  const res = await fetch(`${API_URL}/api/todos/${id}`, {
    method: "PATCH",
    headers: await getAuthHeaders(),
    body: JSON.stringify(patch),
  });

  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function deleteTodo(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/todos/${id}`, {
    method: "DELETE",
    headers: await getAuthHeaders(),
  });

  if (!res.ok) throw new Error(await parseError(res));
}
