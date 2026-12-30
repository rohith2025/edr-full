import { Monitor, Clock3 } from "lucide-react";
import StatusBadge from "../common/StatusBadge";

function EndpointStatus({ telemetry = [] }) {
  const latestByEndpoint = Object.values(
    telemetry.reduce((result, item) => {
      const id = item.endpointId || "UNKNOWN";

      if (
        !result[id] ||
        new Date(item.createdAt || 0) >
          new Date(result[id].createdAt || 0)
      ) {
        result[id] = item;
      }

      return result;
    }, {})
  );

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/70">
      <div className="border-b border-slate-800 px-5 py-4">
        <h2 className="text-base font-semibold text-white">
          Monitored Endpoints
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Latest reported endpoint activity
        </p>
      </div>

      {latestByEndpoint.length === 0 ? (
        <div className="px-5 py-10 text-center text-sm text-slate-500">
          No endpoint telemetry available.
        </div>
      ) : (
        <div className="divide-y divide-slate-800">
          {latestByEndpoint.map((item) => {
            const lastSeen = new Date(item.createdAt);
            const isValidDate = !Number.isNaN(lastSeen.getTime());

            const isOnline =
              isValidDate &&
              Date.now() - lastSeen.getTime() <= 15000;

            return (
              <div
                key={item.endpointId}
                className="flex items-center justify-between gap-3 px-5 py-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-lg bg-slate-800 p-2.5">
                    <Monitor size={19} className="text-slate-300" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-200">
                      {item.endpointId}
                    </p>

                    <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock3 size={12} />
                      {isValidDate
                        ? lastSeen.toLocaleTimeString()
                        : "Time unavailable"}
                    </div>
                  </div>
                </div>

                <StatusBadge
                  status={isOnline ? "ONLINE" : "OFFLINE"}
                />
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default EndpointStatus;
