import type { Project } from '@/lib/data'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="bg-charcoal-800 border border-charcoal-600 rounded-xl p-6 flex flex-col gap-4 hover:border-cyan-accent/50 transition-colors duration-300 group">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-mono text-lg font-semibold text-text-primary group-hover:text-cyan-accent transition-colors duration-200">
          {project.name}
        </h3>
        {/* Links */}
        <div className="flex items-center gap-2 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver código de ${project.name} en GitHub`}
              className="text-text-muted hover:text-cyan-accent transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver demo de ${project.name}`}
              className="text-text-muted hover:text-cyan-accent transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" x2="21" y1="14" y2="3"/>
              </svg>
            </a>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm leading-relaxed flex-1">
        {project.description}
      </p>

      {/* Tech badges */}
      <div className="flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="bg-cyan-accent/10 text-cyan-accent text-xs font-mono px-2 py-1 rounded border border-cyan-accent/20"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Demo credentials */}
      {project.demoCredentials && (
        <div className="border-t border-charcoal-600 pt-3 mt-auto">
          <p className="text-text-muted text-xs font-mono uppercase tracking-wider mb-1.5">
            Demo disponible
          </p>
          <div className="flex flex-col gap-0.5 font-mono text-xs">
            <span className="text-text-secondary">
              <span className="text-text-muted">user: </span>
              {project.demoCredentials.user}
            </span>
            <span className="text-text-secondary">
              <span className="text-text-muted">pass: </span>
              {project.demoCredentials.password}
            </span>
          </div>
        </div>
      )}
    </article>
  )
}
