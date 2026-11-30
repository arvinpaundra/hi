import type { Html } from "@effect/ui/html"

// The "hi" bubble. public/favicon.svg is the same mark, filled and drawn heavier for 16px.
// Size and colors sit on the SVG itself, so it looks right even before the CSS arrives.
export const Logo = <M>(h: Html.H<M>) =>
  h.svg.class("logo").attr("viewBox", "0 0 24 24").attr("width", "26").attr("height", "26").attr("fill", "none")
    .attr("stroke", "currentColor").attr("stroke-width", "1.8").attr("stroke-linecap", "round")
    .attr("stroke-linejoin", "round").attr("aria-hidden", "true").children(
      h.path.attr("d", "M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"),
      h.path.attr("d", "M8.5 7v7M8.5 11.6c.5-1.2 3.5-1.6 3.5.6V14M15.5 10.5V14"),
      h.circle.class("logo-dot").attr("cx", "15.5").attr("cy", "7.6").attr("r", "1.15").attr("fill", "#e8b86a")
        .attr("stroke", "none")
    )
