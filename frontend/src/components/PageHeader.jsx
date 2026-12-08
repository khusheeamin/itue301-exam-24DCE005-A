export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-1.5">
        {eyebrow && <p className="text-sm font-semibold text-brand-dark">{eyebrow}</p>}
        <h1 className="text-2xl font-extrabold tracking-tight text-balance text-navy md:text-3xl">{title}</h1>
        {description && <p className="max-w-2xl text-sm leading-relaxed text-pretty text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  )
}
