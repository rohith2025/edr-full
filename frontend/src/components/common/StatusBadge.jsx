function StatusBadge({ status = "UNKNOWN" }) {
  const normalizedStatus = String(status).toUpperCase();

  const statusStyles = {
    ONLINE: "bg-green-500/10 text-green-400 border-green-500/20",
    CONNECTED: "bg-green-500/10 text-green-400 border-green-500/20",
    NORMAL: "bg-green-500/10 text-green-400 border-green-500/20",
    LOW: "bg-green-500/10 text-green-400 border-green-500/20",

    MEDIUM: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    INVESTIGATING: "bg-amber-500/10 text-amber-400 border-amber-500/20",

    HIGH: "bg-red-500/10 text-red-400 border-red-500/20",
    SUSPICIOUS: "bg-red-500/10 text-red-400 border-red-500/20",
    OFFLINE: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    DISCONNECTED: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    RESOLVED: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    OPEN: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  const style =
    statusStyles[normalizedStatus] ||
    "bg-slate-500/10 text-slate-400 border-slate-500/20";

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium ${style}`}
    >
      {normalizedStatus.replaceAll("_", " ")}
    </span>
  );
}

export default StatusBadge;
