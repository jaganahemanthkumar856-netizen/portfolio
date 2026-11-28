import type { SkillCategory } from '../types'

export function Skills() {
  const skillCategories: SkillCategory[] = [
    { name: 'Programming Languages', items: ['Python', 'Java', 'JavaScript', 'TypeScript'] },
    { name: 'AI & Machine Learning', items: ['TensorFlow', 'PyTorch', 'Machine Learning', 'Deep Learning'] },
    { name: 'Computer Vision', items: ['OpenCV', 'Face Recognition', 'Image Processing', 'OCR'] },
    { name: 'Web Technologies', items: ['HTML', 'CSS', 'JavaScript', 'REST APIs'] },
    { name: 'Data & Databases', items: ['SQL', 'CSV', 'Pickle', 'Data Science'] },
    { name: 'Developer Tools', items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'] },
  ]

  return (
    <section id="skills" className="py-24 md:py-32 bg-gray-900/30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Technical Skills</h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            Categorized technology stack based on my projects and development focus
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.name}
              className="bg-black/50 border border-gray-600/30 rounded-xl p-6 backdrop-blur-sm hover:border-cyan-500/50 transition-colors"
            >
              <h3 className="text-lg font-semibold text-cyan-400 mb-4">{category.name}</h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 text-xs font-medium bg-gray-800 text-gray-200 rounded-md border border-gray-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}