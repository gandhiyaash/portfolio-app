import Image from "next/image";
import { ReactNode } from "react";
import type { Shot } from "@/lib/shots";

type Kind = "phone" | "tablet" | "browser";

/* Radii are percentages so the frame keeps its shape at any size. */
const frames: Record<Kind, { body: string; screen: string }> = {
    phone: { body: "p-[3.4%] rounded-[13%/6%]", screen: "rounded-[10.5%/4.8%]" },
    tablet: { body: "p-[1.7%] rounded-[3.6%/6.8%]", screen: "rounded-[2.4%/4.8%]" },
    browser: { body: "p-[0.7%] rounded-[1.6%/2.5%]", screen: "rounded-[1.2%/1.9%]" },
};

/** A plain device body around real screenshots. */
export const DeviceFrame = ({ kind, className = "", children }: { kind: Kind; className?: string; children: ReactNode }) => (
    // The outer box sets the width, so the percentage padding below is relative to the device itself
    <div className={className}>
        <div className={`device ${frames[kind].body}`}>
            <div className={`screen ${frames[kind].screen}`}>{children}</div>
        </div>
    </div>
);

export interface DeviceProps {
    kind: Kind;
    shot: Shot;
    sizes: string;
    eager?: boolean;
    className?: string;
}

export const Device = ({ kind, shot, sizes, eager = false, className }: DeviceProps) => (
    <DeviceFrame kind={kind} className={className}>
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} quality={90} loading={eager ? "eager" : "lazy"} className="block h-auto w-full" />
    </DeviceFrame>
);

export interface CropProps {
    shot: Shot;
    /** Region of the screenshot to show, in its own pixels. */
    region: { x: number; y: number; width: number; height: number };
    sizes: string;
    className?: string;
}

/** An enlarged detail of a screenshot. Decorative: the full screenshot next to it carries the alt text. */
export const Crop = ({ shot, region, sizes, className = "" }: CropProps) => (
    <div className={`relative overflow-hidden bg-white ${className}`} style={{ aspectRatio: `${region.width} / ${region.height}` }}>
        <Image
            src={shot.src}
            alt=""
            width={shot.width}
            height={shot.height}
            sizes={sizes}
            quality={90}
            className="absolute h-auto max-w-none"
            style={{
                width: `${(shot.width / region.width) * 100}%`,
                left: `${(-region.x / region.width) * 100}%`,
                top: `${(-region.y / region.height) * 100}%`,
            }}
        />
    </div>
);
