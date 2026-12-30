import { useMemo, useState } from "react";
import { RefreshCw, Search } from "lucide-react";

import PageHeader from "../components/layout/PageHeader";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";
import Button from "../components/common/Button";
import StatusBadge from "../components/common/StatusBadge";

import useAlerts from "../hooks/useAlerts";

function Alerts() {
  const { alerts, loading, error, refresh } = useAlerts();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const filteredAlerts = useMemo(() => {
    return alerts.filter((alert) => {
      const matchesSearch =
        String(alert.endpointId || "")
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        String(alert.description || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        filter === "ALL" ||
        String(alert.status || "").toUpperCase() === filter;

      return matchesSearch && matchesFilter;
    });
  }, [alerts, search, filter]);

  if (loading) {
    return <Loading message="Loading security alerts..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Security Alerts"
        description="Review suspicious activity and detected security risks."
        action={
          <Button variant="secondary" onClick={refresh}>
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </Button>
        }
      />

      {error && <ErrorMessage message={error} />}

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search endpoint or alert description..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 outline-none focus:border-cyan-500"
          />
        </div>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-cyan-500"
        >
          <option value="ALL">All statuses</option>
          <option value="OPEN">Open</option>
          <option value="INVESTIGATING">Investigating</option>
          <option value="RESOLVED">Resolved</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-semibold text-slate-900">Alert Records</h2>
          <p className="mt-1 text-sm text-slate-600">
            {filteredAlerts.length} records found
          </p>
        </div>

        {filteredAlerts.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-600">
            No alerts found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-5 py-3 font-medium">Endpoint</th>
                  <th className="px-5 py-3 font-medium">Prediction</th>
                  <th className="px-5 py-3 font-medium">Risk Score</th>
                  <th className="px-5 py-3 font-medium">Risk Level</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {filteredAlerts.map((alert) => (
                  <tr key={alert._id} className="hover:bg-slate-100/40">
                    <td className="px-5 py-4 text-slate-900">
                      {alert.endpointId || "Unknown"}
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {alert.prediction || "Unknown"}
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {alert.riskScore ?? "—"}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={alert.riskLevel} />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={alert.status} />
                    </td>

                    <td className="px-5 py-4 text-slate-600">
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
      </div>
    </div>
  );
}

export default Alerts;
