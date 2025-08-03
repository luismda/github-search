import { useHomeModel } from '@/view-models/home/home.model'
import { HomeView } from '@/view-models/home/home.view'

export default function Home() {
  const props = useHomeModel()

  return <HomeView {...props} />
}
