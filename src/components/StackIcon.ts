import type { Html } from "@effect/ui/html"
import {
  siAstro,
  siBun,
  siCloudflarepages,
  siCloudflareworkers,
  siEffect,
  siKubernetes,
  siPostgresql,
  siReact,
  siRust,
  siSqlite,
  siTauri,
  siTypescript
} from "simple-icons"

// Names as written in projects.json. A name missing here shows a plain dot, so new stack
// entries never break the page. Add an import and a row to give one its logo.
const icons: Readonly<Record<string, { readonly path: string }>> = {
  "TypeScript": siTypescript,
  "Effect": siEffect,
  "Bun": siBun,
  "React": siReact,
  "PostgreSQL": siPostgresql,
  "Kubernetes": siKubernetes,
  "Cloudflare Pages": siCloudflarepages,
  "Cloudflare Workers": siCloudflareworkers,
  "Astro": siAstro,
  "Rust": siRust,
  "Tauri": siTauri,
  "SQLite": siSqlite
}

export const StackIcon = <M>(h: Html.H<M>, name: string) => {
  const icon = icons[name]
  return icon === undefined
    ? h.span.class("stack-dot").attr("aria-hidden", "true")
    : h.svg.attr("viewBox", "0 0 24 24").attr("width", "14").attr("height", "14").attr("fill", "currentColor")
      .attr("aria-hidden", "true").class("stack-icon").children(
      h.path.attr("d", icon.path)
    )
}
