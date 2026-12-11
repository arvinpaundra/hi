import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { InstallBlock } from "./InstallBlock.ts"

const CaptionMessage = UiSchema.TaggedEnum({ ClickedToggle: {} })

// A project's write-up, folded: the description clamps to a few lines and the highlights and
// install command wait behind "Read more", so cards in the two-column grid stay close in height.
export const ProjectCaption = Html.component({
  name: "ProjectCaption",
  props: Schema.Struct({
    name: Schema.String,
    description: Schema.String,
    highlights: Schema.Array(Schema.String),
    install: Schema.optional(Schema.Array(Schema.String))
  }),
  model: Schema.Struct({ open: Schema.Boolean }),
  message: CaptionMessage
}).make({
  init: () => ({ open: false }),
  update: {
    ClickedToggle: ($) => $.evolve({ open: (open) => !open })
  },
  view: (h, { open }) => {
    const { name, description, highlights, install } = h.props
    // Everything stays in the page so the fold can animate its height; the folded part is inert.
    return h.div.class(`specimen-caption${open ? " is-open" : ""}`).children(
      h.div.class("fold").children(
        h.div.class("fold-inner").children(
          h.p.class("body").children(description),
          (open ? h.div : h.div.attr("inert", "")).class("fold-more").children(
            h.ul.class("bullets").children(...highlights.map((item) => h.li.key(item).children(item))),
            install !== undefined &&
              InstallBlock(h, { props: { label: `Install ${name}`, code: install.join("\n") } })
          )
        )
      ),
      h.button.class("more").attr("type", "button").attr("aria-expanded", open ? "true" : "false")
        .on("click", CaptionMessage.ClickedToggle()).children(open ? "Show less" : "Read more")
    )
  }
})
