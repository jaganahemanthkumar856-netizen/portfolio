import { GitBranch, BarChart3, Users, Mail } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import type { GitHubUser, Repo } from '../types'

interface GitHubStatsProps {
  user: GitHubUser
  repos: Repo[]
}

export function GitHubStats({ repos }: GitHubStatsProps) {
  const langCounts = repos
    .filter((r): r is Repo & { language: string } => !!r.language)
    .reduce((acc, repo) => {
      if (repo.language) {
        acc[repo.language] = (acc[repo.language] || 0) + 1
      }
      return acc
    }, {} as Record<string, number>)

  const topLangs = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([lang]) => lang)

  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0)
  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0)
  const latestUpdate = repos.length > 0
    ? new Date(
        repos
          .map((r) => new Date(r.updated_at))
          .sort((a, b) => b.getTime() - a.getTime())[0]
      ).getFullYear()
      .toString()
    : 'N/A'

  return (
    <section id="stats" className="py-24 md:py-32 bg-gray-900/30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              GitHub Statistics
            </h2>

            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              <div className="bg-black/50 border border-gray-600/30 rounded-xl p-6">
                <div className="flex items-baseline gap-2">
                  <GitHubIcon className="text-cyan-500" size={32} />
                  <div>
                    <p className="text-3xl font-bold text-white">{repos.length}</p>
                    <p className="text-gray-500 text-sm">Repositories</p>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 border border-gray-600/30 rounded-xl p-6">
                <div className="flex items-baseline gap-2">
                  <BarChart3 className="text-green-500 text-4xl" />
                  <div>
                    <p className="text-3xl font-bold text-white">{totalStars}</p>
                    <p className="text-gray-500 text-sm">Stars</p>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 border border-gray-600/30 rounded-xl p-6">
                <div className="flex items-baseline gap-2">
                  <Users className="text-orange-500 text-4xl" />
                  <div>
                    <p className="text-3xl font-bold text-white">{totalForks}</p>
                    <p className="text-gray-500 text-sm">Forks</p>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 border border-gray-600/30 rounded-xl p-6">
                <div className="flex items-baseline gap-2">
                  <Mail className="text-purple-500 text-4xl" />
                  <div>
                    <p className="text-3xl font-bold text-white">{latestUpdate}</p>
                    <p className="text-gray-500 text-sm">Avg Updated</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              Top Languages
            </h3>
            <div className="space-y-3 text-gray-400">
              {topLangs.map((lang) => (
                <div key={lang} className="flex items-center justify-between">
                  <span className="text-sm">{lang || 'N/A'}</span>
                  <div className="w-3/4 h-2 bg-gray-700 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}