import { Elysia } from "elysia"
import openapi from "@elysiajs/openapi"

import { OpenAPI } from "./lib/openapi"
import { authModule } from "./module/auth-module"

async function startServer() {
  const app = new Elysia()
    .use(
      openapi({
        documentation: {
          components: await OpenAPI.components,
          paths: await OpenAPI.getPaths(),
        },
      })
    )
    .onError(({ error, code }) => {
      if (code === "NOT_FOUND") return
      console.error(error)
    })
    .use(authModule)
    .get(
      "/user",
      () => {
        return { hello: "world" }
      },
      {
        auth: true,
      }
    )
    .listen(3000)

  console.log(
    `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
  )
  console.log(
    `📚 API Documentation: http://${app.server?.hostname}:${app.server?.port}/openapi`
  )
}

startServer()
