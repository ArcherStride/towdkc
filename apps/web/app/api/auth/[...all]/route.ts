// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { toNextJsHandler } from "better-auth/next-js"

import { auth } from "@/lib/auth"

export const { GET, POST } = toNextJsHandler(auth)
