function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor = "text-cyan-700",
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white/70 p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-600">
          {title}
        </p>

        {Icon && (
          <div className="rounded-lg bg-slate-100 p-2">
            <Icon size={19} className={iconColor} />
          </div>
        )}
      </div>

      <h3 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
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
