import { Bell, FileStack, type LucideProps, Plus, Settings, Users } from 'lucide-react-native'
import { withUniwind } from 'uniwind'

const icons = {
  plus: withUniwind(Plus),
  settings: withUniwind(Settings),
  bell: withUniwind(Bell),
  users: withUniwind(Users),
  fileStack: withUniwind(FileStack),
}

export type IconName = keyof typeof icons

type Props = {
  name: IconName
} & LucideProps

export const Icon = ({ name, color, ...props }: Props) => {
  const IconComponent = icons[name]

  return <IconComponent {...props} color={color ?? 'currentColor'} />
}
