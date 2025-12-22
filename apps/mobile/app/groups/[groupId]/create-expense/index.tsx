import { useQuery } from '@tanstack/react-query'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Button, TextField } from 'heroui-native'
import { useEffect } from 'react'
import { Controller } from 'react-hook-form'
import { KeyboardAvoidingView, Platform, Text, View } from 'react-native'
import { LinearTransition } from 'react-native-reanimated'
import z from 'zod'
import { SelectModal } from '@/components/select-modal'
import { Icon } from '@/components/ui/icon'
import { UserAvatar } from '@/components/ui/user-avatar'
import type { Id } from '@/convex/_generated/dataModel'
import { CURRENCIES, currencyCodeSchema } from '@/currencies'
import { useCurrencyStorage } from '@/hooks/use-currency-storage'
import { useZodForm } from '@/hooks/use-zod-form'
import { queryKeys } from '@/query-keys'

const currencies = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.country} (${c.code})`,
  emoji: c.emoji,
}))

const createExpenseFormSchema = z.object({
  amount: z.number({ error: 'Amount is required' }).positive({ error: 'Amount must be positive' }),
  currency: currencyCodeSchema,
  description: z.string().min(1, { message: 'Description is required' }),
  userId: z.custom<Id<'users'>>(),
})

const CreateExpenseScreen = () => {
  const router = useRouter()
  const { groupId } = useLocalSearchParams<{ groupId: Id<'groups'> }>()
  const { data: group } = useQuery(queryKeys.groups.getById(groupId))
  const {
    currency: lastUsedCurrency,
    setCurrency: saveLastUsedCurrency,
    isLoading,
  } = useCurrencyStorage(currencies[0].value)

  const form = useZodForm(createExpenseFormSchema, {
    defaultValues: {
      currency: lastUsedCurrency,
    },
  })

  // Update form when stored currency loads
  useEffect(() => {
    if (!isLoading && lastUsedCurrency) {
      form.setValue('currency', lastUsedCurrency)
    }
  }, [lastUsedCurrency, isLoading, form])

  const handleSubmit = form.handleSubmit((values) => {
    router.push({
      pathname: `/groups/[groupId]/create-expense/splits`,
      params: {
        groupId,
        amount: values.amount.toString(),
        description: values.description,
        currency: values.currency,
        userId: values.userId,
      },
    })
  })

  const groupMembers = (group?.members ?? []).map((member) => ({
    image: member.image,
    label: member.name,
    value: member.id,
  }))

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={60}
    >
      <View className="flex-1 p-4 gap-4">
        <View>
          <Text className="text-xl font-bold text-foreground text-center">New Expense</Text>
        </View>

        <TextField isInvalid={!!form.formState.errors.amount}>
          <TextField.Label>Amount</TextField.Label>
          <Controller
            control={form.control}
            name="amount"
            render={({ field }) => (
              <TextField.Input
                autoFocus
                value={field.value?.toString() ?? ''}
                onChangeText={(value) => field.onChange(Number(value))}
                placeholder="0.00"
                inputMode="decimal"
              >
                <TextField.InputEndContent>
                  <Controller
                    control={form.control}
                    name="currency"
                    render={({ field }) => {
                      const foundCurrency =
                        currencies.find((c) => c.value === field.value) || currencies[0]

                      return (
                        <SelectModal
                          triggerClassName="-mr-2"
                          variant="ghost"
                          data={currencies}
                          value={foundCurrency}
                          onChange={(val) => {
                            field.onChange(val.value)
                            saveLastUsedCurrency(val.value)
                          }}
                          title="Select Currency"
                          renderLabel={(item) => (
                            <>
                              <Text>{item.emoji}</Text>
                              <Button.Label>{item.label}</Button.Label>
                            </>
                          )}
                          renderListItem={(item) => (
                            <View className="flex-1 flex-row items-center gap-2">
                              <Text className="text-lg text-foreground">{item.emoji}</Text>
                              <Text className="text-lg text-foreground">{item.label}</Text>
                            </View>
                          )}
                        />
                      )
                    }}
                  />
                </TextField.InputEndContent>
              </TextField.Input>
            )}
          />
          <TextField.ErrorMessage>{form.formState.errors.amount?.message}</TextField.ErrorMessage>
        </TextField>

        <TextField isInvalid={!!form.formState.errors.description}>
          <TextField.Label>Description</TextField.Label>
          <Controller
            control={form.control}
            name="description"
            render={({ field }) => (
              <TextField.Input
                value={field.value}
                onChangeText={(value) => field.onChange(value)}
                placeholder="Dinner, groceries, etc."
                onSubmitEditing={handleSubmit}
              />
            )}
          />
          <TextField.ErrorMessage>
            {form.formState.errors.description?.message}
          </TextField.ErrorMessage>
        </TextField>

        <Controller
          control={form.control}
          name="userId"
          render={({ field }) => {
            const foundMember = groupMembers.find((m) => m.value === field.value) ?? groupMembers[0]

            return (
              <View>
                <Text className="text-foreground text-base mb-1.5 ml-1 font-medium">Who paid?</Text>
                <SelectModal
                  data={groupMembers}
                  value={foundMember}
                  onChange={(val) => field.onChange(val.value)}
                  title="Select Member"
                  triggerClassName="rounded-2xl h-12 justify-start"
                  renderLabel={(item) => (
                    <>
                      <UserAvatar
                        name={item.label}
                        image={item.image}
                        className="size-6 border-0"
                      />
                      <Button.Label>{item.label}</Button.Label>
                    </>
                  )}
                  renderListItem={(item) => (
                    <View className="flex-1 flex-row items-center gap-4">
                      <UserAvatar
                        name={item.label}
                        image={item.image}
                        className="size-8 border-0"
                      />
                      <Text className="text-lg text-foreground">{item.label}</Text>
                    </View>
                  )}
                />
              </View>
            )
          }}
        />

        <Button onPress={handleSubmit} className="mt-auto" layout={LinearTransition.springify()}>
          <Button.Label>Next</Button.Label>
          <Icon name="chevronRight" size={16} className="text-white" />
        </Button>
      </View>
    </KeyboardAvoidingView>
  )
}

export default CreateExpenseScreen
