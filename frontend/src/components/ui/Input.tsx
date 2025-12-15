type Props = React.InputHTMLAttributes<HTMLInputElement>;

export default function Input({ className = "", ...props }: Props) {
  return (
    <input
      className={`w-full h-[42px] rounded-[6px] border border-[#D9D9D9] bg-white px-3 text-sm outline-none
      placeholder:text-gray-400
      focus:border-[#16C784] focus:ring-4 focus:ring-[#16C784]/15 ${className}`}
      {...props}
    />
  );
}
