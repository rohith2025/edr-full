function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor = "text-cyan-400",
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-400">
          {title}
        </p>

        {Icon && (
          <div className="rounded-lg bg-slate-800 p-2">
            <Icon size={19} className={iconColor} />
          </div>
        )}
      </div>

      <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white">
        {value ?? "—"}
      </h3>

      {description && (
        <p className="mt-2 text-xs text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

export default StatCard;
