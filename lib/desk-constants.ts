import type { ResolvedDeskCanvasAssets } from "@/lib/desk-types";

// Replace these defaults when you want a different desk, shelf, or drag sounds.
// Individual projects can also override them with the DeskCanvas `assets` prop.
export const defaultDeskAssets: ResolvedDeskCanvasAssets = {
  desk: "https://desk.paba.dev/desk.png",
  shelf: "https://desk.paba.dev/shelf.png",
  grabSound: "https://desk.paba.dev/grab.MP3",
  dropSound: "https://desk.paba.dev/drop.MP3",
};
