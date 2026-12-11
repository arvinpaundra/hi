import profileJson from "./data/profile.json"
import projectsJson from "./data/projects.json"
import workJson from "./data/work.json"

// ponytail: plain types, so a wrong field in the JSON fails `tsc` instead of rendering blank.
export interface Track {
  readonly id: string
  readonly title: string
  readonly artist: string
  readonly album: string
  readonly year: number
  readonly cover: string
}

export interface Profile {
  readonly name: string
  readonly shortName: string
  readonly headline: string
  readonly location: string
  readonly bio: ReadonlyArray<string>
  // A small card under the bio: the domain this site runs on, and a note about it.
  readonly domain: { readonly name: string; readonly note: string }
  // Words in the bio shown as a chip with a tooltip and a link. The logo comes from StackIcon.
  readonly mentions: Readonly<Record<string, { readonly href: string; readonly tip: string }>>
  readonly spotify: ReadonlyArray<Track>
  readonly skills: Readonly<Record<string, ReadonlyArray<string>>>
  readonly spokenLanguages: ReadonlyArray<string>
  readonly links: { readonly github: string; readonly linkedin: string; readonly email: string }
  readonly pages: { readonly work: string; readonly projects: string }
}

export interface Job {
  readonly company: string
  readonly role: string
  readonly start: string
  readonly end: string | null
  readonly summary: string
}

export type Preview =
  | { readonly kind: "card"; readonly image: string }
  | { readonly kind: "image"; readonly src: string; readonly alt: string }
  | { readonly kind: "lyrics"; readonly lines: ReadonlyArray<string>; readonly active: number }
  | { readonly kind: "terminal"; readonly lines: ReadonlyArray<string> }

export interface Project {
  readonly name: string
  readonly tagline: string
  readonly preview?: Preview
  readonly description: string
  // Shell commands, one per line, shown as a code block at the bottom of the project.
  readonly install?: ReadonlyArray<string>
  readonly highlights: ReadonlyArray<string>
  readonly stack: ReadonlyArray<string>
  readonly links: { readonly live?: string; readonly repo?: string }
}

export const profile: Profile = profileJson
export const work: ReadonlyArray<Job> = workJson
export const projects: ReadonlyArray<Project> = projectsJson as ReadonlyArray<Project> // ponytail: JSON widens "kind" to string, so the union needs a cast

const monthYear = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" })

// "2025-02" -> "Feb 2025"
export const formatMonth = (yyyyMm: string) => monthYear.format(new Date(`${yyyyMm}-01T00:00:00Z`))
