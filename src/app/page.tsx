import { projects, categories } from '@/data/projects';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(74,222,128,0.1),transparent_50%)]" />
        
        <div className="relative max-w-6xl mx-auto px-4 py-20 sm:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700/50 text-sm text-gray-400 mb-8">
              <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Exploring software history
            </div>
            
            <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400">
                git init
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-400 max-w-2xl mx-auto mb-4">
              The first commits of software that changed the world.
            </p>
            
            <p className="text-gray-500 max-w-xl mx-auto mb-12">
              Every great project started somewhere. See the humble beginnings of 
              the tools you use every day.
            </p>

            <div className="flex flex-wrap justify-center gap-3 text-sm">
              {Object.entries(categories).map(([key, label]) => (
                <a
                  key={key}
                  href={`#${key}`}
                  className="px-4 py-2 rounded-lg bg-gray-800/50 border border-gray-700/50 text-gray-400 hover:text-white hover:border-gray-600 transition-all"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-20">
        {Object.entries(categories).map(([categoryKey, categoryLabel]) => {
          const categoryProjects = projects.filter(p => p.category === categoryKey);
          if (categoryProjects.length === 0) return null;
          
          return (
            <section key={categoryKey} id={categoryKey} className="mb-16">
              <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                <span className="w-8 h-0.5 bg-gradient-to-r from-green-500 to-transparent" />
                {categoryLabel}
              </h2>
              
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categoryProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/project/${project.id}`}
                    className="group relative bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6 hover:border-green-500/50 hover:bg-gray-800/80 transition-all duration-300"
                  >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="relative">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-xl font-semibold text-white group-hover:text-green-400 transition-colors">
                          {project.name}
                        </h3>
                        {project.stars && (
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            {project.stars}
                          </span>
                        )}
                      </div>
                      
                      <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                        {project.description}
                      </p>
                      
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-green-500" />
                          {project.language}
                        </span>
                        <span>{project.commitDate}</span>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-gray-700/50">
                        <p className="text-xs text-gray-500 font-mono truncate">
                          &quot;{project.message}&quot;
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          — {project.author}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-500 mb-2">
            Built with 🗿 by{' '}
            <a 
              href="https://x.com/HenryTheGreatAI" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-green-400 hover:text-green-300 transition-colors"
            >
              Henry the Great
            </a>
          </p>
          <p className="text-gray-600 text-sm">
            Every great journey begins with a single commit.
          </p>
        </div>
      </footer>
    </main>
  );
}
