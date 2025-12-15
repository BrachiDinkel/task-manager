import { useState } from "react";

type Props = {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
};

export default function Section({ title, defaultOpen = true, children }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="mt-8">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 text-sm font-semibold text-gray-800"
      >
        <span>{title}</span>
        <span className="text-gray-500">{open ? "▾" : "▸"}</span>
      </button>

      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}
