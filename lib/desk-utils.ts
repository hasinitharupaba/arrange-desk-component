import type {
	DeskBreakpoint,
	DeskItemData,
	ResolvedDeskItem,
} from "@/lib/desk-types";

export function clamp01(n: number) {
	return Math.max(0, Math.min(1, n));
}

export function resolveLayout(
	item: DeskItemData,
	breakpoint: DeskBreakpoint,
): ResolvedDeskItem {
	const layout =
		breakpoint === "mobile"
			? item.mobile
			: breakpoint === "tablet"
				? item.tablet
				: item.desktop;

	return {
		...item,
		...layout,
	};
}

export function settleDeskItem(items: DeskItemData[], id: string) {
	return items.map((item) =>
		item.id === id ? { ...item, settled: true } : item,
	);
}

export function bringDeskItemToFront(items: DeskItemData[], id: string) {
	const maxZ = items.reduce((max, item) => Math.max(max, item.z), 0);

	return items.map((item) =>
		item.id === id ? { ...item, z: maxZ + 1 } : item,
	);
}

export function updateDeskItemPosition(
	items: DeskItemData[],
	id: string,
	breakpoint: DeskBreakpoint,
	xPct: number,
	yPct: number,
) {
	return items.map((item) => {
		if (item.id !== id) return item;

		if (breakpoint === "mobile") {
			return {
				...item,
				mobile: {
					...item.mobile,
					xPct: clamp01(xPct),
					yPct: clamp01(yPct),
				},
			};
		}

		if (breakpoint === "tablet") {
			return {
				...item,
				tablet: {
					...item.tablet,
					xPct: clamp01(xPct),
					yPct: clamp01(yPct),
				},
			};
		}

		return {
			...item,
			desktop: {
				...item.desktop,
				xPct: clamp01(xPct),
				yPct: clamp01(yPct),
			},
		};
	});
}

export function resolveDeskItemPixelPosition(
	item: ResolvedDeskItem,
	stageW: number,
	stageH: number,
) {
	return {
		xPx: stageW ? Math.round(item.xPct * stageW) : 0,
		yPx: stageH ? Math.round(item.yPct * stageH) : 0,
	};
}

export function resolveDeskItemWobble(item: ResolvedDeskItem) {
	return {
		wobbleX: ((item.id.charCodeAt(0) % 5) - 2) * 1.5,
		wobbleY:
			((item.id.charCodeAt(item.id.length - 1) % 5) - 2) * 1.5,
		wobbleRotate: ((item.id.length % 5) - 2) * 0.6,
		duration: 3.8 + (item.id.length % 4) * 0.6,
	};
}
