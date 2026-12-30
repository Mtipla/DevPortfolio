import type { Project } from '../components/ui/ProjectCard'

export function mergeProjects(
  localProjects: Project[],
  githubProjects: Project[],
): Project[] {
  const mergedProjects = githubProjects.map((githubProject) => {
    const localProject = localProjects.find(
      (project) => project.repositoryName === githubProject.name,
    )

    if (!localProject) {
      return githubProject
    }

    return {
      ...githubProject,
      name: localProject.name,
      description: localProject.description,
      technologies: localProject.technologies,
      label: localProject.label,
      featured: localProject.featured,
    }
  })

  const localOnlyProjects = localProjects.filter(
    (localProject) =>
      !githubProjects.some(
        (githubProject) =>
          githubProject.name === localProject.repositoryName,
      ),
  )

  return [...mergedProjects, ...localOnlyProjects]
}