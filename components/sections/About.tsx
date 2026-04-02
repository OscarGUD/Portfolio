// Server Component
import { personalInfo } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

// Win2K window helper
function Win2KWindow({ title, icon, children }: { title: string; icon?: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        background: '#c0c0c0',
        border: '2px solid',
        borderColor: '#ffffff #808080 #808080 #ffffff',
        boxShadow: '2px 2px 0 #404040, inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #808080',
      }}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-2 px-2 py-1"
        style={{ background: 'linear-gradient(90deg, #000080 0%, #1084d0 60%, #2a8fdf 100%)' }}
        aria-hidden="true"
      >
        {icon && <span className="text-sm">{icon}</span>}
        <span className="text-white text-xs font-bold">{title}</span>
      </div>
      {/* Body */}
      <div className="p-3">
        {children}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section
      id="about"
      aria-label="Sobre mí"
      className="py-10 px-4 md:px-8"
      style={{ background: '#008080' }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading>Sobre mí</SectionHeading>

        <AnimateOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bio window */}
            <Win2KWindow title="sobre_mi.txt — Bloc de notas" icon="📄">
              <div
                className="p-3 text-[11px] leading-relaxed text-black"
                style={{
                  background: '#ffffff',
                  border: '2px solid',
                  borderColor: '#808080 #ffffff #ffffff #808080',
                  boxShadow: 'inset 1px 1px 0 #404040, inset -1px -1px 0 #dfdfdf',
                  fontFamily: 'Courier New, monospace',
                  minHeight: 140,
                }}
              >
                {personalInfo.bio}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {personalInfo.availableRemote && (
                  <span
                    className="text-[10px] px-2 py-0.5 font-bold text-black"
                    style={{
                      background: '#c0c0c0',
                      border: '2px solid',
                      borderColor: '#ffffff #808080 #808080 #ffffff',
                      boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
                    }}
                  >
                    ● Disponible para trabajo remoto
                  </span>
                )}
                <span
                  className="text-[10px] px-2 py-0.5 font-bold text-black"
                  style={{
                    background: '#c0c0c0',
                    border: '2px solid',
                    borderColor: '#ffffff #808080 #808080 #ffffff',
                    boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
                  }}
                >
                  📍 {personalInfo.location}
                </span>
              </div>
            </Win2KWindow>

            {/* Registro del sistema / Properties dialog */}
            <Win2KWindow title="Propiedades del Sistema — Oscar.exe" icon="💻">
              <table className="w-full text-[11px] border-collapse">
                <tbody>
                  {[
                    { label: 'Nombre', value: personalInfo.name },
                    { label: 'Función', value: personalInfo.role },
                    { label: 'Experiencia', value: '3 años' },
                    { label: 'Ubicación', value: personalInfo.location },
                    { label: 'Remoto', value: personalInfo.availableRemote ? 'Sí' : 'No' },
                    { label: 'Email', value: personalInfo.email },
                  ].map(({ label, value }) => (
                    <tr key={label}>
                      <td
                        className="py-1 pr-3 font-bold text-black align-top"
                        style={{ borderBottom: '1px solid #d4d0c8', width: '40%' }}
                      >
                        {label}:
                      </td>
                      <td
                        className="py-1 text-[#000080] align-top"
                        style={{ borderBottom: '1px solid #d4d0c8' }}
                      >
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {/* OK / Cancel buttons */}
              <div className="flex justify-end gap-2 mt-4">
                {['Aceptar', 'Cancelar', 'Aplicar'].map((btn) => (
                  <button
                    key={btn}
                    className="px-4 py-1 text-[11px] font-bold text-black"
                    style={{
                      background: '#c0c0c0',
                      border: '2px solid',
                      borderColor: '#ffffff #808080 #808080 #ffffff',
                      boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
                      minWidth: 64,
                    }}
                  >
                    {btn}
                  </button>
                ))}
              </div>
            </Win2KWindow>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
