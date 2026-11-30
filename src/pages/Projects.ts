import type { Html } from "@effect/ui/html"
import { InstallBlock } from "../components/InstallBlock.ts"
import { StackIcon } from "../components/StackIcon.ts"
import { type Preview, profile, type Project, projects } from "../content.ts"

const External = <M>(h: Html.H<M>, href: string, label: string) =>
  h.a.class("ext").attr("href", href).attr("target", "_blank").attr("rel", "noopener").children(`${label} ↗`)

// Every preview shares one frame (the 1200×630 link-card ratio), so the page reads as a series.
const Plate = <M>(h: Html.H<M>, preview: Preview, href: string | undefined) => {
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
    case "image":
      return h.figure.class("plate").children(
        h.img.attr("src", preview.src).attr("alt", preview.alt).attr("loading", "lazy").attr("width", "1200")
          .attr("height", "630")
      )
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
  h.article.key(project.name).class("specimen").children(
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
    project.preview !== undefined && Plate(h, project.preview, project.links.live ?? project.links.repo),
    h.ul.class("specimen-stack").attr("aria-label", "Built with").children(
      ...project.stack.map((item) => h.li.key(item).children(StackIcon(h, item), item))
    ),
    h.div.class("specimen-caption").children(
      h.p.class("body").children(project.description),
      h.ul.class("bullets").children(...project.highlights.map((item) => h.li.key(item).children(item))),
      project.install !== undefined &&
        InstallBlock(h, { props: { label: `Install ${project.name}`, code: project.install.join("\n") } })
    )
  )

export const ProjectsPage = <M>(h: Html.H<M>) =>
  h.div.children(
    h.section.class("hero").children(h.p.class("eyebrow").children("Projects"), h.h1(profile.pages.projects)),
    h.div.class("specimens").children(...projects.map((project, i) => Specimen(h, project, i)))
  )
