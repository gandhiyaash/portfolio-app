import { type RefObject, useEffect, useRef, useState } from "react";

const STOP_MS = 2600;

/** Steps through a hero stage once, starting when its controls are on screen, then waits for the visitor. */
export const useStagePlayer = (stopCount: number, controls: RefObject<HTMLElement | null>) => {
    const [stop, setStop] = useState(0);
    const [playing, setPlaying] = useState(false);
    const touched = useRef(false);

    useEffect(() => {
        const node = controls.current;
        if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let start: ReturnType<typeof setTimeout>;
        const observer = new IntersectionObserver(([entry]) => {
            clearTimeout(start);
            if (!entry.isIntersecting) return;
            start = setTimeout(() => {
                observer.disconnect();
                if (!touched.current) setPlaying(true);
            }, 600);
        }, { threshold: 0.6 });
        observer.observe(node);
        return () => {
            clearTimeout(start);
            observer.disconnect();
        };
    }, [controls]);

    useEffect(() => {
        if (!playing) return;
        const next = setTimeout(() => {
            if (stop < stopCount - 1) setStop(stop + 1);
            if (stop >= stopCount - 2) setPlaying(false);
        }, STOP_MS);
        return () => clearTimeout(next);
    }, [playing, stop, stopCount]);

    const goTo = (index: number) => {
        touched.current = true;
        setPlaying(false);
        setStop(index);
    };

    const togglePlay = () => {
        touched.current = true;
        if (!playing && stop === stopCount - 1) setStop(0);
        setPlaying(!playing);
    };

    return { stop, playing, goTo, togglePlay };
};

/** The devices lean towards the mouse, wherever it is in the hero. */
export const useLean = (scene: RefObject<HTMLDivElement | null>) => {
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
    }, [scene]);
};
