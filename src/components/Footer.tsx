import { Heart } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import type { GitHubUser } from '../types'

export function Footer({ user }: { user: GitHubUser }) {
  return (
    <footer className="py-12 border-t border-gray-600/30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            Built with React, TypeScript, Vite, Tailwind CSS &{' '}
            <Heart className="inline text-red-500" size={14} />
            <span className="ml-2">by {user.name || 'Hemanth Kumar Jagana'}</span>
          </p>

          <div className="flex items-center gap-4">
            <a
              href={`https://github.com/${user.login}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-cyan-400 transition-colors"
              aria-label="GitHub"
            >
              <GitHubIcon size={22} />
            </a>
          </div>
        </div>

        <p className="text-gray-600 text-sm text-center mt-8">
          Data fetched from GitHub Public API. No private tokens used.
        </p>
      </div>
    </footer>
  )
}