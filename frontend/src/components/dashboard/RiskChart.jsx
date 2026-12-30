import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

const COLORS = {
  LOW: "#22c55e",
  MEDIUM: "#f59e0b",
  HIGH: "#ef4444",
};

function RiskChart({ telemetry = [] }) {
  const counts = telemetry.reduce(
    (result, item) => {
      const level = String(item.riskLevel || "").toUpperCase();

      if (level in result) {
        result[level] += 1;
      }

      return result;
    },
    { LOW: 0, MEDIUM: 0, HIGH: 0 }
  );

  const data = Object.entries(counts).map(([name, value]) => ({
    name,
    value,
  }));

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <section className="rounded-xl border border-slate-200 bg-white/70 p-5">
      <div>
        <h2 className="text-base font-semibold text-slate-900">
          Risk Distribution
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Distribution across the latest telemetry records
        </p>
      </div>

      {total === 0 ? (
        <div className="flex h-64 items-center justify-center text-sm text-slate-500">
          No risk data available yet.
        </div>
      ) : (
        <>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={82}
                  paddingAngle={3}
                >
                  {data.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[entry.name]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    background: "#0f172a",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {data.map((item) => (
              <div key={item.name} className="text-center">
                <div className="flex items-center justify-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: COLORS[item.name] }}
                  />
                  <span className="text-xs text-slate-600">
                    {item.name}
                  </span>
                </div>

                <p className="mt-1 text-lg font-semibold text-slate-900">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default RiskChart;
