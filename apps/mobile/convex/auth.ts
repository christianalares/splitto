import Google from '@auth/core/providers/google'
import { convexAuth } from '@convex-dev/auth/server'

export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers: [Google],
  callbacks: {
    async redirect({ redirectTo }) {
      // Allow your app's custom scheme and dev URLs
      const allowedPrefixes = [
        'apiroutes://', // Your custom scheme
        'exp://', // Expo Go dev
        'http://localhost', // Web dev
      ]

      const isAllowed = allowedPrefixes.some((prefix) => redirectTo.startsWith(prefix))

      if (!isAllowed) {
        throw new Error(`Invalid redirectTo URI: ${redirectTo}`)
      }

      return redirectTo
    },
  },
})
