import { Monitor, Server, ShieldCheck } from 'lucide-react'

const groups = [
  { title: 'Frontend', Icon: Monitor, items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'] },
  { title: 'Backend', Icon: Server, items: ['Node.js', 'Express.js', 'MongoDB', 'REST API'] },
  { title: 'Fundamentals & security', Icon: ShieldCheck, items: ['Authentication & authorization', 'Input validation', 'Git & GitHub', 'Responsive design', 'Accessibility basics'] },
]

export default function AboutSkills() {
  return (
    <>
      <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">About me</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <p className="hover-card rounded-2xl border border-line bg-surface p-6 leading-relaxed text-muted">
            I&apos;m Rajesh Kumar Biswas Rupom, a developer who enjoys the whole path from a design to a deployed feature.
            On the frontend I care about clean component structure, performance, and interfaces that work on every screen.
          </p>
          <p className="hover-card rounded-2xl border border-line bg-surface p-6 leading-relaxed text-muted">
            On the backend I build Express and MongoDB services with proper authentication and validation, like the
            admin-only inventory and sales workflows in Stockify-POS. I keep UI and data access separate so each
            side can grow without rewrites.
          </p>
        </div>
      </section>
      <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Skills</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {groups.map(({ title, Icon, items }) => (
            <div key={title} className="hover-card rounded-2xl border border-line bg-surface p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent"><Icon size={20} /></span>
                <h3 className="font-display text-lg font-bold">{title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {items.map((s) => (
                  <li key={s} className="hover-chip cursor-default rounded-full border border-line px-3 py-1 text-sm text-muted">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}