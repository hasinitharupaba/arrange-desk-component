/* eslint-disable @next/next/no-img-element */
"use client";

import type { DeskItemProps } from "@/lib/desk-types";
import {
  resolveDeskItemPixelPosition,
  resolveDeskItemWobble,
} from "@/lib/desk-utils";
import { motion, useMotionValue } from "framer-motion";
import { useEffect, useState } from "react";

export function DeskItem({
  item,
  stageW,
  stageH,
  stageRef,
  bringToFront,
  updatePosPct,
  setActiveId,
  settleItem,
  onDragStartSound,
  onDragStopSound,
}: DeskItemProps) {
  const [isDragging, setIsDragging] = useState(false);

  const { xPx, yPx } = resolveDeskItemPixelPosition(item, stageW, stageH);
  const x = useMotionValue(xPx);
  const y = useMotionValue(yPx);

  useEffect(() => {
    x.set(xPx);
    y.set(yPx);
  }, [x, xPx, y, yPx]);

  const { wobbleX, wobbleY, wobbleRotate, duration } =
    resolveDeskItemWobble(item);
  const shouldWobble = !isDragging && !item.settled;

  return (
    <motion.div
      drag
      dragConstraints={stageRef}
      dragElastic={0}
      dragMomentum={false}
      onDragStart={() => {
        setIsDragging(true);
        onDragStartSound();
      }}
      onDragEnd={() => {
        setIsDragging(false);
        onDragStopSound();

        if (!stageW || !stageH) return;
        updatePosPct(item.id, x.get() / stageW, y.get() / stageH);
      }}
      onPointerDown={() => {
        settleItem(item.id);
        bringToFront(item.id);
        setActiveId(item.id);
      }}
      style={{
        x,
        y,
        width: item.w,
        height: item.h,
        zIndex: item.z,
      }}
      className="absolute cursor-grab select-none touch-none active:cursor-grabbing"
    >
      <motion.div
        className="h-full w-full"
        animate={
          shouldWobble
            ? {
                x: [0, wobbleX, 0, -wobbleX, 0],
                y: [0, -wobbleY, 0, wobbleY, 0],
                rotate: [
                  item.rotate ?? 0,
                  (item.rotate ?? 0) + wobbleRotate,
                  item.rotate ?? 0,
                  (item.rotate ?? 0) - wobbleRotate,
                  item.rotate ?? 0,
                ],
              }
            : {
                x: 0,
                y: 0,
                rotate: item.rotate ?? 0,
              }
        }
        transition={
          shouldWobble
            ? {
                duration,
                repeat: Infinity,
                ease: "easeInOut",
              }
            : {
                duration: 0.15,
                ease: "easeOut",
              }
        }
      >
        <img
          src={item.src}
          alt={item.label}
          draggable={false}
          className="pointer-events-none h-full w-full object-contain"
        />
      </motion.div>
    </motion.div>
  );
}
