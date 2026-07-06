"use client";

import type { DeskBreakpoint } from "@/lib/desk-types";
import { useSyncExternalStore } from "react";

let tabletQuery: MediaQueryList | undefined;
let desktopQuery: MediaQueryList | undefined;

function getQueries() {
	tabletQuery ??= window.matchMedia("(min-width: 768px)");
	desktopQuery ??= window.matchMedia("(min-width: 1024px)");

	return [tabletQuery, desktopQuery] as const;
}

function getSnapshot(): DeskBreakpoint {
	const [tablet, desktop] = getQueries();

	if (desktop.matches) return "desktop";
	if (tablet.matches) return "tablet";
	return "mobile";
}

function subscribe(onChange: () => void) {
	const queries = getQueries();

	for (const query of queries) {
		query.addEventListener("change", onChange);
	}

	return () => {
		for (const query of queries) {
			query.removeEventListener("change", onChange);
		}
	};
}

export function useBreakpoint(): DeskBreakpoint {
	return useSyncExternalStore(subscribe, getSnapshot, () => "mobile");
}
