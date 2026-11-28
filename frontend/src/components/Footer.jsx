import { Github, Mail } from 'lucide-react'
import { EMAIL } from '../data/profile'

const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 md:flex-row">
        <p className="text-sm text-muted">&copy; {new Date().getFullYear()} Rajash Kumar Biswas Rupom</p>
        <ul className="flex flex-wrap justify-center gap-5 text-sm">
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} className="hover-link text-muted">{l}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <a href={`mailto:${EMAIL}`} aria-label="Send an email" className="hover-icon text-muted"><Mail size={20} /></a>
          <a href="https://github.com/rajashkumarbiswas" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hover-icon text-muted"><Github size={20} /></a>
        </div>
      </div>
    </footer>
  )
}