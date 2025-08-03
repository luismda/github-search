import { FlashList } from '@shopify/flash-list'
import { ActivityIndicator, Text, View } from 'react-native'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'
import colors from 'tailwindcss/colors'
import { Loading } from '@/components/loading'
import { Form } from './components/form'
import { RepositoryItem } from './components/repository-item'
import type { useHomeModel } from './home.model'

export function HomeView({
  topInset,
  isLoading,
  setUsername,
  hasNextPage,
  repositories,
  fetchNextPage,
  isFetchingNextPage,
}: ReturnType<typeof useHomeModel>) {
  return (
    <View className="flex-1 bg-zinc-900">
      <View className="px-4 pb-4" style={{ paddingTop: topInset + 16 }}>
        <Text className="font-bold text-3xl text-zinc-100">
          GitHub <Text className="text-sky-500">Search</Text>
        </Text>

        <Form onSubmit={setUsername} />
      </View>

      {isLoading ? (
        <Loading />
      ) : (
        <Animated.View className="flex-1" entering={FadeIn} exiting={FadeOut}>
          <FlashList
            contentContainerClassName="py-8"
            data={repositories}
            estimatedItemSize={186}
            keyExtractor={(repo) => repo.id.toString()}
            ListEmptyComponent={
              <Text className="text-center text-base text-zinc-400">
                Nenhum repositório encontrado.
              </Text>
            }
            ListFooterComponent={() => {
              if (isFetchingNextPage) {
                return (
                  <View className="items-center py-2">
                    <ActivityIndicator color={colors.sky[500]} size={16} />
                  </View>
                )
              }
            }}
            onEndReached={() => {
              if (hasNextPage && !isFetchingNextPage) {
                fetchNextPage()
              }
            }}
            renderItem={({ item }) => <RepositoryItem data={item} />}
            showsVerticalScrollIndicator={false}
          />
        </Animated.View>
      )}
    </View>
  )
}
