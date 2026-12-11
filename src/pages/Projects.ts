import type { Html } from "@effect/ui/html"
import { ProjectCaption } from "../components/ProjectCaption.ts"
import { StackIcon } from "../components/StackIcon.ts"
import { type Preview, profile, type Project, projects } from "../content.ts"

const External = <M>(h: Html.H<M>, href: string, label: string) =>
  h.a.class("ext").attr("href", href).attr("target", "_blank").attr("rel", "noopener").children(`${label} ↗`)

// Every preview shares one frame (the 1200×630 link-card ratio), so the page reads as a series.
const Plate = <M>(h: Html.H<M>, name: string, preview: Preview, href: string | undefined) => {
  switch (preview.kind) {
    case "card": {
      const domain = href === undefined ? "" : new URL(href).host
      const img = h.img.attr("src", preview.image).attr("alt", "").attr("loading", "lazy").attr("width", "1200")
        .attr("height", "630")
      return href === undefined
        ? h.div.class("plate").children(img)
        : h.a.class("plate is-link").attr("href", href).attr("target", "_blank").attr("rel", "noopener").attr(
          "aria-label",
          `Open ${domain}`
        ).children(img, h.span.class("plate-domain").children(domain))
    }
    // A screenshot opens large in a popover: the browser closes it on Escape or a click outside.
    case "image": {
      const id = `shot-${name}`
      const img = h.img.attr("src", preview.src).attr("alt", preview.alt).attr("width", "1200").attr("height", "630")
      return h.figure.class("plate").children(
        h.button.class("plate-zoom").attr("type", "button").attr("popovertarget", id).attr(
          "aria-label",
          `Enlarge screenshot of ${name}`
        ).children(img.attr("loading", "lazy")),
        h.div.attr("id", id).attr("popover", "auto").class("lightbox").children(img.attr("loading", "lazy"))
      )
    }
    case "lyrics":
      return h.div.class("plate is-drawn lyrics").attr("aria-hidden", "true").children(
        h.div.class("lyrics-lines").children(
          ...preview.lines.map((line, i) =>
            h.p.key(String(i)).class(i === preview.active ? "is-on" : i < preview.active ? "is-past" : "").children(
              line
            )
          )
        )
      )
    case "terminal":
      return h.div.class("plate is-drawn terminal").attr("aria-hidden", "true").children(
        h.div.class("terminal-lines").children(
          ...preview.lines.map((line, i) =>
            line.startsWith("$ ")
              ? h.p.key(String(i)).class("cmd").children(h.span.class("prompt").children("$"), ` ${line.slice(2)}`)
              : h.p.key(String(i)).children(line)
          )
        )
      )
  }
}

const Specimen = <M>(h: Html.H<M>, project: Project, i: number) =>
  h.article.key(project.name).class(i === 0 ? "specimen is-first" : "specimen").style({ order: String(i) }).children(
    h.header.class("specimen-head").children(
      h.span.class("specimen-no").children(String(i + 1).padStart(2, "0")),
      h.div.children(
        h.h2.class("specimen-name").children(project.name),
        h.p.class("specimen-tagline").children(project.tagline)
      ),
      h.p.class("specimen-links").children(
        project.links.live !== undefined && External(h, project.links.live, "Visit"),
        project.links.repo !== undefined && External(h, project.links.repo, "Source")
      )
    ),
    project.preview !== undefined && Plate(h, project.name, project.preview, project.links.live ?? project.links.repo),
    h.ul.class("specimen-stack").attr("aria-label", "Built with").children(
      ...project.stack.map((item) => h.li.key(item).children(StackIcon(h, item), item))
    ),
    ProjectCaption(h, {
      key: project.name,
      props: {
        name: project.name,
        description: project.description,
        highlights: project.highlights,
        ...(project.install !== undefined && { install: project.install })
      }
    })
  )

export const ProjectsPage = <M>(h: Html.H<M>) =>
  h.div.children(
    h.section.class("hero").children(h.p.class("eyebrow").children("Projects"), h.h1(profile.pages.projects)),
    // Two independent stacks, so opening a card only pushes down the cards under it. On narrow
    // screens the stacks dissolve (display: contents) and `order` restores 1, 2, 3, 4.
    h.div.class("specimens").children(
      ...[0, 1].map((col) =>
        h.div.key(String(col)).class("specimen-col").children(
          ...projects.flatMap((project, i) => i % 2 === col ? [Specimen(h, project, i)] : [])
        )
      )
    )
  )
