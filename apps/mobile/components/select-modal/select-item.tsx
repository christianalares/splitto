import { BlurView } from 'expo-blur'
import { cn, Select, useSelect } from 'heroui-native'
import { Platform, StyleSheet, Text, View } from 'react-native'

type BaseSelectItem = {
  label: string
  value: string
}

type Props<TItem extends BaseSelectItem = BaseSelectItem> = {
  data: TItem
  isDark?: boolean
  renderItem?: (item: TItem) => React.ReactNode
}

export const SelectItem = <TItem extends BaseSelectItem = BaseSelectItem>({
  data,
  isDark = false,
  renderItem,
}: Props<TItem>) => {
  const { value: selectedValue } = useSelect()

  const isSelected = selectedValue?.value === data.value
  const isSelectedAndroid = isSelected && Platform.OS === 'android'

  return (
    <Select.Item
      key={data.value}
      value={data.value}
      label={data.label}
      className={cn(
        'pl-4 pr-3 py-4 rounded-2xl overflow-hidden',
        isSelectedAndroid && 'bg-neutral-400/40',
        isSelectedAndroid && isDark && 'bg-neutral-800/40',
      )}
      style={styles.container}
    >
      {isSelected && Platform.OS === 'ios' && (
        <View className="absolute inset-0">
          <BlurView
            tint={isDark ? 'systemUltraThinMaterialLight' : 'systemUltraThinMaterialDark'}
            intensity={isDark ? 10 : 20}
            style={StyleSheet.absoluteFillObject}
          />
        </View>
      )}
      <View className="flex-row items-center gap-3 flex-1">
        {renderItem ? (
          renderItem(data)
        ) : (
          <Text className={cn('text-lg font-medium flex-1', isDark ? 'text-white' : 'text-black')}>
            {data.label}
          </Text>
        )}
      </View>
      <Select.ItemIndicator
        className={cn(
          'size-5 rounded-full items-center justify-center',
          isDark ? 'bg-white' : 'bg-neutral-500',
        )}
      >
        <Text className={cn('text-xs', isDark ? 'text-black' : 'text-white')}>✓</Text>
      </Select.ItemIndicator>
    </Select.Item>
  )
}

const styles = StyleSheet.create({
  container: {
    borderCurve: 'continuous',
  },
})
