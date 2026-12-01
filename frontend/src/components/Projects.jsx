import { useEffect, useState } from 'react'
import { ExternalLink, Github, Layers } from 'lucide-react'
import { projects as localProjects } from '../data/projects'
import { getProjects } from '../services/api'
import Slideshow from './Slideshow'

function ProjectSlide({ p }) {
  return (
    <div className="max-w-3xl">
      <div className="flex flex-wrap items-center gap-3">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/15 text-accent"><Layers size={28} /></span>
        {p.featured && <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">Featured</span>}
      </div>
      <h3 className="mt-6 font-display text-2xl font-extrabold sm:text-4xl">{p.title}</h3>
      <p className="mt-4 text-lg leading-relaxed text-muted">{p.description}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <li key={s} className="hover-chip cursor-default rounded-full border border-line bg-bg/60 px-3 py-1 text-sm text-muted">{s}</li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold">
        {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="hover-link inline-flex items-center gap-2"><Github size={16} /> Source code</a>}
        {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="hover-link inline-flex items-center gap-2"><ExternalLink size={16} /> Live demo</a>}
      </div>
    </div>
  )
}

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

  // One slide per project; works the same when data later comes from the backend
  const slides = items.map((p) => ({ key: p.id, label: p.title, content: <ProjectSlide p={p} /> }))

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20">
      <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Projects</h2>
      {error && <p role="alert" className="mt-4 text-sm text-accent">{error} Showing saved projects instead.</p>}
      <div className="mt-8">
                <Slideshow slides={slides} label="Projects" minHeight="min-h-[400px] sm:min-h-[360px]" />
      </div>
    </section>
  )
}