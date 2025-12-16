import { useConvexMutation } from '@convex-dev/react-query'
import { useMutation } from '@tanstack/react-query'
import * as ImagePicker from 'expo-image-picker'
import { router, useLocalSearchParams } from 'expo-router'
import { Button } from 'heroui-native'
import { useState } from 'react'
import { Image, Pressable, Text, View } from 'react-native'
import { Icon } from '@/components/ui/icon'
import { api } from '@/convex/_generated/api'
import type { Id } from '@/convex/_generated/dataModel'

const imageToBlob = async (image: string) => {
  const response = await fetch(image)
  const blob = await response.blob()

  return blob
}

const uploadImage = async ({ uploadUrl, blob }: { uploadUrl: string; blob: Blob }) => {
  const uploadResponse = await fetch(uploadUrl, {
    method: 'POST',
    headers: { 'Content-Type': blob.type },
    body: blob,
  })

  const { storageId } = (await uploadResponse.json()) as { storageId: Id<'_storage'> }

  return storageId
}

export default function UploadImageScreen() {
  const { groupId } = useLocalSearchParams<{ groupId: Id<'groups'> }>()
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  // const [isUploading, setIsUploading] = useState(false)

  const generateUploadUrlMutation = useMutation({
    mutationFn: useConvexMutation(api.upload.generateUploadUrl),
  })

  const setGroupImageMutation = useMutation({
    mutationFn: useConvexMutation(api.upload.setGroupImage),
  })

  const uploadImageMutation = useMutation({
    mutationFn: uploadImage,
  })

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    })

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri)
    }
  }

  const handleUpload = async () => {
    if (!selectedImage || !groupId) {
      return
    }

    generateUploadUrlMutation.mutate(
      {},
      {
        onSuccess: async (uploadUrl) => {
          const blob = await imageToBlob(selectedImage)

          uploadImageMutation.mutate(
            { uploadUrl, blob },
            {
              onSuccess: (storageId) => {
                setGroupImageMutation.mutate(
                  { groupId, storageId },
                  {
                    onSuccess: () => {
                      router.replace('/(tabs)/(groups)')
                    },
                  },
                )
              },
            },
          )
        },
      },
    )
  }

  const isUploading =
    generateUploadUrlMutation.isPending ||
    uploadImageMutation.isPending ||
    setGroupImageMutation.isPending

  return (
    <View className="flex-1 p-4">
      <Text className="text-foreground/70 mb-4">Upload an image for your group (optional)</Text>

      <Pressable onPress={pickImage}>
        {selectedImage ? (
          <Image source={{ uri: selectedImage }} className="aspect-square w-full rounded-xl" />
        ) : (
          <View className="aspect-square items-center justify-center border-2 border-dashed border-foreground/20 rounded-xl gap-4">
            <View className="opacity-30">
              <Icon name="imagePlus" size={48} className="text-foreground" />
            </View>
            <Text className="text-foreground/50">Tap to select an image</Text>
          </View>
        )}
      </Pressable>

      <Button onPress={handleUpload} className="mt-4" isDisabled={!selectedImage || isUploading}>
        <Button.Label>{isUploading ? 'Uploading...' : 'Upload Image'}</Button.Label>
      </Button>

      <Button
        variant="ghost"
        onPress={() => {
          router.replace('/(tabs)/(groups)')
        }}
        className="mt-2"
        isDisabled={isUploading}
      >
        <Button.Label>Skip for now</Button.Label>
      </Button>
    </View>
  )
}
