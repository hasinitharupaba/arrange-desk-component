"use client";

import { useEffect, useState } from "react";

import type { DeskBreakpoint, DeskItemData } from "@/lib/desk-types";
import {
	bringDeskItemToFront,
	settleDeskItem,
	updateDeskItemPosition,
} from "@/lib/desk-utils";

const MOBILE_AUTO_DESELECT_MS = 4000;

export function useDeskState(
	items: DeskItemData[],
	breakpoint: DeskBreakpoint,
) {
	const [deskState, setDeskState] = useState<DeskItemData[]>(() =>
		items.map((item) => ({ ...item })),
	);
	const [activeId, setActiveId] = useState<string | null>(null);
	const [hasSelectedItem, setHasSelectedItem] = useState(false);

	useEffect(() => {
		if (!activeId) return;
		if (breakpoint !== "mobile") return;

		const timer = setTimeout(() => {
			setActiveId(null);
		}, MOBILE_AUTO_DESELECT_MS);

		return () => clearTimeout(timer);
	}, [activeId, breakpoint]);

	function settleItem(id: string) {
		setDeskState((prev) => settleDeskItem(prev, id));
	}

	function bringToFront(id: string) {
		setDeskState((prev) => bringDeskItemToFront(prev, id));
	}

	function updatePosPct(id: string, xPct: number, yPct: number) {
		setDeskState((prev) =>
			updateDeskItemPosition(prev, id, breakpoint, xPct, yPct),
		);
	}

	function selectItem(id: string) {
		setHasSelectedItem(true);
		setActiveId(id);
	}

	function clearActive() {
		setActiveId(null);
	}

	return {
		deskState,
		activeId,
		hasSelectedItem,
		settleItem,
		bringToFront,
		updatePosPct,
		selectItem,
		clearActive,
	};
}
