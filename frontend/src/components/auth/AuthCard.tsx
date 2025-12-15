type Props = { children: React.ReactNode };

export default function AuthCard({ children }: Props) {
  return (
    <div className="w-full max-w-[420px] bg-white border border-gray-200 rounded-lg shadow-sm px-7 py-7">
      {children}
    </div>
  );
}
