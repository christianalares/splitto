import { useConvexMutation } from '@convex-dev/react-query'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'expo-router'
import { Button, TextField } from 'heroui-native'
import { Controller } from 'react-hook-form'
import { View } from 'react-native'
import z from 'zod'
import { Icon } from '@/components/ui/icon'
import { api } from '@/convex/_generated/api'
import { useZodForm } from '@/hooks/use-zod-form'

const formSchema = z.object({
  name: z
    .string({ error: 'A group name is required' })
    .min(1, { error: 'A group name is required' }),
})

const CreateGroupScreen = () => {
  const router = useRouter()

  const createGroupMutation = useMutation({
    mutationFn: useConvexMutation(api.groups.createGroup),
    onSuccess: (groupId) => {
      // Navigate to upload image step with the new groupId
      router.push(`/(tabs)/(groups)/create-group/upload-image?groupId=${groupId}`)
    },
  })

  const form = useZodForm(formSchema)

  const handleSubmit = form.handleSubmit((values) => {
    createGroupMutation.mutate({
      name: values.name,
    })
  })

  return (
    <View className="flex-1 p-4">
      <TextField
        isInvalid={!!form.formState.errors.name}
        isDisabled={createGroupMutation.isPending}
      >
        <TextField.Label>Group name</TextField.Label>
        <Controller
          control={form.control}
          name="name"
          render={({ field }) => (
            <TextField.Input
              autoFocus
              value={field.value}
              onChangeText={(value) => field.onChange(value)}
              placeholder="Camping trip with friends"
              onSubmitEditing={handleSubmit}
            />
          )}
        />
        <TextField.ErrorMessage>{form.formState.errors.name?.message}</TextField.ErrorMessage>
      </TextField>

      <Button onPress={handleSubmit} className="mt-4" isDisabled={createGroupMutation.isPending}>
        <Icon name="plus" size={16} className="text-white" />
        <Button.Label>Create Group</Button.Label>
      </Button>
    </View>
  )
}

export default CreateGroupScreen
