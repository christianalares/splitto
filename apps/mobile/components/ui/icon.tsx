import {
  Bell,
  ChevronLeft,
  ChevronRight,
  FileStack,
  ImagePlus,
  type LucideProps,
  Plus,
  Settings,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react-native'
import { withUniwind } from 'uniwind'

const icons = {
  plus: withUniwind(Plus),
  settings: withUniwind(Settings),
  bell: withUniwind(Bell),
  users: withUniwind(Users),
  fileStack: withUniwind(FileStack),
  chevronRight: withUniwind(ChevronRight),
  chevronLeft: withUniwind(ChevronLeft),
  tendingDown: withUniwind(TrendingDown),
  tendingUp: withUniwind(TrendingUp),
  imagePlus: withUniwind(ImagePlus),
}

export type IconName = keyof typeof icons

type Props = {
  name: IconName
} & LucideProps

export const Icon = ({ name, color, ...props }: Props) => {
  const IconComponent = icons[name]

  return <IconComponent {...props} color={color ?? 'currentColor'} />
}
