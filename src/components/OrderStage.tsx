"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { sipstr, type Shot } from "@/lib/shots";
import { DeviceFrame } from "./Device";
import { Icon } from "./Icon";

const stops = [
    { label: "Browse", holder: "phone", screen: 0 },
    { label: "Cart", holder: "phone", screen: 1 },
    { label: "Age check", holder: "phone", screen: 2 },
    { label: "Queue", holder: "tablet", screen: 0 },
    { label: "Swap item", holder: "tablet", screen: 1 },
] as const;

const phoneScreens = [sipstr.home, sipstr.cart, sipstr.ageCheck];
const tabletScreens = [sipstr.queue, sipstr.substitute];
const PHONE_STOPS = phoneScreens.length;
const STOP_MS = 2600;

const Screens = ({ screens, current, sizes }: { screens: Shot[]; current: number; sizes: string }) => (
    <div className="stage-strip" style={{ transform: `translateX(${-100 * current}%)` }}>
        {screens.map((shot, i) => (
            <Image key={shot.src} src={shot.src} alt={shot.alt} aria-hidden={i !== current} width={shot.width} height={shot.height} sizes={sizes} quality={90} loading="eager" className="block h-auto w-full shrink-0" />
        ))}
    </div>
);

/** Follows one Sipstr order from the customer's phone to the store's tablet. Plays once, then waits for the visitor. */
export const OrderStage = () => {
    const [stop, setStop] = useState(0);
    const [playing, setPlaying] = useState(false);
    const touched = useRef(false);
    const scene = useRef<HTMLDivElement>(null);
    const { holder, screen } = stops[stop];
    const isLast = stop === stops.length - 1;

    useEffect(() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const start = setTimeout(() => {
            if (!touched.current) setPlaying(true);
        }, 600);
        return () => clearTimeout(start);
    }, []);

    // The devices lean towards the mouse, wherever it is in the hero.
    useEffect(() => {
        const node = scene.current;
        const hero = node?.closest("section");
        if (!node || !hero || !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
        const lean = (x: number, y: number) => {
            node.style.setProperty("--lean-x", x.toFixed(3));
            node.style.setProperty("--lean-y", y.toFixed(3));
        };
        const onMove = (e: PointerEvent) => {
            const box = hero.getBoundingClientRect();
            lean((e.clientX - box.left) / box.width - 0.5, (e.clientY - box.top) / box.height - 0.5);
        };
        const onLeave = () => lean(0, 0);
        hero.addEventListener("pointermove", onMove);
        hero.addEventListener("pointerleave", onLeave);
        return () => {
            hero.removeEventListener("pointermove", onMove);
            hero.removeEventListener("pointerleave", onLeave);
        };
    }, []);

    useEffect(() => {
        if (!playing) return;
        const next = setTimeout(() => {
            if (stop < stops.length - 1) setStop(stop + 1);
            if (stop >= stops.length - 2) setPlaying(false);
        }, STOP_MS);
        return () => clearTimeout(next);
    }, [playing, stop]);

    const goTo = (index: number) => {
        touched.current = true;
        setPlaying(false);
        setStop(index);
    };

    const togglePlay = () => {
        touched.current = true;
        if (!playing && isLast) setStop(0);
        setPlaying(!playing);
    };

    return (
        <>
            <div className="stage pointer-events-none -mt-2 md:mx-auto md:w-[88%] lg:absolute lg:right-0 lg:bottom-[9.25rem] lg:w-[57vw] lg:max-w-[74rem] 2xl:right-[2vw]">
                <div ref={scene} className="stage-scene" data-holder={holder}>
                    <div className="stage-tablet">
                        <DeviceFrame kind="tablet">
                            <Screens screens={tabletScreens} current={holder === "tablet" ? screen : 0} sizes="(min-width: 1024px) 53vw, (min-width: 768px) 76vw, 170vw" />
                        </DeviceFrame>
                    </div>
                    <div className="stage-phone">
                        <DeviceFrame kind="phone">
                            <Screens screens={phoneScreens} current={holder === "phone" ? screen : PHONE_STOPS - 1} sizes="(min-width: 1024px) 17vw, (min-width: 768px) 25vw, 49vw" />
                        </DeviceFrame>
                    </div>
                </div>
            </div>

            <div className="relative lg:mt-auto" role="group" aria-label="Follow an order through Sipstr">
                <div className="shell lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:items-start">
                    <div className="relative z-10 mb-4 flex flex-row-reverse items-center justify-end gap-3 lg:mb-0 lg:flex-col lg:items-start lg:gap-0">
                        <span className="pt-1 font-bold lg:h-[30px] lg:pt-0 lg:text-base lg:leading-8">Follow an order</span>
                        <button type="button" onClick={togglePlay} className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-teal" aria-label={playing ? "Pause the order" : "Play the order"}>
                            <Icon name={playing ? "pause" : "play"} />
                        </button>
                    </div>

                    <div className="relative">
                        <div className="grid h-8 grid-cols-5 text-sm leading-8 font-bold md:text-base md:leading-8" aria-hidden="true">
                            <span className="col-span-3 text-center lg:pl-[calc(10%-1.8rem)] lg:text-left">Customer app</span>
                            <span className="col-span-2 text-center lg:pl-[calc(20%-2.6rem)] lg:text-left">Store tablet</span>
                        </div>
                        {/* The line runs off both edges of the window */}
                        <div className="absolute top-[49px] -left-[100vw] h-2.5 w-[300vw] bg-route" aria-hidden="true" />
                        <div className="pointer-events-none absolute inset-x-0 top-8 z-10 transition-transform duration-700 ease-out-expo" style={{ transform: `translateX(${stop * 20}%)` }} aria-hidden="true">
                            <div className="flex w-1/5 justify-center">
                                <span className="flex size-11 items-center justify-center rounded-full border-4 border-white bg-ink text-white">
                                    <Icon name="bag" />
                                </span>
                            </div>
                        </div>
                        <ol className="relative grid grid-cols-5">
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
