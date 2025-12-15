import authIllustration from "../../assets/auth-illustration.png";

type Props = {
  children: React.ReactNode;
  rightContent?: React.ReactNode;
};

export default function AuthLayout({ children, rightContent }: Props) {
  return (
    <div className="min-h-screen bg-[#F3F4F6] relative">
      <div className="absolute top-6 left-8 text-sm font-semibold text-gray-900">
        Checked
      </div>

      <div className="flex justify-center pt-24 px-8">
        <div className="w-full max-w-[1200px] grid grid-cols-[420px_1fr] gap-x-32">
          {children}

          <div className="flex justify-center pt-20">
            {rightContent ?? (
              <img
                src={authIllustration}
                alt="Auth illustration"
                className="w-[420px] h-[420px] object-contain"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
