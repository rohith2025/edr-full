import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import StatusBadge from "../common/StatusBadge";

function RecentAlerts({ alerts = [] }) {
  const recentAlerts = [...alerts]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    )
    .slice(0, 5);

  return (
    <section className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70">
      <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-white">
            Recent Alerts
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Latest security events
          </p>
        </div>

        <Link
          to="/alerts"
          className="flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300"
        >
          View all
          <ArrowUpRight size={14} />
        </Link>
      </div>

      {recentAlerts.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <p className="text-sm text-slate-400">
            No security alerts recorded.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            New alerts will appear here when detected.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-slate-950/50">
              <tr className="text-xs text-slate-500">
                <th className="px-5 py-3 font-medium">Endpoint</th>
                <th className="px-5 py-3 font-medium">Risk</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Time</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800">
              {recentAlerts.map((alert) => (
                <tr key={alert._id} className="hover:bg-slate-800/40">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-200">
                      {alert.endpointId || "Unknown endpoint"}
                    </p>
                    <p className="mt-1 max-w-52 truncate text-xs text-slate-500">
                      {alert.description || "Suspicious activity detected"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={alert.riskLevel || "UNKNOWN"} />
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={alert.status || "OPEN"} />
                  </td>

                  <td className="px-5 py-4 text-xs text-slate-400">
                    {alert.createdAt
                      ? new Date(alert.createdAt).toLocaleString()
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default RecentAlerts;
