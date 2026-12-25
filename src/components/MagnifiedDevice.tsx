"use client";

import Image from "next/image";
import { PointerEvent, useState } from "react";
import { Crop, type CropProps, DeviceFrame, type DeviceProps } from "./Device";

interface MagnifiedDeviceProps extends DeviceProps, Pick<CropProps, "region"> {
    /** Position and width of the enlarged detail, relative to the device. */
    detailClassName: string;
    detailSizes: string;
}

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);

/** A device with one region outlined and enlarged beside it. With a mouse, the outline follows the pointer. */
export const MagnifiedDevice = ({ kind, shot, sizes, region, detailClassName, detailSizes }: MagnifiedDeviceProps) => {
    const [corner, setCorner] = useState<{ x: number; y: number } | null>(null);
    const { x, y } = corner ?? region;
    const { width, height } = region;

    const follow = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        setCorner({
            x: clamp(((e.clientX - box.left) / box.width) * shot.width - width / 2, shot.width - width),
            y: clamp(((e.clientY - box.top) / box.height) * shot.height - height / 2, shot.height - height),
        });
    };

    return (
        <div className="relative">
            <DeviceFrame kind={kind}>
                <div className="magnify" onPointerMove={follow} onPointerLeave={() => setCorner(null)}>
                    <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} quality={90} className="block h-auto w-full" />
                    <span
                        className="pointer-events-none absolute rounded-md outline-4 outline-route md:rounded-lg"
                        style={{
                            left: `${(x / shot.width) * 100}%`,
                            top: `${(y / shot.height) * 100}%`,
                            width: `${(width / shot.width) * 100}%`,
                            height: `${(height / shot.height) * 100}%`,
                        }}
                        aria-hidden="true"
                    />
                </div>
            </DeviceFrame>
            <div className={`pointer-events-none absolute overflow-hidden rounded-xl border-[6px] border-route shadow-[0_30px_50px_-12px_rgb(13_27_25/0.5)] md:rounded-2xl md:border-8 ${detailClassName}`} aria-hidden="true">
                <Crop shot={shot} region={{ x, y, width, height }} sizes={detailSizes} />
            </div>
        </div>
    );
};
