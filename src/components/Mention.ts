import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tooltip } from "@effect/ui-kit"
import { Schema } from "effect"
import { StackIcon } from "./StackIcon.ts"

const MentionMessage = UiSchema.TaggedEnum({
  RequestedOpenTooltip: {},
  RequestedCloseTooltip: {}
})

// An inline chip for a word in running text: logo + word, a short tooltip, a link out.
// The kit's tooltip parts are <div>s, so the bio paragraphs around it are <div class="para">:
// a <div> inside a <p> would end the paragraph and break hydration.
export const Mention = Html.component({
  name: "Mention",
  props: Schema.Struct({ label: Schema.String, href: Schema.String, tip: Schema.String }),
  model: Schema.Struct({ open: Schema.Boolean }),
  message: MentionMessage
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenTooltip: ($) => $.evolve({ open: true }),
    RequestedCloseTooltip: ($) => $.evolve({ open: false })
  },
  view: (h, { open }) =>
    Tooltip(h, {
      props: { open, side: "top", sideOffset: 8, describesTrigger: true },
      onEmit: {
        RequestedOpen: () => MentionMessage.RequestedOpenTooltip(),
        RequestedClose: () => MentionMessage.RequestedCloseTooltip()
      },
      view: (tooltip) =>
        h.span.class("mention-wrap").children(
          tooltip.trigger(
            h.a.class("mention").attr("href", h.props.href).attr("target", "_blank").attr("rel", "noopener")
          ).children(StackIcon(h, h.props.label), h.span(h.props.label)),
          tooltip.positioner(h.div.class("tip-positioner")).children(
            tooltip.popup(h.div.class("tip")).children(h.props.tip)
          )
        )
    })
})
