"use client";

import Image from "next/image";
import { CSSProperties, useState } from "react";
import type { Shot } from "@/lib/shots";
import { DeviceFrame } from "./Device";

export interface Focus {
    label: string;
    /** Centre of the region, as fractions of the screenshot. */
    x: number;
    y: number;
    zoom: number;
    /** Phones start smaller, so they need to go closer. */
    mobileZoom: number;
}

const WHOLE: Focus = { label: "Whole screen", x: 0.5, y: 0.5, zoom: 1, mobileZoom: 1 };

/** A dense desktop screenshot the visitor can move around in. */
export const ZoomStage = ({ shot, focuses, sizes }: { shot: Shot; focuses: Focus[]; sizes: string }) => {
    const views = [WHOLE, ...focuses];
    const [active, setActive] = useState(0);
    const view = views[active];
    const position = { "--fx": view.x, "--fy": view.y, "--zoom": view.zoom, "--zoom-sm": view.mobileZoom } as CSSProperties;

    return (
        <div>
            <DeviceFrame kind="browser">
                <div className="zoom-frame aspect-[4/3] bg-[#0f172a] md:aspect-[16/10]">
                    <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} quality={90} className="zoom-image [--s:var(--zoom-sm)] md:[--s:var(--zoom)]" style={position} />
                </div>
            </DeviceFrame>
            <div role="group" aria-label="Zoom to part of this screen" className="mt-7 flex flex-wrap gap-2.5">
                {views.map((item, i) => (
                    <button key={item.label} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={`min-h-11 rounded-lg px-4 pt-1 text-base font-bold transition-colors ${i === active ? "bg-route text-ink" : "shadow-[inset_0_0_0_2px_var(--rule)] hover:shadow-[inset_0_0_0_2px_var(--fg)]"}`}>
                        {item.label}
                    </button>
                ))}
            </div>
        </div>
    );
};
