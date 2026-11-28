import { Mail, MapPin } from 'lucide-react'
import { GitHubIcon } from './GitHubIcon'
import type { GitHubUser } from '../types'

interface ContactProps {
  user: GitHubUser
}

export function Contact({ user }: ContactProps) {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-400 text-lg">
            Open to collaborating on AI/ML, computer vision, and Python projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="bg-black/50 border border-gray-600/30 rounded-2xl p-8 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-6">Connect</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center shrink-0 text-cyan-400">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="font-medium text-gray-300">Location</p>
                  <p className="text-gray-400">{user.location || 'India'}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center shrink-0 text-cyan-400">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="font-medium text-gray-300">Email</p>
                  <p className="text-gray-400">hqnh094@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center shrink-0 text-cyan-400">
                  <GitHubIcon size={22} />
                </div>
                <div>
                  <p className="font-medium text-gray-300">GitHub</p>
                  <p className="text-gray-400 text-sm truncate max-w-xs">
                    github.com/{user.login}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-black border border-cyan-500 text-cyan-400 font-semibold px-8 py-4 rounded-xl hover:bg-cyan-500/10 hover:text-cyan-400 transition-all duration-300"
            >
              <GitHubIcon size={20} />
              View GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}