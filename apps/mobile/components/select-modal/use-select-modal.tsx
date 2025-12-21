import { useState } from 'react'
import type { ModelOption } from './types'

export const useSelectModal = (options: ModelOption[], defaultOption: ModelOption) => {
  const [selectedItem, setSelectedItem] = useState<ModelOption>(defaultOption)

  return {
    options,
    selectedItem,
    setSelectedItem,
  }
}
