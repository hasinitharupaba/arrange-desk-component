# Arrange My Desk

A reusable React/Next.js desk arranger component with draggable illustrated items, responsive desktop/tablet/mobile layouts, item detail panels, bring-to-front ordering, wobble animation, and drag sounds. 
For greater control over responsiveness, especially since the layout may need to adapt across different screen sizes, a container-based layout would be a better approach.

## Preview

<img src="https://desk.paba.dev/preview.png" alt="Arrange My Desk preview" width="900" />

## Install

```bash
npx shadcn@latest add hasinitharupaba/arrange-desk-component/desk-arranger
```

This copies the component, hooks, and desk data into your project.

## Usage

Import the component and default item data, then render it where you want the interactive desk scene to appear.

```tsx
import { DeskCanvas } from "@/components/arrange-desk/desk-canvas";
import { deskItems } from "@/lib/desk-items";

export default function Page() {
  return <DeskCanvas title="Arrange my desk" items={deskItems} />;
}
```

## Assets

The default component uses hosted assets from:

```txt
https://desk.paba.dev
```

Default files:

```txt
desk.png
shelf.png
plant.png
mushroom-light.png
laptop.png
duck.png
headphone.png
keyboard.png
matcha.png
penholder.png
grab.MP3
drop.MP3
```

You can pass your own scene assets with the `assets` prop:

```tsx
import { DeskCanvas } from "@/components/arrange-desk/desk-canvas";
import { deskItems } from "@/lib/desk-items";

export default function Page() {
  return (
    <DeskCanvas
      title="Arrange my desk"
      items={deskItems}
      assets={{
        desk: "https://desk.paba.dev/desk.png",
        shelf: "https://desk.paba.dev/shelf.png",
        grabSound: "https://desk.paba.dev/grab.MP3",
        dropSound: "https://desk.paba.dev/drop.MP3",
      }}
    />
  );
}
```

## Customize Items

Most personalization happens in these files:

- `lib/desk-items.ts`: Edit the draggable items.
- `lib/desk-constants.ts`: Edit the default desk, shelf, and sound assets.
- `components/arrange-desk/desk-canvas.tsx`: Edit the default title and prompt text, or pass them as props.

In `lib/desk-items.ts`, edit each item's `label`, `detail`, `src`, `z`, and responsive `desktop`, `tablet`, and `mobile` layout values.

Each item image can use any public URL or local public asset path.

```ts
{
  id: "plant",
  label: "Plant",
  src: "/desk/plant.png",
  z: 1,
  rotate: 0,
  detail: "A short description shown when the item is selected.",
  desktop: { w: 200, h: 240, xPct: 0.28, yPct: 0.39 },
  tablet: { w: 160, h: 190, xPct: 0.05, yPct: 0.45 },
  mobile: { w: 110, h: 130, xPct: 0.05, yPct: 0.58 },
}
```

Layout values:

- `w` and `h` are the rendered item size in pixels.
- `xPct` and `yPct` are the starting position as a percentage of the desk stage.
- `z` controls the initial stacking order. Dragging an item brings it to the front.
- `rotate` is optional and sets the resting image rotation.

To replace the scene background or sounds globally, edit `defaultDeskAssets` in `lib/desk-constants.ts`:

```ts
export const defaultDeskAssets = {
  desk: "/desk/desk.png",
  shelf: "/desk/shelf.png",
  grabSound: "/desk/grab.mp3",
  dropSound: "/desk/drop.mp3",
};
```

To customize copy per usage, pass props directly:

```tsx
<DeskCanvas
  title="Arrange my studio"
  prompt="Pick an object to learn more."
  items={deskItems}
/>
```
