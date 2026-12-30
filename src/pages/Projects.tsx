import SectionTitle from '../components/ui/SectionTitle'
import ProjectCard from '../components/ui/ProjectCard'
import FilterCategory from '../components/ui/FilterCategory'
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getGitHub } from '../services/github.services'
import { mapGitHubProject } from '../utils/githubProjectMapper'
import { projects } from '../data/projects'
import { mergeProjects } from '../utils/mergeProjects'
import { githubConfig } from '../data/githubConfig'

export default function ProjectsPage() {

    const { data, isPending, isError } = useQuery({
        queryKey: ['github-repositories', githubConfig.username],
        queryFn: () => getGitHub(githubConfig.username),
        staleTime: 1000 * 60 * 5,
    })

    const githubProjects = (data ?? [])
        .filter((repository) =>
            githubConfig.visibleRepositories.includes(repository.name)
        )
        .map(mapGitHubProject)

    const visibleLocalProjects = projects.filter(
        (project) =>
            !project.repositoryName ||
            githubConfig.visibleRepositories.includes(project.repositoryName)
    )

    const allProjects = mergeProjects(
        visibleLocalProjects,
        githubProjects
    )

    const [selectedTechnology, setSelectedTechnology] =
        useState('Todos')

    const uniqueTechnologies = [
        ...new Set(
            allProjects.flatMap((project) => project.technologies)
        ),
    ]

    const filteredProjects =
        selectedTechnology === 'Todos'
            ? allProjects
            : allProjects.filter((project) =>
                project.technologies.includes(selectedTechnology)
            )


    return (
        <section className="space-y-6">
            <div className='border-b border-line pb-3'>
                <SectionTitle
                    title="Proyectos"
                    description="Una selección de los proyectos que he desarrollado."
                    as="h1"
                    sizeTitle="text-4xl"
                    sizeDesc="text-base"
                    weight="font-medium"
                />
            </div>
            <FilterCategory
                technologies={uniqueTechnologies}
                selectedTechnology={selectedTechnology}
                onFilterChange={setSelectedTechnology}
            />


            {isPending && (
                <p className="text-muted" role="status">
                    Consultando repositorios de GitHub...
                </p>
            )}

            {isError && (
                <p className="text-muted" role="alert">
                    No se pudo actualizar la información de GitHub.
                    Mostrando los proyectos disponibles.
                </p>
            )}

            {filteredProjects.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2">
                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>
            ) : !isPending ? (
                <p className="text-muted">
                    No se encontraron proyectos.
                </p>
            ) : null}
        </section>
    )
}