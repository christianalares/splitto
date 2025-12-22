import * as Haptics from 'expo-haptics'
import { Button, type ButtonVariant, cn, Select, TextField } from 'heroui-native'
import { useState } from 'react'
import { Keyboard, Platform, Text, View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import Animated, { Easing, SlideInDown } from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useUniwind } from 'uniwind'
import { HEADER_HEIGHT, Header } from '../header'
import { Icon } from '../ui/icon'
import { SelectBlurBackdrop } from './select-blur-backdrop'
import { SelectContentContainer } from './select-content-container'
import { SelectItem } from './select-item'

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView)

type BaseSelectItem = {
  label: string
  value: string
}

type Props<TItem extends BaseSelectItem = BaseSelectItem> = {
  variant?: ButtonVariant
  triggerClassName?: string
  data: TItem[]
  value: TItem
  onChange: (model: TItem) => void
  title: string
  renderLabel?: (value: TItem) => React.ReactNode
  renderListItem?: (item: TItem) => React.ReactNode
}

export const SelectModal = <TItem extends BaseSelectItem = BaseSelectItem>({
  data,
  value,
  onChange,
  title,
  renderLabel,
  renderListItem,
  variant,
  triggerClassName,
}: Props<TItem>) => {
  const { theme } = useUniwind()
  const isDark = theme === 'dark'

  const insets = useSafeAreaInsets()

  const [searchQuery, setSearchQuery] = useState('')

  const filteredData = data.filter((item) => {
    const query = searchQuery.toLowerCase()
    return item.label.toLowerCase().includes(query)
  })

  return (
    <Select
      value={value}
      onValueChange={(v) => {
        const modelValue = data.find((m) => m.value === v?.value)

        if (modelValue) {
          onChange(modelValue)
        }
      }}
      defaultValue={data[0]}
      animation={{
        entering: {
          type: 'timing',
          config: {
            duration: 400,
            easing: Easing.out(Easing.quad),
          },
        },
        exiting: {
          type: 'timing',
          config: {
            duration: 200,
            easing: Easing.out(Easing.quad),
          },
        },
      }}
    >
      <Select.Trigger asChild>
        <Button
          variant={variant ?? 'tertiary'}
          size="sm"
          className={cn(triggerClassName)}
          onPress={() => {
            Keyboard.dismiss()

            if (Platform.OS === 'android') {
              return
            }

            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft)
          }}
        >
          {renderLabel ? renderLabel(value) : <Button.Label>{value.label}</Button.Label>}
        </Button>
      </Select.Trigger>

      <Select.Portal>
        {Platform.OS === 'android' ? (
          <Select.Overlay className={isDark ? 'bg-neutral-900' : 'bg-neutral-100'} />
        ) : (
          <SelectBlurBackdrop isDark={isDark} />
        )}

        <SelectContentContainer>
          <Header>
            <View className="flex-row items-center">
              <View className="w-12">
                <Select.Close asChild>
                  <Button isIconOnly size="sm" variant="secondary">
                    <Icon name="close" className="text-foreground" />
                  </Button>
                </Select.Close>
              </View>

              <View className="flex-1 items-center justify-center">
                <Text className="text-xl font-bold text-foreground text-center">{title}</Text>
              </View>

              <View className="w-12" />
            </View>
          </Header>

          <View
            className="absolute left-0 right-0 flex-col px-4 py-2 z-50"
            style={{ top: insets.top + HEADER_HEIGHT + 4 * 4 }}
          >
            <TextField>
              <TextField.Input
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search..."
              >
                <TextField.InputStartContent>
                  <Icon name="search" size={4 * 4} className="text-muted" />
                </TextField.InputStartContent>

                {searchQuery.length > 0 && (
                  <TextField.InputEndContent>
                    <Button
                      isIconOnly
                      variant="secondary"
                      className="size-6"
                      onPress={() => setSearchQuery('')}
                    >
                      <Icon name="close" size={4 * 4} className="text-muted" />
                    </Button>
                  </TextField.InputEndContent>
                )}
              </TextField.Input>
            </TextField>
          </View>

          <AnimatedScrollView
            entering={SlideInDown.withInitialValues({
              originY: 100,
            })
              .springify()
              .damping(70)
              .stiffness(1000)}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              gap: 8,
              paddingBottom: insets.bottom + 80,
            }}
          >
            <Select.Close>
              <View style={{ height: insets.top + 100 }} />
            </Select.Close>

            {filteredData.map((m) => (
              <SelectItem key={m.value} data={m} isDark={isDark} renderItem={renderListItem} />
            ))}
          </AnimatedScrollView>
        </SelectContentContainer>
      </Select.Portal>
    </Select>
  )
}
