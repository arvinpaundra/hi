import { Route } from "@effect/ui"

export const AppRoute = Route.union({
  Profile: Route.make("/"),
  Work: Route.make("/work"),
  Projects: Route.make("/projects"),
  NotFound: Route.make("/*")
})
export type AppRoute = typeof AppRoute.Type
