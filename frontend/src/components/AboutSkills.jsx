import { Monitor, Server, ShieldCheck } from 'lucide-react'
import Slideshow from './Slideshow'

const about = [
  {
    key: 'frontend',
    label: 'Frontend',
    Icon: Monitor,
    title: 'Frontend',
    text: "I'm Rajash Kumar Biswas Rupom, a developer who enjoys the whole path from a design to a deployed feature. On the frontend I care about clean component structure, performance, and interfaces that work on every screen.",
  },
  {
    key: 'backend',
    label: 'Backend',
    Icon: Server,
    title: 'Backend',
    text: 'On the backend I build Express and MongoDB services with proper authentication and validation, like the admin-only inventory and sales workflows in Stockify-POS. I keep UI and data access separate so each side can grow without rewrites.',
  },
]

const groups = [
  { key: 'frontend', title: 'Frontend', Icon: Monitor, blurb: 'Interfaces that load fast and work on every screen.', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'] },
  { key: 'backend', title: 'Backend', Icon: Server, blurb: 'APIs and data layers with authentication and validation.', items: ['Node.js', 'Express.js', 'MongoDB', 'REST API'] },
  { key: 'fundamentals', title: 'Fundamentals & security', Icon: ShieldCheck, blurb: 'The habits that keep projects safe and easy to maintain.', items: ['Authentication & authorization', 'Input validation', 'Git & GitHub', 'Responsive design', 'Accessibility basics'] },
]

function AboutSlide({ Icon, title, text }) {
  return (
    <div className="max-w-3xl">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/15 text-accent"><Icon size={28} /></span>
      <h3 className="mt-6 font-display text-2xl font-extrabold sm:text-3xl">{title}</h3>
      <p className="mt-4 text-lg leading-relaxed text-muted">{text}</p>
    </div>
  )
}

function SkillSlide({ Icon, title, blurb, items }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent"><Icon size={28} /></span>
        <div className="min-w-0">
          <h3 className="font-display text-2xl font-extrabold sm:text-3xl">{title}</h3>
          <p className="mt-1 text-muted">{blurb}</p>
        </div>
      </div>
      <ul className="mt-8 flex flex-wrap gap-3">
        {items.map((s) => (
          <li key={s} className="hover-chip cursor-default rounded-full border border-line bg-bg/60 px-4 py-2 text-muted">{s}</li>
        ))}
      </ul>
    </div>
  )
}

export default function AboutSkills() {
  const aboutSlides = about.map((a) => ({ key: a.key, label: a.label, content: <AboutSlide {...a} /> }))
  const skillSlides = groups.map((g) => ({ key: g.key, label: g.title, content: <SkillSlide {...g} /> }))

  return (
    <>
      <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">About me</h2>
        <div className="mt-8">
          <Slideshow slides={aboutSlides} label="About me" minHeight="min-h-[320px] sm:min-h-[280px]" />
        </div>
      </section>
      <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Skills</h2>
        <div className="mt-8">
        <Slideshow slides={skillSlides} label="Skills" minHeight="min-h-[340px] sm:min-h-[300px]" />
        </div>
      </section>
    </>
  )
}