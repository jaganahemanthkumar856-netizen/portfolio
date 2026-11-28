import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import Hero from './components/Hero'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Journey } from './components/Journey'
import { GitHubStats } from './components/GitHubStats'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import type { GitHubUser, Repo } from './types'
import { fetchGitHubUser, fetchUserRepos, RateLimitError } from './services/github'
import { FALLBACK_USER, FALLBACK_REPOS } from './data/fallback'

export default function App() {
  const [user, setUser] = useState<GitHubUser>(FALLBACK_USER)
  const [repos, setRepos] = useState<Repo[]>(FALLBACK_REPOS)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      try {
        const fetchedUser = await fetchGitHubUser()
        if (cancelled) return
        if (fetchedUser) setUser(fetchedUser)

        const fetchedRepos = await fetchUserRepos()
        if (cancelled) return
        if (fetchedRepos) setRepos(fetchedRepos)
      } catch (err) {
        if (err instanceof RateLimitError) {
          setError('GitHub API rate limit reached. Showing fallback data.')
        } else {
          setError('Failed to fetch GitHub data. Showing fallback data.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="min-h-screen bg-black text-white">
      <Header user={user} />
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <div className="animate-pulse text-cyan-500 text-xl">Loading GitHub data...</div>
        </div>
      )}
      {error && (
        <div className="max-w-6xl mx-auto px-4 pt-4">
          <div className="bg-yellow-900/20 border border-yellow-600/50 text-yellow-300 px-4 py-2 rounded text-sm">
            {error}
          </div>
        </div>
      )}
      <main>
        <Hero user={user} />
        <Skills />
        <Projects repos={repos} />
        <GitHubStats user={user} repos={repos} />
        <Journey />
        <Contact user={user} />
      </main>
      <Footer user={user} />
    </div>
  )
}
