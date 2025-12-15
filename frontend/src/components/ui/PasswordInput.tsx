// src/components/auth/PasswordInput.tsx
import { useState } from "react";
import Input from "../ui/Input";

type Props = React.InputHTMLAttributes<HTMLInputElement>;

function EyeIcon({ off }: { off: boolean }) {
  return off ? (
    <svg width="18" height="18" viewBox="0 0 24 24" className="text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 3l18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.1A10.5 10.5 0 0 1 12 5c7 0 10 7 10 7a18 18 0 0 1-4.1 5.2" />
      <path d="M6.2 6.2C3.6 8.2 2 12 2 12s3 7 10 7c1 0 1.9-.1 2.7-.3" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" className="text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function PasswordInput({ className = "", ...props }: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        {...props}
        type={visible ? "text" : "password"}   
        className={`pr-10 ${className}`}
      />
      <button
        type="button"
        onClick={() => setVisible(v => !v)}
        className="absolute right-3 top-1/2 -translate-y-1/2"
        aria-label={visible ? "Hide password" : "Show password"}
      >
        <EyeIcon off={!visible} />
      </button>
    </div>
  );
}
