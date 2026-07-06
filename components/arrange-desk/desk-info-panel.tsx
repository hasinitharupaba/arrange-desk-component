"use client";

import { motion } from "framer-motion";

import { useBreakpoint } from "@/hooks/desk-canvas-hooks/use-breakpoint";
import type { DeskInfoPanelProps } from "@/lib/desk-types";
import { cn } from "@/lib/utils";

export function DeskInfoPanel({
  activeItem,
  hasSelectedItem,
  prompt,
  onClose,
}: DeskInfoPanelProps) {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === "mobile";

  return (
    <div
      className={cn(
        "absolute z-[500] w-[92%] max-w-[340px] md:left-auto md:right-4 md:top-[25%] md:w-[320px] md:translate-x-0 md:-translate-y-1/2 lg:top-1/2",
        isMobile && activeItem?.detail && "right-4 top-4",
        isMobile &&
          !activeItem?.detail &&
          "bottom-4 left-1/2 -translate-x-1/2",
        !isMobile && "left-1/2 top-[20%] -translate-x-1/2",
      )}
    >
      <motion.div
        key={
          activeItem?.id ??
          (hasSelectedItem ? "desk-panel-empty" : "desk-prompt")
        }
        initial={isMobile ? { opacity: 0, x: "100%" } : false}
        animate={isMobile ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
        {activeItem?.detail ? (
          <div
            aria-label="Close desk item details"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-amber-200/95 p-4 text-gray-900 shadow-lg"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">{activeItem.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-900/80">
                  {activeItem.detail}
                </p>
              </div>
              <button
                onClick={(event) => {
                  event.stopPropagation();
                  onClose();
                }}
                className="text-gray-900/70 hover:text-gray-900"
                aria-label="Close"
                type="button"
              >
                x
              </button>
            </div>
          </div>
        ) : !hasSelectedItem ? (
          <div className="max-w-85 rounded-md bg-amber-100/80 p-2 text-sm text-black md:rounded-xl md:p-3">
            {prompt}
          </div>
        ) : null}
      </motion.div>
    </div>
  );
}
