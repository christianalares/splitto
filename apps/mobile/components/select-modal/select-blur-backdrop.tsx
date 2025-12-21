import { Select, useSelectAnimation } from 'heroui-native'
import { StyleSheet } from 'react-native'
import { interpolate, useDerivedValue } from 'react-native-reanimated'
import { AnimatedBlurView } from './animated-blur-view'

type Props = {
  maxIntensity?: number
  isDark?: boolean
}

export const SelectBlurBackdrop = ({ maxIntensity, isDark = false }: Props) => {
  const { progress, isDragging, isGestureReleaseAnimationRunning } = useSelectAnimation()

  const blurIntensity = useDerivedValue(() => {
    const defaultMaxIntensityValue = isDark ? 75 : 50
    const computedMaxIntensityValue = maxIntensity ?? defaultMaxIntensityValue

    if ((isDragging.get() || isGestureReleaseAnimationRunning.get()) && progress.get() <= 1) {
      return computedMaxIntensityValue
    }

    return interpolate(progress.get(), [0, 1, 2], [0, computedMaxIntensityValue, 0])
  })

  return (
    <Select.Close style={StyleSheet.absoluteFill}>
      <AnimatedBlurView
        blurIntensity={blurIntensity}
        tint={isDark ? 'dark' : 'light'}
        style={StyleSheet.absoluteFill}
      />
    </Select.Close>
  )
}
