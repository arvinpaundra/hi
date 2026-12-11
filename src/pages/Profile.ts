import type { Html } from "@effect/ui/html"
import { Mention } from "../components/Mention.ts"
import { OnRepeat } from "../components/OnRepeat.ts"
import { profile } from "../content.ts"

const escape = (word: string) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
const mentionWords = Object.keys(profile.mentions)
// Capturing split keeps the matched words, so every odd index is a mention.
const mentionPattern = mentionWords.length === 0 ? undefined : new RegExp(`\\b(${mentionWords.map(escape).join("|")})\\b`)

const Paragraph = <M>(h: Html.H<M>, text: string, p: number) =>
  h.div.key(String(p)).class("para").children(
    ...(mentionPattern === undefined ? [text] : text.split(mentionPattern)).map((part, i) => {
      const mention = i % 2 === 1 ? profile.mentions[part] : undefined
      return mention === undefined ? part : Mention(h, { key: `${p}-${i}`, props: { label: part, ...mention } })
    })
  )

export const ProfilePage = <M>(h: Html.H<M>) =>
  h.div.children(
    h.section.class("hero").children(
      h.p.class("eyebrow").children(profile.headline),
      h.h1(profile.name)
    ),
    h.section.class("prose").children(
      ...profile.bio.map((paragraph, i) => Paragraph(h, paragraph, i)),
      h.div.class("domain-card").children(
        h.span.class("domain-dot"),
        h.span.class("domain-name").children(profile.domain.name),
        h.span.class("domain-note").children(profile.domain.note)
      )
    ),
    profile.spotify.length > 0 &&
      h.section.class("ledger").children(
        h.h2.class("label").children("On repeat"),
        OnRepeat(h, { props: { tracks: profile.spotify } })
      ),
    h.section.class("ledger").children(
      h.h2.class("label").children("Toolbox"),
      h.dl.class("rows").children(
        ...Object.entries(profile.skills).map(([group, items]) =>
          h.div.key(group).class("row").children(h.dt(group), h.dd(items.join(", ")))
        ),
        h.div.key("spoken").class("row").children(h.dt("spoken"), h.dd(profile.spokenLanguages.join(", ")))
      )
    )
  )
