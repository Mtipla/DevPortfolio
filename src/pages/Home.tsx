
import { ArrowUpRightIcon, DownloadIcon, } from '../components/icons/iconsHome';
import { socialLinks, technologies } from '../data/portfolio';
import { Link } from 'react-router-dom'



export default function HomePage() {
    return (
        <section>
            <div className="space-y-3">
                <p className="text-2xl font-semibold text-primary">
                    Hola, soy
                </p>

                <h1 className="text-4xl font-medium sm:text-5xl lg:text-6xl">
                    Diego Plaza
                </h1>

                <p className="text-2xl font-semibold text-primary">
                    Ingeniero Informático
                </p>

                <p className="py-1 text-xl text-muted">
                    Desarrollo soluciones digitales combinando tecnología,
                    programación y análisis de datos para resolver problemas reales.
                </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
                <Link
                    to="/projects"
                    className="inline-flex h-13 items-center gap-2 rounded-lg bg-primary px-3 font-semibold text-background hover:bg-primary/90"
                >
                    Ver proyectos
                    <ArrowUpRightIcon className="size-7" />
                </Link>
                <a
                    href={`${import.meta.env.BASE_URL}CV%20Diego%20Plaza.pdf`}
                    download
                    className="inline-flex h-13 items-center gap-2 rounded-lg border border-line px-3 hover:bg-surface "
                >
                    Descargar CV
                    <DownloadIcon className="h-7 w-7" />
                </a>
            </div>

            <div className="mt-5 flex items-center gap-4 text-muted" aria-label="Redes sociales">
                {socialLinks.map(({ name, icon: Icon, href }) => (
                    <a
                        key={name}
                        href={href}
                        aria-label={name}
                        target={href.startsWith("https:") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-muted transition-colors hover:text-primary"
                    >
                        <Icon className="size-7" />
                    </a>
                ))}
            </div>

            <div className="mt-12 border-t border-line  pt-6">
                <h3 className="mb-5 text-2xl font-semibold text-foreground">Stack tecnológico</h3>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {technologies.map(({ name, icon: Icon }) => (
                        <div key={name} className="flex h-19 flex-col items-center justify-center gap-2 rounded-lg border border-line bg-surface">
                            <Icon className="h-5 w-5 text-primary" />
                            <span className="text-sm font-medium text-foreground">{name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

