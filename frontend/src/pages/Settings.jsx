import { Settings as SettingsIcon, Server, Database, BrainCircuit } from "lucide-react";

import PageHeader from "../components/layout/PageHeader";
import StatusBadge from "../components/common/StatusBadge";

function Settings() {
  const apiUrl = import.meta.env.VITE_API_URL || "Not configured";

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="View the configuration of your AI-EDR application."
      />

      <div className="rounded-xl border border-slate-800 bg-slate-900">
        <div className="flex items-center gap-3 border-b border-slate-800 p-5">
          <SettingsIcon className="text-cyan-400" size={22} />
          <div>
            <h2 className="font-semibold text-white">
              Application Configuration
            </h2>
            <p className="text-sm text-slate-400">
              Current frontend configuration
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-800">
          <div className="flex items-center gap-4 p-5">
            <Server className="text-slate-400" size={21} />

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-white">
                Backend API
              </p>
              <p className="break-all text-sm text-slate-400">
                {apiUrl}
              </p>
            </div>

            <StatusBadge
              status={apiUrl === "Not configured" ? "OFFLINE" : "CONFIGURED"}
            />
          </div>

          <div className="flex items-center gap-4 p-5">
            <Database className="text-slate-400" size={21} />

            <div className="flex-1">
              <p className="text-sm font-medium text-white">
                Database
              </p>
              <p className="text-sm text-slate-400">
                MongoDB connection is managed by the backend.
              </p>
            </div>
            <StatusBadge status="BACKEND MANAGED" />
          </div>

          <div className="flex items-center gap-4 p-5">
            <BrainCircuit className="text-slate-400" size={21} />

            <div className="flex-1">
              <p className="text-sm font-medium text-white">
                Machine Learning Engine
              </p>
              <p className="text-sm text-slate-400">
                Python API configured through the backend.
              </p>
            </div>
            <StatusBadge status="BACKEND MANAGED" />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
        <h2 className="font-semibold text-white">About AI-EDR</h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          AI-Driven Behavioural Endpoint Detection and Response
          Framework. The application collects endpoint telemetry,
          evaluates behavioural activity using a machine learning
          model and displays detected security risks.
        </p>
        <p className="mt-4 text-xs text-slate-500">
          Frontend version 1.0.0
        </p>
      </div>
    </div>
  );
}

export default Settings;
