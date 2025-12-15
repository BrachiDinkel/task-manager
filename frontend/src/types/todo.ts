export type TodoTag = "Low" | "Medium" | "High" | "Urgent" | "Not urgent" | null;

export type DateRange = {
  start: string | null;
  end: string | null;
};

export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  dueRange: DateRange | null;
  tag: TodoTag;
  note: string | null;
  createdAt: number;
  updatedAt: number;
};

export type CreateTodoInput = {
  title: string;
  dueRange?: DateRange | null;
  tag?: TodoTag;
  note?: string | null;
};

export type PatchTodoInput = Partial<Pick<Todo, "title" | "completed" | "dueRange" | "tag" | "note">>;
