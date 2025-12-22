import { useQuery } from '@tanstack/react-query'
import { Image as ExpoImage } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Button, Card, Chip, PressableFeedback, Tabs, useThemeColor } from 'heroui-native'
import groupBy from 'lodash.groupby'
import type React from 'react'
import { useState } from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import Animated, {
  type AnimatedRef,
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
} from 'react-native-reanimated'
import { withUniwind } from 'uniwind'
import { Header } from '@/components/header'
import ParallaxScrollView from '@/components/parallax-scroll-view'
import { Icon } from '@/components/ui/icon'
import { UserAvatar } from '@/components/ui/user-avatar'
import type { Id } from '@/convex/_generated/dataModel'
import { type Currency, getCurrencyByCode } from '@/currencies'
import { type QueryResults, queryKeys } from '@/query-keys'
import { formatCurrency, formatDate } from '@/utils'

const Image = withUniwind(ExpoImage)

const HeaderContent = ({ group }: { group: QueryResults['groups']['getById'] }) => {
  // const { data: user } = useQuery(queryKeys.user.me())
  const { data: expensesData } = useQuery(queryKeys.expenses.getByGroup(group._id))
  const expenses = expensesData ?? []

  const groupedByCurrency = Object.entries(groupBy(expenses, (expense) => expense.currency))

  return (
    <View className="flex-1 items-center justify-center">
      <View className="mt-4">
        {/* <Text
          className="font-bold text-foreground"
          style={{
            textShadowColor: 'rgba(0, 0, 0, .2)',
            textShadowOffset: { width: 1, height: 1 },
            textShadowRadius: 2,
          }}
        >
          TOTAL SPENT:
        </Text> */}

        <View>
          {groupedByCurrency.map(([currency, expenses]) => {
            const totalForCurrency = expenses.reduce((acc, expense) => acc + expense.amount, 0)
            const currencyData = getCurrencyByCode(currency as Currency['code'])

            return (
              <View key={currency} className="flex-row items-center gap-1">
                <Text
                  style={{
                    textShadowColor: 'rgba(0, 0, 0, .2)',
                    textShadowOffset: { width: 1, height: 1 },
                    textShadowRadius: 2,
                  }}
                  className="text-3xl"
                >
                  {currencyData?.emoji}
                </Text>

                <Text
                  className="text-foreground text-xl"
                  style={{
                    textShadowColor: 'rgba(0, 0, 0, .3)',
                    textShadowOffset: { width: 1, height: 1 },
                    textShadowRadius: 2,
                  }}
                >
                  {formatCurrency(totalForCurrency, currency)}
                </Text>
              </View>
            )
          })}
        </View>
      </View>

      {/* <Text>Total spent: {totalSpent}</Text> */}
    </View>
  )
}

type WrapperProps = {
  children: React.ReactNode
  group: QueryResults['groups']['getById']
  scrollRef?: AnimatedRef<Animated.ScrollView>
}

const GroupDetalsWrapper = ({ children, group, scrollRef }: WrapperProps) => {
  const foreground = useThemeColor('foreground')
  const background = useThemeColor('background')

  return (
    <ParallaxScrollView
      headerImage={
        group.imageUrl ? (
          <View className="flex-1">
            <Image source={{ uri: group.imageUrl }} className="absolute inset-0" />
            <HeaderContent group={group} />
          </View>
        ) : (
          <View className="flex-1">
            <LinearGradient colors={[foreground, background]} style={StyleSheet.absoluteFill} />
            <HeaderContent group={group} />
          </View>
        )
      }
      scrollEnabled
      scrollRef={scrollRef}
    >
      {children}
    </ParallaxScrollView>
  )
}

export default function GroupDetailScreen() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('expenses')
  const { groupId } = useLocalSearchParams<{ groupId: Id<'groups'>; name: string }>()

  const { data } = useQuery(queryKeys.expenses.getByGroup(groupId))
  const expenses = data ?? []

  const scrollRef = useAnimatedRef<Animated.ScrollView>()
  const scrollOffset = useScrollOffset(scrollRef)

  const backButtonAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollOffset.get(), [0, 100], [1, 0], 'clamp'),
  }))

  const { data: group } = useQuery(queryKeys.groups.getById(groupId))

  if (!group) {
    return null
  }

  return (
    <>
      <Header blurred={false}>
        <Animated.View style={backButtonAnimatedStyle}>
          <Button
            isIconOnly
            onPress={() => router.dismissTo('/(tabs)')}
            size="sm"
            variant="secondary"
          >
            <Icon name="chevronLeft" className="text-foreground" />
          </Button>
        </Animated.View>

        <Button
          isIconOnly
          onPress={() => {
            router.push(`/groups/${groupId}/create-expense`)
          }}
          size="sm"
          variant="primary"
        >
          <Icon name="plus" className="text-white" />
        </Button>
      </Header>

      <View className="flex-1 bg-background">
        <GroupDetalsWrapper group={group} scrollRef={scrollRef}>
          <Text
            className="text-3xl font-semibold text-foreground mb-2"
            style={{
              textShadowColor: 'rgba(0, 0, 0, .2)',
              textShadowOffset: { width: 0, height: 0 },
              textShadowRadius: 4 * 2,
            }}
          >
            {group.name}
          </Text>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
            <Tabs.List>
              <Tabs.Indicator />

              <Tabs.Trigger value="expenses">
                <Tabs.Label>Expenses</Tabs.Label>
              </Tabs.Trigger>

              <Tabs.Trigger value="balance">
                <Tabs.Label>Balance</Tabs.Label>
              </Tabs.Trigger>

              <Tabs.Trigger value="payments">
                <Tabs.Label>Payments</Tabs.Label>
              </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="expenses" className="mt-4">
              <ExpensesTab expenses={expenses} />
            </Tabs.Content>

            <Tabs.Content value="balance" className="mt-4">
              <Text className="text-foreground">Balance</Text>
            </Tabs.Content>

            <Tabs.Content value="payments" className="mt-4">
              <Text className="text-foreground">Payments</Text>
            </Tabs.Content>
          </Tabs>
        </GroupDetalsWrapper>
      </View>
    </>
  )
}

type ExpensesTabProps = {
  expenses: QueryResults['expenses']['getByGroup']
}
const ExpensesTab = ({ expenses }: ExpensesTabProps) => {
  const { data: user } = useQuery(queryKeys.user.me())

  const { groupId } = useLocalSearchParams<{ groupId: Id<'groups'>; name: string }>()

  const router = useRouter()

  if (!user) {
    return null
  }

  return (
    <FlatList
      data={expenses}
      scrollEnabled={false}
      contentContainerClassName="gap-4"
      ListEmptyComponent={
        <View className="flex-1 items-center justify-center mt-8 h-full">
          <Text className="text-xl text-muted">No expenses created yet</Text>
          <Button
            // isIconOnly
            className="mt-4"
            onPress={() =>
              router.push({
                pathname: '/groups/[groupId]/create-expense',
                params: { groupId },
              })
            }
          >
            <Icon name="plus" className="text-white" />
            <Button.Label>Create expense</Button.Label>
          </Button>
        </View>
      }
      renderItem={({ item }) => {
        return (
          <PressableFeedback
            className="rounded-3xl"
            onPress={() =>
              router.push({
                pathname: '/expenses/[expenseId]',
                params: {
                  expenseId: item._id,
                  expenseDescription: item.description,
                },
              })
            }
          >
            <Card>
              <Card.Header className="flex-row justify-between">
                <View className="flex-row items-center gap-2">
                  <UserAvatar name={item.paidBy?.name ?? ''} image={item.paidBy?.image} size="sm" />

                  <View className="flex-col">
                    <Card.Title>{item.description}</Card.Title>
                    <Text className="text-xs text-muted">
                      {formatDate(new Date(item.expenseDate))}
                    </Text>
                  </View>
                </View>

                <Chip color="default" size="lg">
                  <Chip.Label className="text-muted">
                    {formatCurrency(item.amount, item.currency)}
                  </Chip.Label>
                </Chip>
              </Card.Header>

              <Card.Body>
                <View className="mt-4">
                  <Text className="text-sm text-muted">{getPaidByText(item, user.id)}</Text>
                </View>
              </Card.Body>
            </Card>
          </PressableFeedback>
        )
      }}
      keyExtractor={(item) => item._id}
    />
  )
}

const getPaidByText = (
  expense: QueryResults['expenses']['getByGroup'][number],
  userId: Id<'users'>,
): string => {
  const splitsCount = expense.splits.length
  const isUserInSplits = expense.splits.some((split) => split.userId === userId)

  // Case 1: Only you
  if (isUserInSplits && splitsCount === 1) {
    return 'Only you'
  }

  // Case 2: You and X others
  if (isUserInSplits && splitsCount > 1) {
    const othersCount = splitsCount - 1
    return `You and ${othersCount} ${othersCount === 1 ? 'other' : 'others'}`
  }

  // Case 3: Only X
  if (!isUserInSplits && splitsCount === 1) {
    const person = expense.splits[0]
    return `Only ${person.user?.name ?? 'Unknown'}`
  }

  // Case 4: X people
  if (!isUserInSplits && splitsCount > 1) {
    return `${splitsCount} people`
  }

  // Fallback
  return `${splitsCount} people`
}
