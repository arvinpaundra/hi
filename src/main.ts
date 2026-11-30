import { Router } from "@effect/ui"
import { BrowserRouter, HtmlHydrate } from "@effect/ui/html"
import { Effect, Layer } from "effect"
import { App } from "./App.ts"
import { AppRoute } from "./routes.ts"
import "./styles.css"

const state = JSON.parse(document.getElementById("state")!.textContent!)

const Main = HtmlHydrate.hydrate(App, Router.props(AppRoute), document.getElementById("root")!, state).pipe(
  Layer.provide(BrowserRouter.layer({ routes: AppRoute }))
)

Layer.launch(Main).pipe(Effect.runFork)
