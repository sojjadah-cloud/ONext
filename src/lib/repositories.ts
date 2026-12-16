import { institutions } from "@/data/institutions";
import { stories } from "@/data/stories";
import { talents } from "@/data/talents";
import type { Institution, Story, Talent, TrackSlug } from "./types";

/**
 * Read side of the platform. Pages depend on this interface only, so moving to a database
 * means writing one new implementation and swapping the `content` export.
 */
export interface ContentRepository {
  listTalents(): Promise<Talent[]>;
  getTalent(slug: string): Promise<Talent | undefined>;
  listStories(track?: TrackSlug): Promise<Story[]>;
  getStory(track: string, slug: string): Promise<Story | undefined>;
  listInstitutions(): Promise<Institution[]>;
  getInstitution(id: string): Promise<Institution | undefined>;
}

const published = () => talents.filter((t) => t.status === "published");

export const content: ContentRepository = {
  listTalents: async () => published(),
  getTalent: async (slug) => published().find((t) => t.slug === slug),
  listStories: async (track) => stories.filter((s) => !track || s.track === track),
  getStory: async (track, slug) => stories.find((s) => s.track === track && s.slug === slug),
  listInstitutions: async () => institutions,
  getInstitution: async (id) => institutions.find((i) => i.id === id),
};
