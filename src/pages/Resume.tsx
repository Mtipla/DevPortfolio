import { DownloadIcon, BriefcaseIcon, AcademicIcon, CodeIcon } from '../components/icons/iconsResume'
import Card from '../components/ui/Card'
import SectionTitle from '../components/ui/SectionTitle'

const skills = ['SQL', 'Python', 'Power BI', 'Excel', 'React', 'TypeScript', 'Tailwind CSS']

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
          className="inline-flex h-12 w-fit items-center gap-2 rounded-lg bg-primary px-4 font-semibold text-background"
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
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-semibold text-foreground">Práctica laboral</h3>
            <span className="shrink-0 text-sm text-foreground">Período</span>
          </div>
          <p className="mt-3 font-medium text-primary">Hexxon</p>
          <p className="mt-2 text-base text-muted">
            Responsabilidades, funciones y principales logros durante la práctica.
          </p>
        </article>
      </div>

      <div className="border-b border-line py-7">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
          <AcademicIcon className="size-5 text-primary" />
          Formación académica
        </h2>
        <Card
          title="Ingeniería en Informática"
          description="Institución educativa · Período académico"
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
