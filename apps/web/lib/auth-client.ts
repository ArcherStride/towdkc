// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient()

export const { signIn, signUp, signOut, useSession } = authClient
