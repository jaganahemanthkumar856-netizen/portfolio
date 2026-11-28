import { Cpu, Brain, Code2 } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import type { GitHubUser } from '../types'

const HIGHLIGHTS = [
  { icon: Brain, label: 'AI & Machine Learning' },
  { icon: Cpu, label: 'Computer Vision' },
  { icon: Code2, label: 'Python Development' },
]

export default function Hero({ user }: { user: GitHubUser }) {
  return (
    <section id="about" className="py-24 md:py-32 border-b border-gray-600/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(8,145,178,0.15),transparent_60%)]" />
      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="max-w-3xl">
          <p className="text-cyan-400 font-mono font-semibold mb-4 tracking-wider uppercase text-sm">
            AI &middot; Machine Learning &middot; Python
          </p>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            {user.name?.split(' ')[0] || 'Hemanth Kumar'}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              {user.name?.split(' ').slice(1).join(' ') || 'Jagana'}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-6 font-medium">
            Software Engineer building intelligent systems with Python, Machine Learning and
            Computer Vision.
          </p>

          <p className="text-lg text-gray-400 mb-8 max-w-2xl leading-relaxed">
            I develop practical AI applications &mdash; from OCR-driven cheque processing to
            face-recognition attendance systems. My focus is on clean, maintainable code that
            solves real problems.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900/80 border border-gray-700 rounded-lg text-sm text-gray-300"
              >
                <Icon size={16} className="text-cyan-400" />
                {label}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              <GitHubIcon size={20} />
              GitHub Profile
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold px-6 py-3 rounded-lg border border-gray-700 transition-colors"
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}