import { useQuery } from '@tanstack/react-query'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Button } from 'heroui-native'
import { Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { FADE_HEIGHT, HEADER_HEIGHT, Header } from '@/components/header'
import { Icon } from '@/components/ui/icon'
import type { Id } from '@/convex/_generated/dataModel'
import { queryKeys } from '@/query-keys'

const ExpensesDetailHeader = () => {
  const router = useRouter()
  const { expenseDescription } = useLocalSearchParams<{
    expenseId: Id<'expenses'>
    expenseDescription: string
  }>()
  return (
    <Header>
      <View className="flex-1 flex-row items-center justify-between">
        <Button
          isIconOnly
          size="sm"
          variant="secondary"
          onPress={() => {
            router.back()
          }}
        >
          <Icon name="chevronLeft" className="text-foreground" />
        </Button>

        <Text
          className="text-xl font-bold text-foreground"
          onPress={() => {
            router.navigate('/groups/create')
          }}
        >
          {expenseDescription}
        </Text>

        <Button
          isIconOnly
          size="sm"
          onPress={() => {
            router.navigate('/groups/create')
          }}
        >
          <Icon name="ellipsis" className="text-white" />
        </Button>
      </View>
    </Header>
  )
}

export default function ExpenseDetailScreen() {
  const { expenseId } = useLocalSearchParams<{ expenseId: Id<'expenses'> }>()
  const insets = useSafeAreaInsets()

  const headerTotalHeight = insets.top + HEADER_HEIGHT + FADE_HEIGHT

  return (
    <View
      className="flex-1 bg-background"
      style={{
        paddingTop: headerTotalHeight,
      }}
    >
      <ExpensesDetailHeader />

      <View className="flex-1 bg-background p-4">
        <Text className="text-2xl font-bold text-foreground">Expense Detail</Text>
        <Text className="text-foreground mt-4">Expense ID: {expenseId}</Text>
      </View>
    </View>
  )
}
