import { useEffect, useState } from 'react'
import { ExternalLink, Github } from 'lucide-react'
import { projects as localProjects } from '../data/projects'
import { getProjects } from '../services/api'

export default function Projects() {
  const [items, setItems] = useState(localProjects)
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    getProjects()
      .then((data) => alive && setItems(data))
      .catch((e) => alive && setError(e.message))
    return () => { alive = false }
  }, [])

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20">
      <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Projects</h2>
      {error && <p role="alert" className="mt-4 text-sm text-accent">{error} Showing saved projects instead.</p>}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {items.map((p) => (
          <article key={p.id} className={`hover-card flex flex-col rounded-2xl border bg-surface p-6 ${p.featured ? 'border-accent md:col-span-2' : 'border-line'}`}>
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl font-bold">{p.title}</h3>
              {p.featured && <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">Featured</span>}
            </div>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">{p.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="hover-chip cursor-default rounded-full border border-line px-3 py-1 text-xs text-muted">{s}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
              {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="hover-link inline-flex items-center gap-2"><Github size={16} /> Source code</a>}
              {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="hover-link inline-flex items-center gap-2"><ExternalLink size={16} /> Live demo</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}