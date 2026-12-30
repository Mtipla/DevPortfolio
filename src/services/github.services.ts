import { githubRepositoriesSchema } from '../utils/proyect-shemas'
import type { GitHubRepository } from '../types/github'

export async function getGitHub(
  username: string
): Promise<GitHubRepository[]> {

  const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos`

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Error al obtener repositorios: ${response.status}`)
  }

  const data: unknown = await response.json()

  const result = githubRepositoriesSchema.safeParse(data)

  if (!result.success) {
    throw result.error
  }

  return result.data
}