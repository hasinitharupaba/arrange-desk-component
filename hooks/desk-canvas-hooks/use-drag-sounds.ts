"use client";

import type { ResolvedDeskCanvasAssets } from "@/lib/desk-types";
import { useEffect, useRef } from "react";

const SFX_VOLUME = 0.35;

async function primeAudio(audio: HTMLAudioElement | null) {
	if (!audio) return;

	const previousVolume = audio.volume;
	audio.volume = 0;
	audio.currentTime = 0;

	try {
		await audio.play();
		audio.pause();
		audio.currentTime = 0;
	} finally {
		audio.volume = previousVolume;
	}
}

export function useDragSounds(
	assets: Pick<ResolvedDeskCanvasAssets, "grabSound" | "dropSound">,
) {
	const grabRef = useRef<HTMLAudioElement | null>(null);
	const dropRef = useRef<HTMLAudioElement | null>(null);
	const unlockedRef = useRef(false);

	useEffect(() => {
		grabRef.current = new Audio(assets.grabSound);
		dropRef.current = new Audio(assets.dropSound);

		for (const audio of [grabRef.current, dropRef.current]) {
			if (!audio) continue;
			audio.preload = "auto";
			audio.volume = SFX_VOLUME;
		}

		return () => {
			grabRef.current = null;
			dropRef.current = null;
		};
	}, [assets.dropSound, assets.grabSound]);

	const play = (audio: HTMLAudioElement | null) => {
		if (!audio || !unlockedRef.current) return;
		audio.currentTime = 0;
		audio.play().catch(() => {});
	};

	return {
		unlock: () => {
			if (unlockedRef.current) return;
			unlockedRef.current = true;
			void Promise.allSettled([
				primeAudio(grabRef.current),
				primeAudio(dropRef.current),
			]);
		},
		playGrab: () => play(grabRef.current),
		playDrop: () => play(dropRef.current),
	};
}
