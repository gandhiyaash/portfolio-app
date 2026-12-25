"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Shot } from "@/lib/shots";
import { Device } from "./Device";
import { Icon } from "./Icon";

interface ExpandableShotProps {
    kind: "tablet" | "browser";
    shot: Shot;
    sizes: string;
    note?: string;
}

/** A framed screenshot that opens at full size. */
export const ExpandableShot = ({ kind, shot, sizes, note }: ExpandableShotProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    return (
        <figure>
            <button type="button" onClick={() => dialogRef.current?.showModal()} aria-label={`View full size: ${shot.alt}`} className="group relative block w-full text-left">
                <Device kind={kind} shot={shot} sizes={sizes} />
                <span className="absolute right-[4%] -bottom-5 flex size-12 items-center justify-center rounded-full bg-fg text-ground transition-transform duration-300 ease-out-expo group-hover:scale-110" aria-hidden="true">
                    <Icon name="expand" />
                </span>
            </button>
            <figcaption className="mt-6 text-base font-bold md:text-lg">{shot.caption}</figcaption>

            <dialog ref={dialogRef} aria-label={shot.caption} onClick={e => e.target === e.currentTarget && e.currentTarget.close()} className="ground-ink m-auto max-h-[94dvh] w-[min(96vw,1440px)] max-w-none overflow-hidden rounded-2xl backdrop:bg-ink/80">
                <div className="flex max-h-[94dvh] flex-col">
                    <div className="flex items-center justify-between gap-4 py-2 pr-2 pl-5">
                        <p className="pt-1 text-base leading-snug font-bold">{shot.caption}</p>
                        <button type="button" onClick={() => dialogRef.current?.close()} className="flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-white/15" aria-label="Close">
                            <Icon name="close" />
                        </button>
                    </div>
                    {/* Small windows scroll around the image instead of shrinking it */}
                    <div tabIndex={0} role="region" aria-label="Full-size screenshot" className="overflow-auto overscroll-contain -outline-offset-4">
                        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="1400px" quality={90} className="h-auto w-full min-w-[56rem]" />
                    </div>
                    {note && <p className="px-5 pt-3 pb-3 text-sm text-muted">{note}</p>}
                </div>
            </dialog>
        </figure>
    );
};
