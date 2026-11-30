import { layerHttp } from "@effect/ui/html/HtmlServerHttp"
import { document } from "virtual:@effect/ui/document"
import { App } from "./App.ts"
import { AppRoute } from "./routes.ts"

export default layerHttp(App, { routes: AppRoute, document })

// Each path is written to dist/ at build time. "/404" hits the catch-all and becomes 404.html.
export const prerender = [AppRoute.Profile.href(), AppRoute.Work.href(), AppRoute.Projects.href(), "/404"]
