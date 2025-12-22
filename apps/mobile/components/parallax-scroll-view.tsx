import { LinearGradient as ExpoLinearGradient } from 'expo-linear-gradient'
import { colorKit, useThemeColor } from 'heroui-native'
import type { PropsWithChildren, ReactElement } from 'react'
import { useWindowDimensions, View } from 'react-native'
import Animated, {
  type AnimatedRef,
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { withUniwind } from 'uniwind'

const AnimatedView = withUniwind(Animated.View)
const LinearGradient = withUniwind(ExpoLinearGradient)

type Props = PropsWithChildren<{
  headerImage: ReactElement
  scrollEnabled?: boolean
  scrollRef?: AnimatedRef<Animated.ScrollView>
}>

export default function ParallaxScrollView({
  children,
  headerImage,
  scrollEnabled,
  scrollRef: externalScrollRef,
}: Props) {
  const internalScrollRef = useAnimatedRef<Animated.ScrollView>()
  const scrollRef = externalScrollRef ?? internalScrollRef
  const scrollOffset = useScrollOffset(scrollRef)

  const insets = useSafeAreaInsets()
  const { height } = useWindowDimensions()

  const themeColorBackground = useThemeColor('background')

  const headerHeight = height * 0.4

  const headerAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(scrollOffset.get(), [-headerHeight, 0, headerHeight / 2], [1, 1, 0]),
      transform: [
        {
          translateY: interpolate(
            scrollOffset.get(),
            [-headerHeight, 0, headerHeight],
            [-headerHeight / 2, 0, headerHeight * 0.75],
          ),
        },
        {
          scale: interpolate(scrollOffset.get(), [-headerHeight, 0, headerHeight], [2, 1, 1]),
        },
      ],
    }
  })

  return (
    <Animated.ScrollView
      ref={scrollRef}
      scrollEventThrottle={16}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: insets.bottom + 12 }}
      scrollEnabled={scrollEnabled}
    >
      <AnimatedView
        className="overflow-hidden"
        style={[{ height: headerHeight }, headerAnimatedStyle]}
      >
        {headerImage}
        <LinearGradient
          colors={[colorKit.setAlpha(themeColorBackground, 0).hex(), themeColorBackground]}
          className="absolute bottom-0 left-0 right-0 h-[200px]"
        />
      </AnimatedView>

      <View className="flex-1 p-4 overflow-hidden -mt-[100px] z-50">{children}</View>
    </Animated.ScrollView>
  )
}
