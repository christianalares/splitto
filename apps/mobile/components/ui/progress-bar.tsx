import { cn, useThemeColor } from 'heroui-native'
import { useEffect, useState } from 'react'
import type { LayoutChangeEvent } from 'react-native'
import { Text, View } from 'react-native'
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated'

type Props = {
  min: number
  max: number
  className?: string
}

export const ProgressBar = ({ min, max, className }: Props) => {
  const dangerColor = useThemeColor('danger')
  const sucessColor = useThemeColor('success')
  const warningColor = useThemeColor('warning')

  const [containerWidth, setContainerWidth] = useState(0)
  const [textWidth, setTextWidth] = useState(0)

  const progress = max > 0 ? min / max : 0
  const animatedProgress = useSharedValue(0)
  const animatedColor = useSharedValue(0)

  useEffect(() => {
    animatedProgress.value = withSpring(progress, {
      damping: 50,
      stiffness: 200,
    })

    // Map progress to color state: 0 = warning, 1 = success, 2 = danger
    let colorState = 0
    if (progress > 1) {
      colorState = 2
    } else if (progress === 1) {
      colorState = 1
    } else {
      colorState = 0
    }

    animatedColor.value = withTiming(colorState, {
      duration: 300,
    })
  }, [progress, animatedProgress, animatedColor])

  const barAnimatedStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      animatedColor.value,
      [0, 1, 2],
      [warningColor, sucessColor, dangerColor],
    )

    return {
      transform: [{ scaleX: animatedProgress.value }],
      backgroundColor,
    }
  })

  const textAnimatedStyle = useAnimatedStyle(() => {
    const clampedProgress = Math.max(0, Math.min(1, animatedProgress.value))
    const desiredPosition = clampedProgress * containerWidth

    // Clamp position so text never goes beyond container bounds
    const minPosition = 0
    const maxPosition = containerWidth - textWidth
    const position = Math.max(minPosition, Math.min(maxPosition, desiredPosition))

    return {
      transform: [{ translateX: position }],
    }
  })

  const handleContainerLayout = (event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width)
  }

  const handleTextLayout = (event: LayoutChangeEvent) => {
    setTextWidth(event.nativeEvent.layout.width)
  }

  return (
    <View
      className={cn('h-6 bg-background-tertiary rounded-full overflow-hidden relative', className)}
      onLayout={handleContainerLayout}
    >
      <Animated.View className="h-full w-full origin-left absolute" style={barAnimatedStyle} />
      <Animated.View
        className="absolute left-0 top-0 h-full justify-center"
        style={textAnimatedStyle}
        onLayout={handleTextLayout}
      >
        <Text className="text-xs font-medium px-2 text-black">
          {min} / {max}
        </Text>
      </Animated.View>
    </View>
  )
}
