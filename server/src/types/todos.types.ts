export type DateRange = { start: string | null; end: string | null };

export type CreateTodoInput = {
  title: string;
  dueRange?: DateRange | null;
  tag?: string | null;
  note?: string | null;
};

export type PatchTodoInput = Partial<{
  title: string;
  completed: boolean;
  dueRange: DateRange | null;
  tag: string | null;
  note: string | null;
}>;
