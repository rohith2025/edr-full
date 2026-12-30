import { NavLink } from "react-router-dom";
import {
  ShieldCheck,
  LayoutDashboard,
  Monitor,
  ShieldAlert,
  Activity,
  Settings,
  CircleDot,
} from "lucide-react";

const navigation = [
  {
    label: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    label: "Endpoints",
    path: "/endpoints",
    icon: Monitor,
  },
  {
    label: "Alerts",
    path: "/alerts",
    icon: ShieldAlert,
  },
  {
    label: "Telemetry",
    path: "/telemetry",
    icon: Activity,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

function Sidebar() {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-slate-800 bg-slate-950 md:fixed md:inset-y-0 md:left-0 md:w-64 md:border-b-0 md:border-r">

      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-slate-800 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10">
          <ShieldCheck size={22} className="text-cyan-400" />
        </div>

        <div>
          <h1 className="text-base font-semibold tracking-wide text-white">
            AI-EDR
          </h1>
          <p className="text-[11px] text-slate-500">
            Endpoint Security Platform
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-3 py-5">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>

        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-cyan-500/10 text-cyan-400"
                      : "text-slate-400 hover:bg-slate-900 hover:text-slate-100"
                  }`
                }
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Endpoint information */}
      <div className="mt-auto hidden p-4 md:block">
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
          <p className="mb-3 text-xs font-medium text-slate-400">
            MONITORED ENDPOINT
          </p>

          <div className="flex items-center gap-2">
            <CircleDot size={15} className="text-green-400" />

            <span className="text-sm font-medium text-slate-200">
              MAC-001
            </span>
          </div>

          <p className="mt-2 text-xs text-slate-500">
            Endpoint identifier
          </p>
        </div>

        <p className="mt-4 text-center text-[11px] text-slate-600">
          AI-EDR Platform · v1.0
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
