const paths = {
    arrowRight: "M4 12h15M13 6l6 6-6 6",
    arrowLeft: "M20 12H5M11 6l-6 6 6 6",
    arrowDown: "M12 4v15M6 13l6 6 6-6",
    external: "M7 17 17 7M9 7h8v8",
    calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
    expand: "M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7",
    close: "M6 6l12 12M18 6 6 18",
    check: "M5 12.5l4.5 4.5L19 7.5",
    alert: "M12 7v6M12 16.5v.5M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18",
    bag: "M5 8h14l-1 12H6zM9 10V7a3 3 0 0 1 6 0v3",
    person: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M5 20a7 7 0 0 1 14 0",
    pause: "M9 5v14M15 5v14",
    play: "M8 5l11 7-11 7z",
};

export const Icon = ({ name, className = "size-5" }: { name: keyof typeof paths; className?: string }) => (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={paths[name]} />
    </svg>
);
