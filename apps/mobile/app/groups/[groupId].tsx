import { useQuery } from '@tanstack/react-query'
import { Image as ExpoImage } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { Stack, useLocalSearchParams } from 'expo-router'
import { Button, Chip, useThemeColor } from 'heroui-native'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { withUniwind } from 'uniwind'

const Image = withUniwind(ExpoImage)

import type React from 'react'
import ParallaxScrollView from '@/components/parallax-scroll-view'
import { Icon } from '@/components/ui/icon'
import type { Id } from '@/convex/_generated/dataModel'
import { type QueryResults, queryKeys } from '@/query-keys'

const HeaderContent = ({ group }: { group: QueryResults['groups']['getById'] }) => {
  const isPlus = false

  return (
    <View className="flex-1 items-center justify-center">
      <View>
        <Chip
          size="lg"
          variant="soft"
          color={isPlus ? 'success' : 'danger'}
          className={isPlus ? 'bg-green-100' : 'bg-red-100'}
        >
          <Chip.Label className={isPlus ? 'text-green-600' : 'text-red-800'}>
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
              maximumFractionDigits: 0,
            }).format(isPlus ? 127 : -248)}
          </Chip.Label>
        </Chip>
      </View>
    </View>
  )
}

type WrapperProps = {
  children: React.ReactNode
  group: QueryResults['groups']['getById']
}

const GroupDetalsWrapper = ({ children, group }: WrapperProps) => {
  const foreground = useThemeColor('foreground')
  const background = useThemeColor('background')

  return (
    <ParallaxScrollView
      headerImage={
        group.imageUrl ? (
          <View className="flex-1">
            <Image source={{ uri: group.imageUrl }} className="absolute inset-0" />
            <HeaderContent group={group} />
          </View>
        ) : (
          <View className="flex-1">
            <LinearGradient colors={[foreground, background]} style={StyleSheet.absoluteFill} />
            <HeaderContent group={group} />
          </View>
        )
      }
      scrollEnabled
    >
      {children}
    </ParallaxScrollView>
  )
}

export default function GroupDetailScreen() {
  const { groupId, name } = useLocalSearchParams<{ groupId: Id<'groups'>; name: string }>()

  const { data: group } = useQuery(queryKeys.groups.getById(groupId))

  if (!group) {
    return null
  }

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen
        options={{
          title: name,
          // headerRight: () => (
          //   <Pressable
          //     onPress={() => console.log('Settings pressed')}
          //     hitSlop={8}
          //     style={{ padding: 0 }}
          //     // className="bg-red-100 absolute inset-0"
          //   >
          //     <Icon name="settings" color="white" />
          //   </Pressable>
          // ),
        }}
      />

      <GroupDetalsWrapper group={group}>
        <Text
          className="text-3xl font-semibold text-foreground mb-2"
          style={{
            textShadowColor: 'rgba(0, 0, 0, 0.4)',
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 4,
          }}
        >
          {group.name}
        </Text>
        <Text className="text-base text-muted-foreground mb-4">Group ID: {groupId}</Text>

        {/* Lorem sections for testing scroll */}
        <View className="gap-4">
          <View className="bg-card p-4 rounded-xl">
            <Text className="text-lg font-medium text-foreground mb-2">About</Text>
            <Text className="text-foreground">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris.
            </Text>
          </View>

          <View className="bg-card p-4 rounded-xl">
            <Text className="text-lg font-medium text-foreground mb-2">Members</Text>
            <Text className="text-foreground">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident.
            </Text>
          </View>

          <View className="bg-card p-4 rounded-xl">
            <Text className="text-lg font-medium text-foreground mb-2">Recent Activity</Text>
            <Text className="text-foreground">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
              laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
              architecto beatae vitae dicta sunt explicabo.
            </Text>
          </View>

          <View className="bg-card p-4 rounded-xl">
            <Text className="text-lg font-medium text-foreground mb-2">Settings</Text>
            <Text className="text-foreground">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia
              consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
            </Text>
          </View>

          <View className="bg-card p-4 rounded-xl">
            <Text className="text-lg font-medium text-foreground mb-2">More Content</Text>
            <Text className="text-foreground">
              Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci
              velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam
              aliquam quaerat voluptatem.
            </Text>
          </View>
        </View>
      </GroupDetalsWrapper>
    </View>
  )
}
