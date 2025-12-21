import { Avatar, type AvatarRootProps, cn } from 'heroui-native'
import { getUserInitials } from '@/utils'

type Props = {
  name: string
  image?: string
  className?: string
} & Omit<AvatarRootProps, 'alt'>

export const UserAvatar = ({ name, image, className, ...props }: Props) => {
  return (
    <Avatar className={cn('border-background border-2', className)} alt={name} {...props}>
      <Avatar.Image source={{ uri: image }} />
      <Avatar.Fallback
        classNames={{
          container: 'bg-warning',
          text: 'text-warning-foreground',
        }}
      >
        {getUserInitials(name)}
      </Avatar.Fallback>
    </Avatar>
  )
}
