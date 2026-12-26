import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'

const tab = ({ isActive }) =>
  cn(
    'flex-1 border-t-[3px] pb-3.5 pt-3 text-center text-[0.7rem] uppercase tracking-[0.16em]',
    isActive ? 'border-accent text-foreground' : 'border-transparent text-muted-foreground',
  )

export default function TabBar() {
  return (
    <nav className="flex border-t border-border bg-panel pb-[env(safe-area-inset-bottom)]">
      <NavLink to="/" end className={tab}>Map</NavLink>
      <NavLink to="/episodes" className={tab}>Episodes</NavLink>
      <NavLink to="/feedback" className={tab}>Feedback</NavLink>
    </nav>
  )
}
