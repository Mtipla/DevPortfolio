

export type GitHubRepository = {
  id: number
  name: string
  description: string | null
  language: string | null
  html_url: string
  stargazers_count: number
  forks_count: number
  topics?: string[]
}



