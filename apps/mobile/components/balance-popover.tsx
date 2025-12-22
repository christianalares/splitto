import { useQuery } from '@tanstack/react-query'
import { Chip, Popover, PressableFeedback } from 'heroui-native'
import groupBy from 'lodash.groupby'
import { Text, View } from 'react-native'
import type { Id } from '@/convex/_generated/dataModel'
import { type Currency, getCurrencyByCode } from '@/currencies'
import { type QueryResults, queryKeys } from '@/query-keys'
import { formatCurrency } from '@/utils'

// import { AppText } from '../../../components/app-text';
// import type { UsageVariant } from '../../../components/component-presentation/types';
// import { UsageVariantFlatList } from '../../../components/component-presentation/usage-variant-flatlist';

const calculateBalance = ({
  expenses,
  userId,
}: {
  expenses: QueryResults['expenses']['getByGroup']
  userId?: Id<'users'>
}) => {
  const groupedByCurrency = Object.entries(groupBy(expenses, (expense) => expense.currency))

  return groupedByCurrency.map(([currency, expenses]) => {
    // Calculate what the user PAID (expenses they paid for)
    const userPaid = expenses.reduce((acc, expense) => {
      if (expense.paidBy?._id === userId) {
        return acc + expense.amount
      }
      return acc
    }, 0)

    // Calculate what the user OWES (their share of all expenses)
    const userOwes = expenses.reduce((acc, expense) => {
      const userSplit = expense.splits?.find((split) => split.userId === userId)
      if (userSplit) {
        return acc + userSplit.amount
      }
      return acc
    }, 0)

    // Balance = what user paid - what user owes
    // Positive = user is owed money
    // Negative = user owes money
    const amount = userPaid - userOwes

    return {
      currency,
      amount,
    }
  })
}

type Props = {
  groupId: Id<'groups'>
}

export const BalancePopover = ({ groupId }: Props) => {
  const { data: user } = useQuery(queryKeys.user.me())
  const { data } = useQuery(queryKeys.expenses.getByGroup(groupId))
  const expenses = data ?? []

  const userBalance = calculateBalance({ expenses, userId: user?.id })

  if (userBalance.length === 0) {
    return null
  }

  if (userBalance.length === 1) {
    const balance = userBalance[0]

    return (
      <Chip variant="soft" color={balance.amount >= 0 ? 'success' : 'danger'}>
        <Chip.Label>{formatCurrency(balance.amount, balance.currency)}</Chip.Label>
      </Chip>
    )
  }

  const balanceWithEmoji = userBalance.map((balance) => {
    const currency = getCurrencyByCode(balance.currency as Currency['code'])

    return {
      ...balance,
      emoji: currency?.emoji,
    }
  })

  return (
    <Popover>
      <Popover.Trigger asChild>
        <PressableFeedback className="rounded-full">
          <Chip variant="soft" color="default" pointerEvents="none">
            <Chip.Label>{balanceWithEmoji.length}</Chip.Label>
          </Chip>
        </PressableFeedback>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Overlay />

        <Popover.Content width={320} placement="top" className="gap-3 px-6 py-5">
          <Popover.Close className="absolute top-4 right-4 z-50" />

          <Popover.Title>Your balance</Popover.Title>

          <Popover.Description>
            <View className="flex-col gap-2">
              {balanceWithEmoji.map((balance) => (
                <View key={balance.currency} className="flex-row items-center gap-1">
                  <Chip variant="soft" color={balance.amount >= 0 ? 'success' : 'danger'}>
                    <Text className="text-foreground">{balance.emoji}</Text>

                    <Chip.Label>{formatCurrency(balance.amount, balance.currency)}</Chip.Label>
                  </Chip>
                </View>
              ))}
            </View>
          </Popover.Description>
        </Popover.Content>
      </Popover.Portal>
    </Popover>
  )
}
