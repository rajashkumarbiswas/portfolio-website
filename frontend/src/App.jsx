import useTheme from './hooks/useTheme'
import Navbar from './components/Navbar'
import Background from './components/Background'
import HeroOrbit from './components/HeroOrbit'
import AboutSkills from './components/AboutSkills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Typewriter from './components/Typewriter'
import { EMAIL } from './data/profile'
import { Github, Mail } from 'lucide-react'

export const NAME = 'Rajash Kumar Biswas Rupom'
export const GITHUB = 'https://github.com/rajashkumarbiswas'

// Titles that the typewriter cycles through in the hero
const roles = [
  'Frontend & Full-Stack Developer',
  'React & Next.js Specialist',
  'Node.js & MongoDB Builder',
]

function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-28 lg:grid-cols-2 lg:pt-32">
      <div className="min-w-0 pr-0 sm:pr-16 lg:pr-0">
        <p className="text-lg text-muted">Hello, I&apos;m</p>
        <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl">{NAME}</h1>

        {/* min-h keeps the buttons below from jumping while the text changes length */}
        <p className="mt-4 min-h-[3.25rem] font-display text-xl font-bold text-accent sm:min-h-[2.25rem] sm:text-2xl">
          <Typewriter words={roles} />
        </p>

        <p className="mt-5 max-w-lg leading-relaxed text-muted">
          I build fast, accessible interfaces in React and Next.js, and the Node.js, Express, and MongoDB services
          behind them: from first pixel to secured API.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="hover-btn rounded-full bg-accent px-6 py-3 font-semibold text-bg">View Projects</a>
          <a href="#contact" className="hover-btn rounded-full border border-line bg-surface px-6 py-3 font-semibold hover:border-accent">Contact Me</a>
        </div>
        <div className="mt-8 flex gap-3">
          <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hover-icon grid h-11 w-11 place-items-center rounded-full border border-line bg-surface hover:border-accent"><Github size={20} /></a>
          <a href={`mailto:${EMAIL}`} aria-label="Send an email" className="hover-icon grid h-11 w-11 place-items-center rounded-full border border-line bg-surface hover:border-accent"><Mail size={20} /></a>
        </div>
      </div>
      <HeroOrbit />
    </section>
  )
}

export default function App() {
  const [dark, toggleTheme] = useTheme()
  return (
    <>
      {/* Fixed animated background (blobs, dot grid, mouse spotlight) */}
      <Background />
      <Navbar dark={dark} onToggleTheme={toggleTheme} />
      <main className="relative z-10">
        <Hero />
        <AboutSkills />
        <Projects />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </>
  )
}