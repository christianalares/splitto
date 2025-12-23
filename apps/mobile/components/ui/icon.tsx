import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Ellipsis,
  FileStack,
  ImagePlus,
  type LucideProps,
  Plus,
  Receipt,
  Scale,
  Search,
  Settings,
  SquarePen,
  Trash2,
  Users,
  X,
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
  imagePlus: withUniwind(ImagePlus),
  scale: withUniwind(Scale),
  search: withUniwind(Search),
  close: withUniwind(X),
  receipt: withUniwind(Receipt),
  ellipsis: withUniwind(Ellipsis),
  trash: withUniwind(Trash2),
  squarePen: withUniwind(SquarePen),
}

export type IconName = keyof typeof icons

type Props = {
  name: IconName
} & LucideProps

export const Icon = ({ name, color, ...props }: Props) => {
  const IconComponent = icons[name]

  return <IconComponent {...props} color={color ?? 'currentColor'} />
}
