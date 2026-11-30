import { Head, Router, UiSchema } from "@effect/ui"
import { NavigationLinks } from "@effect/ui-kit"
import { Html, HtmlHead } from "@effect/ui/html"
import { Schema } from "effect"
import { Logo } from "./components/Logo.ts"
import { profile } from "./content.ts"
import { ProfilePage } from "./pages/Profile.ts"
import { ProjectsPage } from "./pages/Projects.ts"
import { WorkPage } from "./pages/Work.ts"
import { AppRoute } from "./routes.ts"

const nav = [
  { tag: "Profile", label: "Profile", href: AppRoute.Profile.href() },
  { tag: "Work", label: "Work", href: AppRoute.Work.href() },
  { tag: "Projects", label: "Projects", href: AppRoute.Projects.href() }
] as const

const pageHead = (route: AppRoute) =>
  AppRoute.match(route, {
    Profile: () => ({ title: profile.name, description: profile.headline }),
    Work: () => ({ title: "Work", description: profile.pages.work }),
    Projects: () => ({ title: "Projects", description: profile.pages.projects }),
    NotFound: () => ({ title: "Not found", description: profile.headline })
  })

export const AppMessage = UiSchema.TaggedEnum({
  ChangedRoute: { route: AppRoute }
})

export const App = Html.component({
  name: "App",
  props: Schema.Struct({ route: AppRoute }),
  model: Schema.Struct({ route: AppRoute }),
  message: AppMessage
}).make({
  init: ($) => ({ route: $.props.route }),
  update: (_$, message) =>
    AppMessage.match(message, {
      ChangedRoute: ({ route }) => ({ route })
    }),
  subscriptions: ({ model }) => [
    Router.subscription(AppRoute, model.route, (route) => AppMessage.ChangedRoute({ route }))
  ],
  head: ({ model }) => {
    const { title, description } = pageHead(model.route)
    return [
      Head.title(title === profile.name ? title : `${title} · ${profile.shortName}`),
      HtmlHead.meta({ name: "description", content: description }),
      HtmlHead.lang("en")
    ]
  },
  view: (h, { route }) =>
    h.div.class("shell").children(
      h.header.class("site-header").children(
        h.a.class("brand").attr("href", AppRoute.Profile.href()).attr("aria-label", profile.shortName).children(Logo(h)),
        NavigationLinks(h, {
          view: (navigationLinks) =>
            navigationLinks.root(h.nav.attr("aria-label", "Main")).children(
              navigationLinks.list(h.ul.class("nav")).children(
                nav.map((item) =>
                  navigationLinks.item(h.li.key(item.tag)).children(
                    navigationLinks.link({
                      element: h.a.attr("href", item.href),
                      active: route._tag === item.tag
                    }).children(item.label)
                  )
                )
              )
            )
        })
      ),
      h.main.class("main").key(AppRoute.printPath(route)).children(
        AppRoute.match(route, {
          Profile: () => ProfilePage(h),
          Work: () => WorkPage(h),
          Projects: () => ProjectsPage(h),
          NotFound: () =>
            h.section.class("hero").children(
              h.p.class("eyebrow").children("404"),
              h.h1("Nothing lives at this address."),
              h.p(h.a.attr("href", AppRoute.Profile.href()).children("Back to the profile"))
            )
        })
      ),
      h.footer.class("site-footer").children(
        h.a.attr("href", profile.links.github).children("GitHub"),
        profile.links.linkedin !== "" && h.a.attr("href", profile.links.linkedin).children("LinkedIn"),
        profile.links.email !== "" && h.a.attr("href", `mailto:${profile.links.email}`).children("Email")
      )
    )
})
