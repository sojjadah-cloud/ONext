import type { Metadata } from "next";
import { TrackList } from "@/components/home/sections";
import { PageIntro, SectionHead } from "@/components/ui/misc";
import { StoryList } from "@/components/story-list";
import { content } from "@/lib/repositories";

export const metadata: Metadata = { title: "المسارات", description: "مسارات ONEXT الأربعة: المواهب والإنجازات والقصص الملهمة والحياة الجامعية." };

export default async function TracksPage() {
  const [stories, institutions] = await Promise.all([content.listStories(), content.listInstitutions()]);
  return (
    <>
      <PageIntro title="المسارات" lead="أربعة مسارات يُنشر فيها محتوى المنصة وتُقيّم ضمنها مشاركات اللجان الإعلامية." />
      <div className="shell"><TrackList heading="h2" /></div>
      <section className="shell section" aria-labelledby="latest-title">
        <SectionHead id="latest-title" title="من محتوى المسارات" />
        <StoryList stories={stories.filter((s, i) => stories.findIndex((x) => x.track === s.track) === i)} institutions={institutions} showTrack />
      </section>
    </>
  );
}
