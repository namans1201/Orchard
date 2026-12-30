import { StickyScrollSection, type ScrollItem } from "./StickyScrollSection";

const items: ScrollItem[] = [
  {
    id: "optimise-files",
    title: "Optimise files.",
    description: "Transcode video to Apple ProRes for better performance while editing, faster render times and enhanced colour quality for compositing.",
    media: "https://images.unsplash.com/photo-1543336472-fcf478c443db?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "share-quality",
    title: "Share in high quality.",
    description: "Export your completed project as a professional-quality file that can be used for the final stages of post-production or broadcast and distribution.",
    media: "https://images.unsplash.com/photo-1789922129813-e7af7a6b58ec?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: "batch-export",
    title: "Batch export.",
    description: "Export multiple projects, clips or clip ranges simultaneously for different destinations, such as mobile devices or social media.",
    media: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop"
  }
];

export function Workflows() {
  return (
    <StickyScrollSection 
      headerTitle="Workflows"
      headerSubtitle="Fast. Forward."
      headerDescription="Thanks to advanced workflows, your process goes faster with less effort. From high-performance editing to powerful export options, projects move smoothly all the way to delivery. No slowdowns. No bottlenecks. Just flow."
      items={items}
    />
  );
}
