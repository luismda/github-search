import { api } from '../lib/axios'

export interface Repository {
  id: number
  name: string
  description: string
  topics: string[]
  stargazers_count: number
  created_at: string
}

export interface FetchRepositoriesRequest {
  username: string
  page?: number
  perPage?: number
}

export interface FetchRepositoriesResponse {
  repositories: Repository[]
}

export async function fetchRepositories({
  username,
  page,
  perPage,
}: FetchRepositoriesRequest): Promise<FetchRepositoriesResponse> {
  const response = await api.get<Repository[]>(`/users/${username}/repos`, {
    params: {
      sort: 'created',
      direction: 'desc',
      page,
      per_page: perPage,
    },
  })

  return {
    repositories: response.data,
  }
}
