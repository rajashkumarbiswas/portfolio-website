import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import PullCordLamp from './PullCordLamp'

const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar({ dark, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 pl-5 pr-24 sm:pr-28" aria-label="Primary">
          <a href="#home" className="min-w-0 truncate font-display text-base font-extrabold sm:text-lg">Rajash Kumar Biswas Rupom</a>
          <ul className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} className="hover-link text-sm font-medium text-muted">{l}</a></li>
            ))}
          </ul>
          <button className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line md:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
        {open && (
          <ul className="border-t border-line bg-bg px-5 py-3 md:hidden">
            {links.map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-2.5 font-medium">{l}</a></li>
            ))}
          </ul>
        )}
      </header>
      <PullCordLamp dark={dark} onToggle={onToggleTheme} />
    </>
  )
}
