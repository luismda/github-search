import { useInfiniteQuery } from '@tanstack/react-query'
import {
  type FetchRepositoriesRequest,
  fetchRepositories,
} from './fetch-repositories'

export function useFetchRepositories(request: FetchRepositoriesRequest) {
  const perPage = 10

  return useInfiniteQuery({
    initialPageParam: 1,
    enabled: !!request.username,
    queryKey: ['repos', request],
    queryFn: ({ pageParam }) => {
      return fetchRepositories({ ...request, page: pageParam, perPage })
    },
    getNextPageParam: (lastPage, _allPages, lastPageParam) => {
      return lastPage.repositories.length === 0 ? undefined : lastPageParam + 1
    },
  })
}
