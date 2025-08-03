import dayjs from 'dayjs'
import { Star } from 'lucide-react-native'
import { Text, View } from 'react-native'
import colors from 'tailwindcss/colors'
import type { Repository } from '@/shared/services/fetch-repositories'

interface RepositoryItemProps {
  data: Repository
}

export function RepositoryItem({ data }: RepositoryItemProps) {
  return (
    <View className="mb-2 border-zinc-700 border-y bg-zinc-800 px-4 py-5">
      <View className="flex-row items-center justify-between gap-4">
        <Text
          className="flex-1 font-bold text-xl text-zinc-100"
          numberOfLines={1}
        >
          {data.name}
        </Text>

        <View className="flex-row items-center gap-1.5 rounded-full bg-sky-500/30 px-2 py-1">
          <Star color={colors.sky[500]} size={16} />
          <Text className="font-medium text-sky-500 text-sm">
            {data.stargazers_count}
          </Text>
        </View>
      </View>

      <Text className="mt-4 text-base text-zinc-400" numberOfLines={2}>
        {data.description}
      </Text>

      <View className="mt-4 flex-row flex-wrap gap-1.5">
        {data.topics.map((topic) => (
          <View className="rounded-full bg-sky-500/30 px-2 py-1" key={topic}>
            <Text className="font-medium text-sky-500 text-sm">{topic}</Text>
          </View>
        ))}
      </View>

      <Text className="mt-4 text-sm text-zinc-400">
        Criado {dayjs(data.created_at).fromNow()}
      </Text>
    </View>
  )
}
