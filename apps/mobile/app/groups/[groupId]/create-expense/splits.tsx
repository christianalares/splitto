import { useConvexMutation } from '@convex-dev/react-query'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Button, Checkbox, cn, TextField } from 'heroui-native'
import { useFieldArray, useWatch } from 'react-hook-form'
import { FlatList, KeyboardAvoidingView, Platform, Text, View } from 'react-native'
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated'
import z from 'zod'
import { Icon } from '@/components/ui/icon'
import { ProgressBar } from '@/components/ui/progress-bar'
import { UserAvatar } from '@/components/ui/user-avatar'
import { api } from '@/convex/_generated/api'
import type { Id } from '@/convex/_generated/dataModel'
import { type Currency, getCurrencyByCode } from '@/currencies'
import { useZodForm } from '@/hooks/use-zod-form'
import { type QueryResults, queryKeys } from '@/query-keys'
import { distributeAmount } from '@/utils'

const SplitsScreen = () => {
  const { groupId } = useLocalSearchParams<{
    groupId: Id<'groups'>
  }>()

  const { data: group, isLoading } = useQuery(queryKeys.groups.getById(groupId))

  if (isLoading) {
    return <Text>Loading...</Text>
  }

  if (!group) {
    return null
  }

  return <InnerSplitScreen group={group} />
}

type InnerSplitScreenProps = {
  group: QueryResults['groups']['getById']
}

const InnerSplitScreen = ({ group }: InnerSplitScreenProps) => {
  const router = useRouter()

  const createExpenseMutation = useMutation({
    mutationFn: useConvexMutation(api.expenses.createExpense),
    onSuccess: () => {
      router.replace({
        pathname: '/groups/[groupId]',
        params: { groupId: group._id },
      })
    },
  })

  const {
    amount: amountString,
    description,
    currency,
    userId,
  } = useLocalSearchParams<{
    amount: string
    description: string
    currency: Currency['code']
    userId: Id<'users'>
  }>()

  const amount = Number(amountString)

  const distributedAmounts = distributeAmount({
    amount,
    userIds: group.members.map((m) => m.id),
    priorityUserId: userId,
  })

  const form = useZodForm(formSchema, {
    defaultValues: {
      splits: group.members.map((member, index) => ({
        userId: member.id,
        amount: distributedAmounts[index],
        isActive: true,
      })),
    },
  })

  const handleSubmit = form.handleSubmit((values) => {
    createExpenseMutation.mutate({
      groupId: group._id,
      amount,
      currency,
      description,
      paidByUserId: userId,
      expenseDate: Date.now(),
      splits: values.splits
        .filter((split) => split.isActive)
        .map((split) => ({
          userId: split.userId as Id<'users'>,
          amount: typeof split.amount === 'string' ? Number(split.amount) : split.amount,
        })),
    })
  })

  const splits = useFieldArray({
    control: form.control,
    name: 'splits',
  })

  const splitsWatched = useWatch({
    control: form.control,
    name: 'splits',
  })

  const currentSum =
    Math.round(
      splitsWatched
        .filter((split) => split.isActive)
        .map((item) => (typeof item.amount === 'string' ? Number(item.amount) || 0 : item.amount))
        .reduce((acc, item) => acc + item, 0) * 10,
    ) / 10

  const selectedCurrency = getCurrencyByCode(currency)

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={60}
    >
      <View className="flex-1 p-4">
        <View className="flex-row items-center">
          <View className="w-12">
            <Button isIconOnly size="sm" variant="secondary" onPress={() => router.back()}>
              <Icon name="chevronLeft" className="text-foreground" />
            </Button>
          </View>

          <View className="flex-1 items-center justify-center">
            <Text className="text-xl font-bold text-foreground text-center">Splits</Text>
          </View>

          <View className="w-12" />
        </View>

        <View className="my-8 flex-row justify-between items-center">
          <Text className="text-foreground text-xl font-medium">{description}</Text>
          <Text className="text-foreground">
            {`${selectedCurrency?.emoji} ${selectedCurrency?.country} (${selectedCurrency?.code})`}
          </Text>
        </View>

        <View>
          <FlatList
            data={splits.fields}
            keyExtractor={(item) => item.userId}
            contentContainerClassName="gap-2"
            renderItem={({ item, index }) => {
              const foundMember = group.members.find((member) => member.id === item.userId)

              if (!foundMember) {
                return null
              }

              return (
                <View className="flex-row items-center justify-between gap-4">
                  <View
                    className={cn('flex-row gap-2 items-center', {
                      'opacity-50': !item.isActive,
                    })}
                  >
                    <UserAvatar name={foundMember.name} image={foundMember.image} size="sm" />
                    <Text className="text-foreground">{foundMember.name}</Text>
                    {foundMember.id === userId && (
                      <Icon name="receipt" size={4 * 4} className="text-accent" />
                    )}
                  </View>

                  <View className="flex-row items-center justify-end gap-2 flex-1">
                    <TextField className="flex-1" isDisabled={!item.isActive}>
                      <TextField.Input
                        className="w-30 h-8 self-end"
                        value={
                          typeof item.amount === 'number' ? item.amount.toString() : item.amount
                        }
                        placeholder="0.00"
                        inputMode="decimal"
                        onChangeText={(text) => splits.update(index, { ...item, amount: text })}
                      />
                    </TextField>

                    <Checkbox
                      isSelected={item.isActive}
                      onSelectedChange={() => {
                        splits.update(index, { ...item, isActive: !item.isActive })
                      }}
                    />
                  </View>
                </View>
              )
            }}
          />
        </View>

        <ProgressBar min={currentSum} max={amount} className="my-4" />

        {currentSum !== amount && (
          <Animated.View entering={FadeIn} exiting={FadeOut}>
            <Button
              size="sm"
              variant="ghost"
              className="self-start"
              onPress={() => {
                const activeRows = splitsWatched.filter((item) => item.isActive)
                const distributedAmounts = distributeAmount({
                  amount,
                  userIds: activeRows.map((row) => row.userId),
                  priorityUserId: userId,
                })

                activeRows.forEach((item, activeIndex) => {
                  const index = splitsWatched.findIndex((i) => i.userId === item.userId)
                  splits.update(index, { ...item, amount: distributedAmounts[activeIndex] })
                })
              }}
            >
              <Icon name="scale" size={16} className="text-foreground" />
              <Button.Label className="text-accent">Reset to even distribution</Button.Label>
            </Button>
          </Animated.View>
        )}

        <Button
          isDisabled={currentSum !== amount}
          onPress={handleSubmit}
          className="mt-auto"
          layout={LinearTransition.springify()}
        >
          <Icon name="plus" size={16} className="text-white" />
          <Button.Label>Create Expense</Button.Label>
        </Button>
      </View>
    </KeyboardAvoidingView>
  )
}

const formSchema = z.object({
  splits: z.array(
    z.object({
      userId: z.custom<Id<'users'>>(),
      amount: z.union([z.string(), z.number()]).transform((val) => {
        const num = typeof val === 'string' ? Number(val) : val
        return Number.isNaN(num) ? 0 : num
      }),
      isActive: z.boolean(),
    }),
  ),
})

export default SplitsScreen
