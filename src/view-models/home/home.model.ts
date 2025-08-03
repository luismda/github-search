import { useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useFetchRepositories } from '@/shared/services/use-fetch-repositories'

export function useHomeModel() {
  const insets = useSafeAreaInsets()

  const [username, setUsername] = useState('')

  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useFetchRepositories({
      username,
    })

  const repositories = data?.pages.flatMap((page) => page.repositories) ?? []

  return {
    isLoading,
    setUsername,
    hasNextPage,
    repositories,
    fetchNextPage,
    isFetchingNextPage,
    topInset: insets.top,
  }
}
