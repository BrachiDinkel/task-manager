type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline";
};

export default function Button({ variant = "primary", className = "", ...props }: Props) {
  const base =
    "h-[44px] px-4 rounded-[6px] text-sm font-semibold transition inline-flex items-center justify-center";

  const styles =
    variant === "primary"
      ? "bg-[#16C784] text-white hover:brightness-95"
      : "border border-gray-300 bg-white text-gray-800 hover:bg-gray-50";

  return <button className={`${base} w-full ${styles} ${className}`} {...props} />;
}
