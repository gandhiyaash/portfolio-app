"use client";

import Image from "next/image";
import { useRef } from "react";
import { kaps } from "@/lib/shots";
import { useLean, useStagePlayer } from "@/lib/useStage";
import { Crop, DeviceFrame } from "./Device";
import { Icon } from "./Icon";

/** `tracker` is where the approval steps sit in each screenshot. */
const stops = [
    { label: "Branch Head", shot: kaps.approval1, tracker: { x: 688, y: 278, width: 340, height: 84 } },
    { label: "City Admin", shot: kaps.approval2, tracker: { x: 280, y: 441, width: 340, height: 84 } },
    { label: "State Admin", shot: kaps.approval3, tracker: { x: 280, y: 441, width: 340, height: 84 } },
    { label: "Driver active", shot: kaps.approval4, tracker: { x: 280, y: 422, width: 340, height: 84 } },
];

/** The same for a screenshot and its enlarged detail, so the browser downloads each file once. */
const SIZES = "(min-width: 768px) 110vw, 300vw";

/** Follows one KAPS driver application through its three approvals. Swap for OrderStage to show Sipstr in the hero. */
export const KapsStage = () => {
    const scene = useRef<HTMLDivElement>(null);
    const controls = useRef<HTMLDivElement>(null);
    const { stop, playing, goTo, togglePlay } = useStagePlayer(stops.length, controls);
    useLean(scene);

    return (
        <>
            {/* On wide screens the width follows the height left under the headline, so the two never overlap */}
            <div className="stage pointer-events-none md:mx-auto md:w-[88%] lg:absolute lg:right-0 lg:bottom-[9.25rem] lg:w-[min(56vw,max(36rem,calc((100svh-24rem)*1.6)))] 2xl:right-[2vw]">
                <div ref={scene} className="stage-scene stage-scene-portal">
                    <div className="stage-portal">
                        <DeviceFrame kind="browser">
                            <div className="stage-strip" style={{ transform: `translateX(${-100 * stop}%)` }}>
                                {stops.map(({ label, shot }, i) => (
                                    <Image key={label} src={shot.src} alt={shot.alt} aria-hidden={i !== stop} width={shot.width} height={shot.height} sizes={SIZES} quality={90} loading="eager" fetchPriority={i === 0 ? "high" : "low"} className="block h-auto w-full shrink-0" />
                                ))}
                            </div>
                        </DeviceFrame>
                    </div>
                    {/* The approval steps, enlarged */}
                    <div className="stage-tracker" aria-hidden="true">
                        {stops.map(({ label, shot, tracker }, i) => (
                            <div key={label} className={`transition-opacity duration-500 ${i > 0 ? "absolute inset-0" : ""} ${i === stop ? "opacity-100" : "opacity-0"}`}>
                                <Crop shot={shot} region={tracker} sizes={SIZES} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div ref={controls} className="relative lg:mt-auto" role="group" aria-label="Follow a driver application through KAPS">
                <div className="shell lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:items-start">
                    <div className="relative z-10 mb-4 flex flex-row-reverse items-center justify-end gap-3 lg:mb-0 lg:flex-col lg:items-start lg:gap-0">
                        <span className="pt-1 font-bold lg:h-[30px] lg:pt-0 lg:text-base lg:leading-8">
                            <span className="lg:hidden">I wrote the approval engine behind this flow</span>
                            <span className="hidden lg:inline">Follow a driver</span>
                        </span>
                        <button type="button" onClick={togglePlay} className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-white hover:text-ink" aria-label={playing ? "Pause the approval demo" : "Play the approval demo"}>
                            <Icon name={playing ? "pause" : "play"} />
                        </button>
                    </div>

                    <div className="relative">
                        <p className="h-8 text-center text-sm leading-8 font-bold md:text-base md:leading-8 lg:text-left lg:pl-[calc(12.5%-3rem)]">
                            <span className="hidden lg:inline">I wrote the approval engine behind this flow. </span>KAPS portal, sample data
                        </p>
                        {/* The line runs off both edges of the window */}
                        <div className="absolute top-[49px] -left-[100vw] h-2.5 w-[300vw] bg-route" aria-hidden="true" />
                        <div className="pointer-events-none absolute inset-x-0 top-8 z-10 transition-transform duration-700 ease-out-expo" style={{ transform: `translateX(${stop * 25}%)` }} aria-hidden="true">
                            <div className="flex w-1/4 justify-center">
                                <span className="flex size-11 items-center justify-center rounded-full border-4 border-white bg-ink text-white">
                                    <Icon name={stop === stops.length - 1 ? "check" : "person"} />
                                </span>
                            </div>
                        </div>
                        <ol className="relative grid grid-cols-4">
                            {stops.map((item, i) => (
                                <li key={item.label}>
                                    <button type="button" onClick={() => goTo(i)} aria-current={stop === i ? "step" : undefined} className="group flex min-h-20 w-full -outline-offset-4 flex-col items-center gap-3 pt-2.5 pb-3">
                                        <span className="size-6 rounded-full border-[5px] border-ink bg-white transition-transform duration-300 group-hover:scale-125" />
                                        <span className={`text-sm leading-tight md:text-lg ${stop === i ? "font-bold underline decoration-[3px] underline-offset-4" : ""}`}>{item.label}</span>
                                    </button>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </>
    );
};
