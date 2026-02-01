import { projects, categories } from '@/data/projects';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Params = Promise<{ id: string }>;

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return { title: 'Project Not Found' };
  
  return {
    title: `${project.name} - First Commit | git init`,
    description: `See the very first commit of ${project.name}: "${project.message}" by ${project.author}`,
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  
  if (!project) {
    notFound();
  }

  const githubCommitUrl = `https://github.com/${project.repo}/commit/${project.commitHash}`;
  const githubRepoUrl = `https://github.com/${project.repo}`;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(74,222,128,0.08),transparent_50%)]" />
      </div>

      {/* Header */}
      <header className="relative border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to all projects
          </Link>
        </div>
      </header>

      <div className="relative max-w-5xl mx-auto px-4 py-12">
        {/* Project Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 text-xs rounded-full bg-gray-800 border border-gray-700 text-gray-400">
              {categories[project.category]}
            </span>
            {project.stars && (
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {project.stars} stars
              </span>
            )}
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {project.name}
          </h1>
          
          <p className="text-xl text-gray-400 mb-6">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={githubCommitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white font-medium transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              View Original Commit
            </a>
            <a
              href={githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-white font-medium transition-colors border border-gray-700"
            >
              View Repository
            </a>
          </div>
        </div>

        {/* Commit Info */}
        <div className="grid gap-6 sm:grid-cols-2 mb-12">
          <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 p-6">
            <h3 className="text-sm font-medium text-gray-400 mb-4">Commit Details</h3>
            
            <dl className="space-y-4">
              <div>
                <dt className="text-xs text-gray-500 mb-1">Message</dt>
                <dd className="text-white font-mono text-sm">&quot;{project.message}&quot;</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500 mb-1">Author</dt>
                <dd className="text-white">{project.author}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500 mb-1">Date</dt>
                <dd className="text-white">{project.commitDate}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500 mb-1">Hash</dt>
                <dd className="text-green-400 font-mono text-xs break-all">{project.commitHash}</dd>
              </div>
            </dl>
          </div>

          {project.funFact && (
            <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/10 rounded-2xl border border-green-700/30 p-6">
              <h3 className="text-sm font-medium text-green-400 mb-4 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Fun Fact
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {project.funFact}
              </p>
            </div>
          )}
        </div>

        {/* Code Preview */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <span className="text-green-400">&lt;/&gt;</span>
            First Code
          </h2>
          
          <div className="relative">
            <div className="absolute top-0 left-0 right-0 h-10 bg-gray-900 rounded-t-lg flex items-center px-4 gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/50" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <span className="w-3 h-3 rounded-full bg-green-500/50" />
              <span className="ml-4 text-xs text-gray-500">{project.language}</span>
            </div>
            
            <pre className="bg-gray-900 rounded-lg border border-gray-700/50 pt-14 pb-6 px-6 overflow-x-auto">
              <code className="text-sm text-gray-300 font-mono whitespace-pre">
                {project.firstCode}
              </code>
            </pre>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t border-gray-800">
          <Link 
            href="/"
            className="text-gray-400 hover:text-white transition-colors"
          >
            ← All Projects
          </Link>
          
          <div className="text-gray-500 text-sm">
            {projects.findIndex(p => p.id === project.id) + 1} of {projects.length}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative border-t border-gray-800 py-12 mt-12">
        <div className="max-w-5xl mx-auto px-4 text-center">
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
