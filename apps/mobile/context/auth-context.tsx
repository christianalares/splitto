import { createContext, type ReactNode, useContext, useState } from 'react'

type AuthContextType = {
  isLoggedIn: boolean
  signIn: () => void
  signOut: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const signIn = () => setIsLoggedIn(true)
  const signOut = () => setIsLoggedIn(false)

  return (
    <AuthContext.Provider value={{ isLoggedIn, signIn, signOut }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
