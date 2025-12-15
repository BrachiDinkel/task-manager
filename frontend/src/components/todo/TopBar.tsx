import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { Lock, Search, Menu } from "lucide-react";

type Props = {
  search: string;
  onSearchChange: (value: string) => void;
};

export default function TopBar({ search, onSearchChange }: Props) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="w-full">
      {/* Black bar */}
      <div className="h-12 bg-black">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 sm:px-6">
          {/* "Checked" aligned to the far left */}
          <div className="text-sm font-semibold text-white absolute left-4">
            Checked
          </div>

          {/* Mobile menu icon */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-white/90 hover:bg-white/10 sm:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="py-6 sm:py-10">
            {/* Title + actions */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <h1 className="text-2xl font-extrabold leading-tight text-gray-900 sm:text-[28px]">
                My Tasks for the <br className="sm:hidden" />
                next month
              </h1>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                {/* Search */}
                <div className="relative w-full sm:w-[220px]">
                  <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                    <Search className="h-4 w-4 text-gray-800" />
                  </div>

                  <input
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search"
                    className="h-9 w-full rounded-md border border-gray-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-gray-300"
                  />
                </div>

                {/* Logout */}
                <button
                  onClick={async () => {
                    await logout();
                    navigate("/login", { replace: true });
                  }}
                  className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-md border border-gray-300 bg-white px-3 text-sm font-medium text-gray-800 hover:bg-gray-50 active:scale-[0.99] sm:w-auto"
                >
                  <Lock className="h-4 w-4 text-gray-800" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
