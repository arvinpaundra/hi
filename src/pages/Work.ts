import type { Html } from "@effect/ui/html"
import { formatMonth, profile, work } from "../content.ts"

export const WorkPage = <M>(h: Html.H<M>) =>
  h.div.children(
    h.section.class("hero").children(h.p.class("eyebrow").children("Work"), h.h1(profile.pages.work)),
    h.ol.class("rows").children(
      ...work.map((job) =>
        h.li.key(`${job.company}-${job.start}`).class("row").children(
          h.p.class("when").children(`${formatMonth(job.start)} – ${job.end === null ? "Now" : formatMonth(job.end)}`),
          h.div.children(
            h.h2.class("title").children(job.company, h.span.class("role").children(job.role)),
            h.p.class("body").children(job.summary)
          )
        )
      )
    )
  )
