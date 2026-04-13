import { View } from '@tarojs/components'
import { cn } from '@/lib/utils'

// Empty component
export default function Empty() {
  return (
    <View className={cn('flex h-full items-center justify-center')}>Empty</View>
  )
}
