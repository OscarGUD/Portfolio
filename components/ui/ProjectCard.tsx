import type { Project } from '@/lib/data'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      style={{
        background: '#c0c0c0',
        border: '2px solid',
        borderColor: '#ffffff #808080 #808080 #ffffff',
        boxShadow: '2px 2px 0 #404040, inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #808080',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Title bar */}
      <div
        className="flex items-center justify-between px-2 py-1"
        style={{ background: 'linear-gradient(90deg, #000080 0%, #1084d0 60%, #2a8fdf 100%)' }}
      >
        <div className="flex items-center gap-1.5">
          <span aria-hidden="true">📂</span>
          <span className="text-white text-xs font-bold truncate">{project.name}</span>
        </div>
        {/* Window buttons */}
        <div className="flex gap-1" aria-hidden="true">
          {['_', '□', '✕'].map((btn, i) => (
            <span
              key={i}
              className="w-4 h-4 flex items-center justify-center text-black text-[9px] font-bold"
              style={{
                background: '#c0c0c0',
                border: '1px solid',
                borderColor: '#ffffff #808080 #808080 #ffffff',
              }}
            >
              {btn}
            </span>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        {/* Description in sunken field */}
        <div
          className="p-2 text-[11px] text-black leading-relaxed"
          style={{
            background: '#ffffff',
            border: '2px solid',
            borderColor: '#808080 #ffffff #ffffff #808080',
            boxShadow: 'inset 1px 1px 0 #404040, inset -1px -1px 0 #dfdfdf',
            flex: 1,
          }}
        >
          {project.description}
        </div>

        {/* Tech tags - classic chip style */}
        <div className="flex flex-wrap gap-1">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[10px] px-1.5 py-0.5 text-black font-bold"
              style={{
                background: '#c0c0c0',
                border: '2px solid',
                borderColor: '#ffffff #808080 #808080 #ffffff',
                boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Demo credentials */}
        {project.demoCredentials && (
          <div
            className="p-2 text-[10px]"
            style={{
              background: '#ffffcc',
              border: '2px solid',
              borderColor: '#808080 #ffffff #ffffff #808080',
              boxShadow: 'inset 1px 1px 0 #404040',
            }}
          >
            <p className="font-bold text-black mb-1">Demo disponible:</p>
            <p className="text-black font-mono">
              usuario: {project.demoCredentials.user} | pass: {project.demoCredentials.password}
            </p>
          </div>
        )}

        {/* Action buttons */}
        {(project.githubUrl || project.demoUrl) && (
          <div className="flex gap-2 mt-1">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 text-[11px] font-bold text-black no-underline"
                style={{
                  background: '#c0c0c0',
                  border: '2px solid',
                  borderColor: '#ffffff #808080 #808080 #ffffff',
                  boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
                }}
              >
                GitHub
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 text-[11px] font-bold text-black no-underline"
                style={{
                  background: '#c0c0c0',
                  border: '2px solid',
                  borderColor: '#ffffff #808080 #808080 #ffffff',
                  boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
                }}
              >
                Demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
