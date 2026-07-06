import type { RefObject } from "react";

export type DeskBreakpoint = "mobile" | "tablet" | "desktop";

export type DeskItemLayout = {
	w: number;
	h: number;
	xPct: number;
	yPct: number;
};

export type DeskItemData = {
	id: string;
	label: string;
	src: string;
	z: number;
	rotate?: number;
	detail?: string;
	settled?: boolean;
	desktop: DeskItemLayout;
	tablet: DeskItemLayout;
	mobile: DeskItemLayout;
};

export type ResolvedDeskItem = DeskItemData & DeskItemLayout;

export type DeskCanvasAssets = {
	desk?: string;
	shelf?: string;
	grabSound?: string;
	dropSound?: string;
};

export type DeskCanvasProps = {
	title?: string;
	items?: DeskItemData[];
	assets?: DeskCanvasAssets;
	className?: string;
	prompt?: string;
};

export type ResolvedDeskCanvasAssets = Required<DeskCanvasAssets>;

export type DeskCanvasStageProps = Required<
	Pick<DeskCanvasProps, "title" | "items" | "className" | "prompt">
> & {
	assets: ResolvedDeskCanvasAssets;
};

export type DeskItemProps = {
	item: ResolvedDeskItem;
	stageW: number;
	stageH: number;
	stageRef: RefObject<HTMLDivElement | null>;
	bringToFront: (id: string) => void;
	updatePosPct: (id: string, xPct: number, yPct: number) => void;
	setActiveId: (id: string) => void;
	settleItem: (id: string) => void;
	onDragStartSound: () => void;
	onDragStopSound: () => void;
};

export type DeskInfoPanelProps = {
	activeItem: ResolvedDeskItem | null;
	hasSelectedItem: boolean;
	prompt: string;
	onClose: () => void;
};
