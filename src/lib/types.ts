/** Domain types. They mirror docs/schema.sql so a real backend can be added without touching the UI. */

export type TrackSlug = "talents" | "achievements" | "stories" | "campus-life";
export type FieldSlug = "tech" | "engineering" | "science" | "arts" | "literature" | "leadership" | "media";
export type AchievementType = "project" | "invention" | "research" | "award" | "initiative" | "creative-work";
export type PublicationStatus = "draft" | "pending" | "published" | "rejected";

export interface Track {
  slug: TrackSlug;
  name: string;
  latin: string;
  summary: string;
  description: string;
  examples: string[];
}

export interface Field { slug: FieldSlug; name: string }

export interface Institution {
  id: string;
  name: string;
  governorate: string;
  website: string;
  /** Path of an official logo. Only set it when the institution has supplied one. */
  logo?: string;
  /** True only after the institution has confirmed it joined the initiative. */
  joined: boolean;
}

export interface Achievement { title: string; detail: string; year: number }
export interface Project { title: string; detail: string }
export interface Award { title: string; year: number }
export interface ExternalLink { label: string; url: string }

/** Public profile. Contact details deliberately do not exist on this type. */
export interface Talent {
  slug: string;
  name: string;
  gender: "male" | "female";
  photo?: string;
  institutionId: string;
  major: string;
  field: FieldSlug;
  specialty: string;
  track: TrackSlug;
  achievementType: AchievementType;
  summary: string;
  bio: string;
  highlight: string;
  skills: string[];
  achievements: Achievement[];
  projects: Project[];
  awards: Award[];
  links: ExternalLink[];
  status: PublicationStatus;
  isDemo: boolean;
}

export interface Story {
  slug: string;
  track: TrackSlug;
  title: string;
  excerpt: string;
  body: string[];
  institutionId: string;
  talentSlug?: string;
  isDemo: boolean;
}
