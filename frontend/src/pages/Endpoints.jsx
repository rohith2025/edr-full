import { useMemo } from "react";
import { Monitor, RefreshCw } from "lucide-react";

import PageHeader from "../components/layout/PageHeader";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";
import Button from "../components/common/Button";
import StatusBadge from "../components/common/StatusBadge";

import useTelemetry from "../hooks/useTelemetry";

function Endpoints() {
  const { telemetry, loading, error, refresh } = useTelemetry();

  const endpoints = useMemo(() => {
    const grouped = {};

    telemetry.forEach((record) => {
      const id = record.endpointId || "Unknown";

      if (
        !grouped[id] ||
        new Date(record.createdAt) >
          new Date(grouped[id].createdAt)
      ) {
        grouped[id] = record;
      }
    });

    return Object.values(grouped).map((record) => {
      const lastSeen = new Date(record.createdAt).getTime();
      const isOnline =
        Number.isFinite(lastSeen) &&
        Date.now() - lastSeen <= 15000;

      return {
        ...record,
        status: isOnline ? "ONLINE" : "OFFLINE",
      };
    });
  }, [telemetry]);

  if (loading) {
    return <Loading message="Loading endpoints..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Endpoints"
        description="View monitored devices and their latest telemetry activity."
        action={
          <Button variant="secondary" onClick={refresh}>
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </Button>
        }
      />

      {error && <ErrorMessage message={error} />}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {endpoints.length === 0 ? (
          <div className="col-span-full rounded-xl border border-slate-200 bg-white p-10 text-center">
            <Monitor className="mx-auto mb-3 text-slate-500" size={30} />
            <p className="text-slate-700">No endpoints found.</p>
            <p className="mt-1 text-sm text-slate-500">
              Start your endpoint agent to send telemetry.
            </p>
          </div>
        ) : (
          endpoints.map((endpoint) => (
            <div
              key={endpoint.endpointId}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-slate-100 p-3 text-cyan-700">
                    <Monitor size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {endpoint.endpointId}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Monitored endpoint
                    </p>
                  </div>
                </div>

                <StatusBadge status={endpoint.status} />
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Risk level</span>
                  <StatusBadge status={endpoint.riskLevel} />
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Risk score</span>
                  <span className="text-slate-900">
                    {endpoint.riskScore ?? "—"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Last activity</span>
                  <span className="text-slate-700">
                    {endpoint.createdAt
                      ? new Date(endpoint.createdAt).toLocaleString()
                      : "—"}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Endpoints;
