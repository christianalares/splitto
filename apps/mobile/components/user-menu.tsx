import { useQuery } from '@tanstack/react-query'
import { Avatar } from 'heroui-native'
import { queryKeys } from '@/query-keys'

const getInitials = (name: string) => {
  const chunks = name.split(' ')

  if (chunks.length < 2) {
    return name.substring(0, 2).toUpperCase()
  }

  return `${chunks[0].substring(0, 1)}${chunks[1].substring(0, 1)}`.toUpperCase()
}

export const UserMenu = () => {
  const { data: user } = useQuery(queryKeys.user.me())

  if (!user) {
    return null
  }

  return (
    <Avatar alt="" className="size-6 mr-2">
      <Avatar.Image source={{ uri: user?.image }} />
      <Avatar.Fallback>{getInitials(user.name)}</Avatar.Fallback>
    </Avatar>
  )
}
