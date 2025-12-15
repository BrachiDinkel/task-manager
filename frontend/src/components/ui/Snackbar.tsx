import { useEffect, useState } from "react";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";

export type SnackbarType = "success" | "error" | "info";

export type SnackbarItem = {
  id: string;
  message: string;
  type: SnackbarType;
  durationMs?: number; 
};

type Props = {
  item: SnackbarItem;
  onClose: (id: string) => void;
};

function styles(type: SnackbarType) {
  switch (type) {
    case "success":
      return "bg-emerald-600 text-white";
    case "error":
      return "bg-rose-600 text-white";
    case "info":
    default:
      return "bg-gray-900 text-white";
  }
}

function Icon({ type }: { type: SnackbarType }) {
  const cls = "h-4 w-4 opacity-95";
  if (type === "success") return <CheckCircle2 className={cls} />;
  if (type === "error") return <AlertTriangle className={cls} />;
  return <Info className={cls} />;
}

export default function Snackbar({ item, onClose }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // enter animation
    const t = requestAnimationFrame(() => setOpen(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <div
      role="status"
      className={[
        "pointer-events-auto flex items-center gap-2 rounded-md px-3 py-2 shadow-lg",
        "border border-white/10",
        styles(item.type),
        "transition-all duration-200 ease-out",
        open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
      ].join(" ")}
    >
      <Icon type={item.type} />
      <div className="text-sm leading-5">{item.message}</div>

      <button
        type="button"
        onClick={() => {
          setOpen(false);
          setTimeout(() => onClose(item.id), 180);
        }}
        className="ml-2 inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-white/10"
        aria-label="Close"
        title="Close"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
