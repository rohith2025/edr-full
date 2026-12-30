import { RefreshCw, Activity } from "lucide-react";

import PageHeader from "../components/layout/PageHeader";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";
import Button from "../components/common/Button";
import StatusBadge from "../components/common/StatusBadge";

import useTelemetry from "../hooks/useTelemetry";

function Telemetry() {
  const { telemetry, loading, error, refresh } = useTelemetry();

  if (loading) {
    return <Loading message="Loading telemetry records..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Telemetry"
        description="Inspect system activity collected by the endpoint monitoring agent."
        action={
          <Button variant="secondary" onClick={refresh}>
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </Button>
        }
      />

      {error && <ErrorMessage message={error} />}

      <div className="rounded-xl border border-slate-800 bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div>
            <h2 className="font-semibold text-white">
              Telemetry Records
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Latest records received from monitored endpoints
            </p>
          </div>

          <Activity className="text-cyan-400" size={22} />
        </div>

        {telemetry.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-400">
            No telemetry records available. Start your endpoint agent.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left text-sm">
              <thead className="bg-slate-800/60 text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Endpoint</th>
                  <th className="px-4 py-3 font-medium">Processes</th>
                  <th className="px-4 py-3 font-medium">CPU Avg.</th>
                  <th className="px-4 py-3 font-medium">Memory Avg.</th>
                  <th className="px-4 py-3 font-medium">Network</th>
                  <th className="px-4 py-3 font-medium">Prediction</th>
                  <th className="px-4 py-3 font-medium">Risk</th>
                  <th className="px-4 py-3 font-medium">Timestamp</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800">
                {telemetry.map((record) => (
                  <tr
                    key={record._id}
                    className="hover:bg-slate-800/40"
                  >
                    <td className="px-4 py-4 text-white">
                      {record.endpointId || "Unknown"}
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {record.processCount ?? "—"}
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {record.averageProcessCpu != null
                        ? `${Number(record.averageProcessCpu).toFixed(2)}%`
                        : "—"}
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {record.averageProcessMemory != null
                        ? `${Number(record.averageProcessMemory).toFixed(2)}%`
                        : "—"}
                    </td>

                    <td className="px-4 py-4 text-slate-300">
                      {record.networkConnections ?? "—"}
                    </td>

                    <td className="px-4 py-4">
                      <StatusBadge status={record.prediction} />
                    </td>

                    <td className="px-4 py-4">
                      <div className="space-y-1">
                        <StatusBadge status={record.riskLevel} />
                        <p className="text-xs text-slate-500">
                          Score: {record.riskScore ?? "—"}
                        </p>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-slate-400">
                      {record.createdAt
                        ? new Date(record.createdAt).toLocaleString()
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Telemetry;
