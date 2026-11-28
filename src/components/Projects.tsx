import { GitBranch, GitFork, ExternalLink, Star, Code2 } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import type { Repo } from '../types'

interface ProjectsProps {
  repos: Repo[]
}

const FEATURED_REPOS = [
  'SMART_ATM_CHEQUE_DEPOSITMACHINE',
  'face_attendance_project',
  'Practicedailyquestions',
]

export function Projects({ repos }: ProjectsProps) {
  const featuredRepos = repos.filter((r) => FEATURED_REPOS.includes(r.name))

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            Selected projects demonstrating AI/ML, computer vision, and software development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredRepos.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-500">
              No featured projects found. Add repos to FEATURED_REPOS array.
            </div>
          ) : (
            featuredRepos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))
          )}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://github.com/jaganahemanthkumar856-netizen?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded-lg border border-gray-600 transition-all duration-200"
          >
            <GitHubIcon size={18} />
            View All Repositories
          </a>
        </div>
      </div>
    </section>
  )
}

function RepoCard({ repo }: { repo: Repo }) {
  return (
    <article className="bg-black/50 border border-gray-600/30 rounded-xl p-6 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300 flex flex-col h-full">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-bold text-white">{repo.name}</h3>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-cyan-400 transition-colors"
          aria-label="Open on GitHub"
        >
          <ExternalLink size={18} />
        </a>
      </div>

      <p className="text-gray-400 text-sm mb-4 flex-1">
        {repo.description || 'No description provided'}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {repo.language && (
          <span className="px-2 py-1 text-xs bg-cyan-900/30 text-cyan-300 rounded border border-cyan-500/30">
            {repo.language}
          </span>
        )}
        {repo.topics.slice(0, 3).map((topic) => (
          <span key={topic} className="px-2 py-1 text-xs bg-gray-800 text-gray-300 rounded border border-gray-700">
            {topic}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 text-gray-500 text-sm pt-4 border-t border-gray-700">
        <span className="flex items-center gap-1">
          <Star size={14} />
          {repo.stargazers_count}
        </span>
        <span className="flex items-center gap-1">
          <GitFork size={14} />
          {repo.forks_count}
        </span>
        <span className="flex items-center gap-1 ml-auto">
          <Code2 size={14} />
          {new Date(repo.updated_at).toLocaleDateString()}
        </span>
      </div>
    </article>
  )
}