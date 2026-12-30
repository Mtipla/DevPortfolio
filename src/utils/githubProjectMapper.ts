import type { GitHubRepository } from '../types/github'
import type { Project } from '../components/ui/ProjectCard'

export function mapGitHubProject(
  repository: GitHubRepository
): Project {
  return {
    id: repository.id,
    name: repository.name,
    description: repository.description ?? 'Sin descripción disponible.',
    technologies: repository.language ? [repository.language] : [],
    label: 'Repositorio de GitHub',
    featured: false,
    repositoryUrl: repository.html_url,
    stars: repository.stargazers_count,
    forks: repository.forks_count,
  }
}