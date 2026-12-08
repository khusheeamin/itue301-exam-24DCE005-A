export default function StatCard({ label, value, detail, icon: Icon }) {
  return (
    <div className="card flex items-start justify-between gap-3 p-5">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted">{label}</p>
        <p className="font-display text-3xl font-extrabold tracking-tight">{value}</p>
        {detail && <p className="text-xs text-muted">{detail}</p>}
      </div>
      {Icon && (
        <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
          <Icon className="size-5" aria-hidden="true" />
        </span>
      )}
    </div>
  )
}
