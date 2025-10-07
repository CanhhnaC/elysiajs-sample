import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { admin, anonymous, openAPI } from "better-auth/plugins"

import * as schema from "../schemas"
import { db } from "./db"

export const auth = betterAuth({
  basePath: "/api",
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema,
  }),
  plugins: [openAPI(), admin(), anonymous()],
  emailAndPassword: {
    enabled: true,
  },
})
