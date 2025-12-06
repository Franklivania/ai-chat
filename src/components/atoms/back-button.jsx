import { useRouter } from 'expo-router'
import { Button } from '../ui/button'
import { ChevronLeft } from 'lucide-react-native'

export default function BackButton() {
  const router = useRouter();

  return (
    <Button variant='ghost' haptic onPress={() => router.back()}>
      <ChevronLeft size={24} />
    </Button>
  )
}