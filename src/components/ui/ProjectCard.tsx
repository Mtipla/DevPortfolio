import { ArrowUpRightIcon, GithubIcon } from '../icons/iconsHome'

export type Project = {
    id: number
    name: string
    repositoryName?: string
    description: string
    technologies: string[]
    label: string
    featured: boolean
    repositoryUrl?: string
    stars?: number
    forks?: number
}

type ProjectCardProps = {
    project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
    const { repositoryUrl, stars, forks } = project

    return (
        <article className="flex min-w-0 flex-col rounded-xl border border-line bg-surface p-4 text-sm text-foreground wrap-anywhere transition-colors hover:border-primary/50">
            <header className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">{project.name}</h3>
                {repositoryUrl && (
                    <a
                        href={repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver ${project.name} en GitHub`}
                        className="shrink-0 text-muted transition-colors hover:text-primary"
                    >
                        <GithubIcon className="size-5" />
                    </a>
                )}
            </header>

            <p className="mt-3 text-muted">{project.description}</p>

            {project.technologies.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                        <li
                            key={technology}
                            className="rounded-lg border border-line p-1 text-xs text-primary"
                        >
                            {technology}
                        </li>
                    ))}
                </ul>
            )}

            {(stars != null || forks != null) && (
                <div className="mt-4 flex gap-4">
                    {stars != null && (
                        <span className="flex items-center gap-1">
                            <svg aria-hidden="true" className="size-4 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                                <path d="m12 2 3.1 6.4 7 1-5.1 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-5 7-1Z" />
                            </svg>
                            <span className="sr-only">Estrellas</span>
                            {stars}
                        </span>
                    )}
                    {forks != null && (
                        <span className="flex items-center gap-1">
                            <svg aria-hidden="true" className="size-4 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="6" cy="5" r="2.5" />
                                <circle cx="18" cy="5" r="2.5" />
                                <circle cx="6" cy="19" r="2.5" />
                                <path d="M6 7.5v9M18 7.5V9a3 3 0 0 1-3 3h-5a4 4 0 0 0-4 4" />
                            </svg>
                            <span className="sr-only">Forks</span>
                            {forks}
                        </span>
                    )}
                </div>
            )}

            <div className="mt-auto pt-6">
                <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-5">
                    <span className="text-foreground/85">{project.label}</span>
                    {repositoryUrl && (
                        <a
                            href={repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-primary hover:underline"
                        >
                            Ver repositorio
                            <span className="sr-only"> de {project.name}</span>
                            <ArrowUpRightIcon className="size-3" />
                        </a>
                    )}
                </footer>
            </div>
        </article>
    )
}
