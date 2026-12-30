import { z } from 'zod'

export const githubRepositorySchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  language: z.string().nullable(),
  html_url: z.string(),
  stargazers_count: z.number(),
  forks_count: z.number(),
  topics: z.array(z.string()).optional(),
})



export const githubRepositoriesSchema = z.array(
  githubRepositorySchema
)

export type GitHubRepository = z.infer<
  typeof githubRepositorySchema
>