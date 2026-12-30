import { DownloadIcon, BriefcaseIcon, AcademicIcon, CodeIcon } from '../components/icons/iconsResume'
import Card from '../components/ui/Card'
import SectionTitle from '../components/ui/SectionTitle'

const skills = ['SQL', 'Python', 'Power BI', 'Excel', 'React', 'TypeScript', 'Tailwind CSS' , 'Git', 'Docker', 'Postman', 'Firebase', 'Supabase' , 'Java', 'JavaScript', 'NestJS', 'Next.js', 'Django']

export default function ResumePage() {
  return (
    <section className="pb-1">
      <div className="flex flex-col gap-5 border-b border-line pb-7 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <SectionTitle
            as="h1"
            title="Currículum"
            sizeTitle="text-4xl"
            sizeDesc='text-base'
            description="Mi trayectoria académica y profesional."
          />
        </div>


        <a
          href={`${import.meta.env.BASE_URL}CV%20Diego%20Plaza.pdf`}
          download
          className="inline-flex h-12 w-fit items-center gap-2 rounded-lg bg-primary px-4 font-semibold text-background hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        >
          <DownloadIcon className="size-5" />
          Descargar CV
        </a>

      </div>

      <div className="border-b border-line py-7">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
          <BriefcaseIcon className="size-5 text-primary" />
          Experiencia laboral
        </h2>

        <article className="rounded-xl border border-line bg-surface p-3 sm:p-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <h3 className="text-xl font-semibold text-foreground">Práctica laboral</h3>
            <span className="shrink-0 text-sm text-muted">Agosto 2026 – Octubre 2026</span>
          </div>
          <p className="mt-2 text-2xl font-medium text-primary">Hexxon</p>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted marker:text-primary">
            <li>
              <strong className="font-semibold text-foreground">Integración de plataformas.</strong>{' '}
              Participé en el desarrollo y mantenimiento de integraciones entre plataformas de negocio con NestJS, TypeScript y PostgreSQL.
            </li>
            <li>
              <strong className="font-semibold text-foreground">Resolución de incidencias.</strong>{' '}
              Reproduje, analicé y corregí errores en los flujos de integración. Documenté sus causas y soluciones.
            </li>
            <li>
              <strong className="font-semibold text-foreground">Pruebas de API.</strong>{' '}
              Usé Postman para validar los servicios y las respuestas de plataformas externas.
            </li>
          </ul>
        </article>
      </div>

      <div className="border-b border-line py-7">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
          <AcademicIcon className="size-5 text-primary" />
          Formación académica
        </h2>
        <Card
          title="Ingeniería en Informática - Actualmente cursando"
          description="Duoc UC ·  2023 – 2026"
        />
      </div>

      <div className="pt-7">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
          <CodeIcon className="size-5 text-primary" />
          Habilidades técnicas
        </h2>

        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="rounded-lg border border-line bg-surface px-2.5 py-2 text-base text-foreground">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
