import { useQuery } from '@tanstack/react-query'
import { Avatar } from 'heroui-native'
import { queryKeys } from '@/query-keys'
import { getUserInitials } from '@/utils'

export const UserMenu = () => {
  const { data: user } = useQuery(queryKeys.user.me())

  if (!user) {
    return null
  }

  return (
    <Avatar alt="" className="size-6 mr-2">
      <Avatar.Image source={{ uri: user?.image }} />
      <Avatar.Fallback>{getUserInitials(user.name)}</Avatar.Fallback>
    </Avatar>
  )
}
