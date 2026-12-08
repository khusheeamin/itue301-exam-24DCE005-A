import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'

export default function Logo() {
  return (
    <Link to="/book" className="flex items-center gap-2.5" aria-label="MediSlot home">
      <span className="flex size-9 items-center justify-center rounded-xl bg-navy text-surface">
        <span className="flex size-5 items-center justify-center rounded-md bg-brand">
          <Plus className="size-4" strokeWidth={3} aria-hidden="true" />
        </span>
      </span>
      <span className="font-display text-lg font-extrabold tracking-tight text-navy">
        Medi<span className="text-brand">Slot</span>
      </span>
    </Link>
  )
}
