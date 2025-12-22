import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'
import type { Currency } from '@/currencies'

type CurrencyCode = Currency['code']

const CURRENCY_STORAGE_KEY = '@last_used_currency'

export const useCurrencyStorage = (defaultCurrency: CurrencyCode) => {
  const [currency, setCurrency] = useState<CurrencyCode>(defaultCurrency)
  const [isLoading, setIsLoading] = useState(true)

  // Load the last used currency on mount
  useEffect(() => {
    const loadCurrency = async () => {
      try {
        const stored = await AsyncStorage.getItem(CURRENCY_STORAGE_KEY)
        if (stored) {
          setCurrency(stored as CurrencyCode)
        }
      } catch (error) {
        console.error('Failed to load currency:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadCurrency()
  }, [])

  // Save currency whenever it changes
  const saveCurrency = async (newCurrency: CurrencyCode) => {
    try {
      await AsyncStorage.setItem(CURRENCY_STORAGE_KEY, newCurrency)
      setCurrency(newCurrency)
    } catch (error) {
      console.error('Failed to save currency:', error)
    }
  }

  return {
    currency,
    setCurrency: saveCurrency,
    isLoading,
  }
}
