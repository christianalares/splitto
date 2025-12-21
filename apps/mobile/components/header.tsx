import MaskedView from '@react-native-masked-view/masked-view'
import { BlurView } from 'expo-blur'
import { LinearGradient } from 'expo-linear-gradient'
import { StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useUniwind } from 'uniwind'

export const HEADER_HEIGHT = 40
export const FADE_HEIGHT = 24

type Props = {
  children: React.ReactNode
  blurred?: boolean
}

export const Header = ({ children, blurred = true }: Props) => {
  const insets = useSafeAreaInsets()
  const { theme } = useUniwind()

  const isDark = theme === 'dark'
  const totalHeight = insets.top + HEADER_HEIGHT + FADE_HEIGHT

  return (
    <View
      className="absolute top-0 left-0 right-0 z-10"
      style={{ height: totalHeight }}
      pointerEvents="box-none"
    >
      {/* Masked blur that fades out */}
      {blurred && (
        <MaskedView
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
          maskElement={
            <View className="flex-1">
              <View style={{ height: insets.top + HEADER_HEIGHT, backgroundColor: 'black' }} />
              <LinearGradient colors={['black', 'transparent']} style={{ height: FADE_HEIGHT }} />
            </View>
          }
        >
          <BlurView
            intensity={20}
            tint={isDark ? 'dark' : 'light'}
            style={StyleSheet.absoluteFill}
          />
        </MaskedView>
      )}

      {/* Header content (not masked, positioned on top) */}
      <View
        className="absolute left-0 right-0 flex-row items-center justify-between px-4"
        style={{ top: insets.top, height: HEADER_HEIGHT }}
        pointerEvents="box-none"
      >
        {children}
      </View>
    </View>
  )
}
