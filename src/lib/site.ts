import "server-only";
import { defaults, seedReels, type GraphikardiaContent } from "@/data/content";
import { ensureContent, getContent, listVideos, seedVideos } from "./store";

export function loadSite(): { content: GraphikardiaContent; reels: { id: number; src: string; poster: string; title: string; tag: string }[] } {
  seedVideos(
    "graphikardia",
    seedReels.map((r) => ({ title: r.topic, tag: r.tag, src: `/reels/${r.src}.mp4`, poster: `/reels/${r.src}.jpg` }))
  );
  ensureContent("graphikardia", defaults);
  const content = getContent("graphikardia", defaults);
  const reels = listVideos("graphikardia").map(({ id, src, poster, title, tag }) => ({ id, src, poster, title, tag }));
  return { content, reels };
}
