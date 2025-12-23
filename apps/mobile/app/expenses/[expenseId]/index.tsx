import { useQuery } from '@tanstack/react-query'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Button, Select } from 'heroui-native'
import { FlatList, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { FADE_HEIGHT, HEADER_HEIGHT, Header } from '@/components/header'
import { Icon } from '@/components/ui/icon'
import { UserAvatar } from '@/components/ui/user-avatar'
import type { Id } from '@/convex/_generated/dataModel'
import { type Currency, getCurrencyByCode } from '@/currencies'
import { queryKeys } from '@/query-keys'
import { formatCurrency, formatDate, getPaidByText } from '@/utils'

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

        <Select>
          <Select.Trigger asChild>
            <Button variant="ghost" isIconOnly size="sm">
              <Icon name="ellipsis" className="text-foreground" />
            </Button>
          </Select.Trigger>

          <Select.Portal>
            <Select.Overlay />

            <Select.Content width={200} placement="bottom" className="p-2 rounded-2xl">
              <Select.Item value="edit" label="Edit" asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-start rounded-xl"
                  animation={{ scale: false }}
                >
                  <Icon name="squarePen" size={4 * 4} className="text-muted" />
                  <Button.Label>Edit</Button.Label>
                </Button>
              </Select.Item>

              <Select.Item value="delete" label="Delete" asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-start rounded-xl"
                  animation={{ scale: false }}
                >
                  <Icon name="trash" size={4 * 4} className="text-danger" />
                  <Button.Label className="text-danger">Delete</Button.Label>
                </Button>
              </Select.Item>
            </Select.Content>
          </Select.Portal>
        </Select>
      </View>
    </Header>
  )
}

export default function ExpenseDetailScreen() {
  const { expenseId } = useLocalSearchParams<{ expenseId: Id<'expenses'> }>()
  const insets = useSafeAreaInsets()

  const { data: expense } = useQuery(queryKeys.expenses.getById(expenseId))

  if (!expense) {
    return null
  }

  const headerTotalHeight = insets.top + HEADER_HEIGHT + FADE_HEIGHT

  console.log(expense.paidBy)

  const currency = getCurrencyByCode(expense.currency as Currency['code'])

  const paidByText = getPaidByText(expense, expense.paidBy!._id)

  return (
    <View
      className="flex-1 bg-background"
      style={{
        paddingTop: headerTotalHeight,
      }}
    >
      <ExpensesDetailHeader />

      <View className="flex-col items-center justify-center">
        <UserAvatar
          name={expense.paidBy?.name ?? ''}
          image={expense.paidBy?.image}
          className="size-24"
        />

        <View className="flex-row items-center gap-2 mt-4">
          <Text className="text-3xl">{currency?.emoji}</Text>
          <Text className="text-3xl font-bold text-foreground">
            {formatCurrency(expense.amount, expense.currency)}
          </Text>
        </View>

        <Text className="text-foreground">{formatDate(new Date(expense.expenseDate))}</Text>
      </View>

      <FlatList
        data={expense.splits}
        keyExtractor={(item) => item._id}
        ListHeaderComponent={<Text className="font-bold text-foreground">{paidByText}</Text>}
        contentContainerClassName="px-4 gap-2 mt-8"
        // columnWrapperClassName="px-4 bg-red-100"
        renderItem={({ item }) => {
          return (
            <View className="flex-row items-center justify-between gap-2">
              <View className="flex-row items-center gap-2">
                <UserAvatar name={item.user?.name ?? ''} image={item.user?.image} size="sm" />
                <Text>{item.user?.name ?? ''}</Text>
              </View>
              <View>
                <Text>{formatCurrency(item.amount, expense.currency as Currency['code'])}</Text>
              </View>
            </View>
          )
        }}
      />
    </View>
  )
}
