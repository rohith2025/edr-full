import { Bell, Shield } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">

      <div>
        <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
          Security Operations
        </h2>

        <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">
          Behavioural Endpoint Detection and Response
        </p>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden items-center gap-2 rounded-md border border-slate-200 px-3 py-1.5 sm:flex">
          <Shield size={14} className="text-cyan-700" />
          <span className="text-xs text-slate-600">
            AI-EDR Platform
          </span>
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <Bell size={19} strokeWidth={1.8} />
        </button>

        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-800">
          A
        </div>
      </div>
    </header>
  );
}

export default Navbar;
