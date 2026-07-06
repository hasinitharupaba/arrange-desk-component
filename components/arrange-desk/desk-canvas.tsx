/* eslint-disable @next/next/no-img-element */
"use client";

import { useMemo, useRef } from "react";

import { DeskInfoPanel } from "@/components/arrange-desk/desk-info-panel";
import { DeskItem } from "@/components/arrange-desk/desk-item";
import { useBreakpoint } from "@/hooks/desk-canvas-hooks/use-breakpoint";
import { useDeskState } from "@/hooks/desk-canvas-hooks/use-desk-state";
import { useDragSounds } from "@/hooks/desk-canvas-hooks/use-drag-sounds";
import { useResizeSize } from "@/hooks/desk-canvas-hooks/use-resize-size";
import { defaultDeskAssets } from "@/lib/desk-constants";
import { deskItems } from "@/lib/desk-items";
import type { DeskCanvasProps, DeskCanvasStageProps } from "@/lib/desk-types";
import { resolveLayout } from "@/lib/desk-utils";
import { cn } from "@/lib/utils";

function DeskCanvasStage({
  title,
  items,
  assets,
  className,
  prompt,
}: DeskCanvasStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const stageSize = useResizeSize(stageRef);
  const breakpoint = useBreakpoint();
  const sounds = useDragSounds(assets);

  const {
    deskState,
    activeId,
    hasSelectedItem,
    settleItem,
    bringToFront,
    updatePosPct,
    selectItem,
    clearActive,
  } = useDeskState(items, breakpoint);

  const resolvedItems = deskState.map((item) =>
    resolveLayout(item, breakpoint),
  );
  const activeItem = activeId
    ? (resolvedItems.find((item) => item.id === activeId) ?? null)
    : null;

  return (
    <div
      className={cn(
        "border-b bg-white bg-[url('https://desk.paba.dev/dot-pattern.png')]",
        className,
      )}
      onPointerDown={sounds.unlock}
    >
      <div
        ref={stageRef}
        className="relative w-full overflow-hidden h-[580px] md:h-[700px]"
      >
        <div className="absolute left-1/2 top-8 z-[500] w-full max-w-[90%] -translate-x-1/2 px-4 md:top-12 lg:top-20">
          <h2 className="text-center text-3xl font-semibold uppercase text-black sm:text-3xl md:text-4xl lg:text-5xl">
            {title}
          </h2>
        </div>

        <DeskInfoPanel
          activeItem={activeItem}
          hasSelectedItem={hasSelectedItem}
          prompt={prompt}
          onClose={clearActive}
        />

        <img
          src={assets.desk}
          alt="Desk"
          className="pointer-events-none absolute bottom-0 left-1/2 w-full max-w-none -translate-x-1/2 md:w-[90%] lg:-bottom-20 lg:w-[50%]"
        />

        <div className="pointer-events-none absolute left-0 top-[50%] -translate-y-1/2 md:top-[40%] lg:top-1/2">
          <img
            src={assets.shelf}
            alt="Shelf"
            className="w-45 md:w-[250px] lg:w-[350px]"
          />
        </div>

        {resolvedItems.map((item) => (
          <DeskItem
            key={item.id}
            item={item}
            bringToFront={bringToFront}
            updatePosPct={updatePosPct}
            setActiveId={selectItem}
            stageW={stageSize.w}
            stageH={stageSize.h}
            stageRef={stageRef}
            onDragStartSound={sounds.playGrab}
            onDragStopSound={sounds.playDrop}
            settleItem={settleItem}
          />
        ))}
      </div>
    </div>
  );
}

export function DeskCanvas({
  // Edit these defaults, or pass props from your page, to personalize the scene.
  title = "Arrange my desk",
  items = deskItems,
  assets,
  className = "",
  prompt = "Click an object to learn more. Drag the items to arrange the desk.",
}: DeskCanvasProps) {
  const itemsKey = useMemo(() => JSON.stringify(items), [items]);

  return (
    <DeskCanvasStage
      key={itemsKey}
      title={title}
      items={items}
      assets={{
        ...defaultDeskAssets,
        ...assets,
      }}
      className={className}
      prompt={prompt}
    />
  );
}

export default DeskCanvas;
