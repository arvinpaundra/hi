import { UiSchema } from "@effect/ui"
import { Html, HtmlCommand } from "@effect/ui/html"
import { Option, Schema } from "effect"

const Track = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  artist: Schema.String,
  album: Schema.String,
  year: Schema.Number,
  cover: Schema.String
})

const OnRepeatMessage = UiSchema.TaggedEnum({
  ScrolledTracks: { left: Schema.Number },
  MeasuredTracks: { left: Schema.Number, width: Schema.Number },
  ClickedDot: { index: Schema.Number },
  CompletedScrollToTrack: {}
})

const TrackList = Html.ref("TrackList", "ul")
const trackRef = (index: number) => Html.ref(`Track-${index}`, "li")

// Our own cards instead of Spotify's iframe: they match the page, and the full song plays
// in Spotify, where the visitor is actually logged in. The swipe is the browser's own
// scroll snapping, so it works before hydration. The model only follows it, for the dots.
export const OnRepeat = Html.component({
  name: "OnRepeat",
  props: Schema.Struct({ tracks: Schema.Array(Track) }),
  model: Schema.Struct({ index: Schema.Number }),
  message: OnRepeatMessage
}).make({
  init: () => ({ index: 0 }),
  update: {
    ScrolledTracks: ($, { left }) =>
      $.run(HtmlCommand.measure(TrackList, (rect) =>
        OnRepeatMessage.MeasuredTracks({ left, width: Option.match(rect, { onNone: () => 0, onSome: (r) => r.width }) }))),
    // Each card is exactly as wide as the list, so the nearest multiple is the card on show.
    MeasuredTracks: ($, { left, width }) =>
      width === 0
        ? $.model
        : $.evolve({ index: Math.max(0, Math.min($.props.tracks.length - 1, Math.round(left / width))) }),
    ClickedDot: ($, { index }) =>
      $.run(HtmlCommand.scrollIntoView(trackRef(index), () => OnRepeatMessage.CompletedScrollToTrack(), {
        block: "nearest",
        inline: "start"
      })),
    CompletedScrollToTrack: ($) => $.model
  },
  view: (h, { index }) =>
    h.div.class("tracks").children(
      h.ul.class("track-list").ref(TrackList).on("scroll", ({ left }) => OnRepeatMessage.ScrolledTracks({ left }))
        .children(
          ...h.props.tracks.map((track, i) =>
            h.li.key(track.id).ref(trackRef(i)).children(
              h.a
                .class("track")
                .attr("href", `https://open.spotify.com/track/${track.id}`)
                .attr("target", "_blank")
                .attr("rel", "noopener")
                .attr("aria-label", `Listen to ${track.title} by ${track.artist} on Spotify`)
                .children(
                  h.img.class("track-cover").attr("src", track.cover).attr("alt", "").attr("width", "64")
                    .attr("height", "64"),
                  h.span.class("track-text").children(
                    h.span.class("track-title").children(track.title),
                    h.span.class("track-artist").children(track.artist),
                    h.span.class("track-meta").children(`${track.album} · ${track.year}`)
                  ),
                  h.span.class("track-go").attr("aria-hidden", "true").children("Spotify ↗")
                )
            )
          )
        ),
      h.props.tracks.length > 1 &&
        h.div.class("track-dots").children(
          ...h.props.tracks.map((track, i) =>
            h.button.key(track.id).class(i === index ? "is-on" : "").attr("type", "button")
              .attr("aria-label", `Show ${track.title}`)
              .attr("aria-current", i === index ? "true" : "false")
              .on("click", OnRepeatMessage.ClickedDot({ index: i }))
          )
        )
    )
})
