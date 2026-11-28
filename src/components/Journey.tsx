const PHASES = [
  {
    title: 'Foundation',
    period: 'Starting Point',
    description: 'Initial projects exploring Python and problem-solving through coding.',
  },
  {
    title: 'AI & Machine Learning',
    period: 'Core Focus',
    description: 'Developing deep learning and computer vision expertise through practical applications.',
  },
  {
    title: 'Real-World Applications',
    period: 'Current',
    description: 'Building intelligent systems like ATM cheque deposit and face recognition.',
  },
  {
    title: 'Continuous Growth',
    period: 'Future',
    description: 'Expanding into production-grade AI systems and open source contributions.',
  },
]

export function Journey() {
  return (
    <section id="journey" className="py-24 md:py-32 bg-gray-900/30">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
          Developer Journey
        </h2>

        <div className="relative">
          <div className="absolute left-0 md:left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-purple-600"></div>
          <div className="space-y-8">
            {PHASES.map((phase, i) => (
              <div key={i} className="relative md:pl-12">
                <div className="absolute left-0 md:left-0 top-0 md:top-2 w-4 h-4 rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/50"></div>
                <div className="bg-black/50 border border-gray-600/30 rounded-xl p-6 md:p-8 backdrop-blur-sm">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <h3 className="text-2xl font-bold text-white">{phase.title}</h3>
                    <span className="text-sm text-cyan-400 font-semibold uppercase tracking-wider">
                      {phase.period}
                    </span>
                  </div>
                  <p className="text-gray-400 mt-2">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}