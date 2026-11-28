import { projects } from '../data/projects'

const API = import.meta.env.VITE_API_URL || ''

/** GET /api/projects when VITE_API_URL is set, otherwise the local data file. */
export async function getProjects() {
  if (!API) return projects
  const res = await fetch(`${API}/api/projects`)
  if (!res.ok) throw new Error('Could not load projects.')
  return res.json()
}

/** POST /api/contact when VITE_API_URL is set, otherwise simulates a successful send. */
export async function submitContactForm(payload) {
  if (!API) {
    await new Promise((resolve) => setTimeout(resolve, 900))
    return { ok: true, simulated: true }
  }
  const res = await fetch(`${API}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Message could not be sent. Please try again.')
  return res.json()
}
