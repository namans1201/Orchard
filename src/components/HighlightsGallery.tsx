import { BentoTabs, type TabItem } from "./BentoTabs";

const tabs: TabItem[] = [
  {
    id: "video-creation",
    label: "Video Creation",
    description: "A complete video playground for editing, audio, motion graphics and colour grading.",
    media: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "video-editing",
    label: "Video Editing",
    description: "Move and trim clips with fluid, intuitive tools.",
    media: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "ai-features",
    label: "AI Features",
    description: "Harness Neural Engine capabilities for fast tracking and captioning.",
    media: "https://images.unsplash.com/photo-1601506521793-dc748fc80b67?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "audio-editing",
    label: "Audio Editing",
    description: "Professional multi-channel audio mixing right in the timeline.",
    media: "https://images.unsplash.com/photo-1762952805560-130ccc74c3fa?q=80&w=2670&auto=format&fit=crop"
  }
];

export function HighlightsGallery() {
  return (
    <div className="pt-24 border-t border-[#424245]">
      <BentoTabs 
        title="Get to know Final Cut Pro."
        tabs={tabs}
      />
    </div>
  );
}
