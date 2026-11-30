import { Command, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"

const InstallMessage = UiSchema.TaggedEnum({
  ClickedCopy: {},
  SucceededCopy: {},
  FailedCopy: {},
  ElapsedFeedback: { attempt: Schema.Number }
})

const CopyText = Command.make("CopyText", { args: { text: Schema.String } }, ({ text }) =>
  Effect.tryPromise(() => navigator.clipboard.writeText(text)).pipe(
    Effect.match({
      onSuccess: () => InstallMessage.SucceededCopy(),
      onFailure: () => InstallMessage.FailedCopy()
    })
  ))

const WaitFeedback = Command.make("WaitFeedback", { args: { attempt: Schema.Number } }, ({ attempt }) =>
  Effect.sleep("2 seconds").pipe(Effect.as(InstallMessage.ElapsedFeedback({ attempt }))))

const icons = {
  idle: "M9 9h11v11H9zM5 15H4V4h11v1",
  copied: "M4 12.5l5 5L20 6.5",
  failed: "M6 6l12 12M18 6L6 18"
}

const announcements = { idle: "", copied: "Copied", failed: "Copy failed, select the command instead" }

// Shell commands in a markdown-style code block with a copy button.
export const InstallBlock = Html.component({
  name: "InstallBlock",
  props: Schema.Struct({ label: Schema.String, code: Schema.String }),
  // `attempt` ties each reset to its own click, so an earlier timer can't cut a later one short.
  model: Schema.Struct({ status: Schema.Literals(["idle", "copied", "failed"]), attempt: Schema.Number }),
  message: InstallMessage
}).make({
  init: () => ({ status: "idle", attempt: 0 }),
  update: {
    ClickedCopy: ($) => $.evolve({ attempt: (n) => n + 1 }).run(CopyText.make({ text: $.props.code })),
    SucceededCopy: ($) => $.evolve({ status: "copied" }).run(WaitFeedback.make({ attempt: $.model.attempt })),
    FailedCopy: ($) => $.evolve({ status: "failed" }).run(WaitFeedback.make({ attempt: $.model.attempt })),
    ElapsedFeedback: ($, { attempt }) => attempt === $.model.attempt ? $.evolve({ status: "idle" }) : $.model
  },
  view: (h, { status }) =>
    h.div.class("install").children(
      // Focusable, so a keyboard can scroll a long command sideways.
      h.pre.attr("tabindex", "0").attr("aria-label", h.props.label).children(h.code(h.props.code)),
      h.button.class(`install-copy is-${status}`).attr("type", "button").attr("aria-label", "Copy command")
        .attr("title", "Copy").on("click", InstallMessage.ClickedCopy()).children(
          h.svg.attr("viewBox", "0 0 24 24").attr("width", "15").attr("height", "15").attr("fill", "none")
            .attr("stroke", "currentColor").attr("aria-hidden", "true").children(h.path.attr("d", icons[status]))
        ),
      h.span.class("sr-only").attr("role", "status").children(announcements[status])
    )
})
