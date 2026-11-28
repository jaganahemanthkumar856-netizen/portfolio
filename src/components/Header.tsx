import { GitBranch } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import type { GitHubUser } from '../types'

export function Header({ user }: { user: GitHubUser }) {
  return (
    <header className="py-6 border-b border-gray-600/30 bg-black/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row md:flex-row-nowrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <GitHubIcon size={32} className="text-cyan-400" />
          <h1 className="text-2xl font-bold text-white">{user.name || 'Hemanth Kumar Jagana'}</h1>
          <p className="text-sm text-gray-400">@{user.login}</p>
        </div>

        <nav className="flex items-center gap-6 font-medium text-gray-300">
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          <a href="#stats" className="hover:text-cyan-400 transition-colors">Stats</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </nav>
      </div>
    </header>
  )
}