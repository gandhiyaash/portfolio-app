import Link from "next/link";

const stop = "size-9 rounded-full border-[7px] border-ink bg-white";
const place = "text-xl leading-tight font-black tracking-[-0.03em] lg:text-3xl";
const branches = [
    { label: "Sipstr", href: "/sipstr", sign: "bg-orange text-ink" },
    { label: "KAPS", href: "/kaps", sign: "bg-teal text-white" },
];

/** A career drawn as a route: two jobs, then client work, which splits into two products. */
export const CareerMap = () => (
    <div className="shell my-14 md:my-20">
        {/* Phones: the line runs down */}
        <div className="relative md:hidden">
            <svg viewBox="0 0 120 330" className="map-down absolute top-0 left-0 h-[330px] w-[120px]" fill="none" strokeWidth="11" aria-hidden="true">
                <path d="M18 200v92q0 30 30 30h72" stroke="#00453d" />
                <path d="M18 18v210q0 30 30 30h72" stroke="#ff5a0a" />
            </svg>
            <ol className="relative">
                {["Saint-Gobain INDEC", "Barclays", "Client work"].map(name => (
                    <li key={name} className="flex h-[78px] items-start gap-5">
                        <span className={`shrink-0 ${stop}`} aria-hidden="true" />
                        <span className={`pt-2 ${place}`}>{name}</span>
                    </li>
                ))}
            </ol>
            <ul className="relative ml-[104px] grid gap-4">
                {branches.map(branch => (
                    <li key={branch.href}>
                        <Link href={branch.href} className={`inline-flex min-h-12 items-center rounded-lg px-5 pt-1 text-2xl font-black tracking-[-0.03em] ${branch.sign}`}>{branch.label}</Link>
                    </li>
                ))}
            </ul>
        </div>

        <div className="relative hidden h-64 md:block">
            {/* Runs in from the left edge of the window */}
            <div className="map-line absolute top-[123px] right-[34%] -left-[50vw] h-2.5 bg-orange" aria-hidden="true" />
            <svg viewBox="0 0 340 256" preserveAspectRatio="none" className="map-fork absolute top-0 right-0 h-full w-[34.2%]" fill="none" strokeWidth="10" aria-hidden="true">
                <path d="M0 128h70c40 0 40 84 80 84h190" stroke="#00453d" vectorEffect="non-scaling-stroke" />
                <path d="M0 128h70c40 0 40-84 80-84h190" stroke="#ff5a0a" vectorEffect="non-scaling-stroke" />
            </svg>
            <ol>
                {[["Saint-Gobain INDEC", "left-0"], ["Barclays", "left-[33%]"], ["Client work", "left-[55%]"]].map(([name, left], i) => (
                    <li key={name} className={`absolute top-[110px] ${left}`}>
                        <span className={`map-stop block ${stop}`} style={{ animationDelay: `${150 + i * 200}ms` }} aria-hidden="true" />
                        <span className={`absolute bottom-full left-0 mb-3 whitespace-nowrap ${place}`}>{name}</span>
                    </li>
                ))}
            </ol>
            <ul>
                {branches.map((branch, i) => (
                    <li key={branch.href} className={`map-sign absolute right-0 ${i === 0 ? "top-[8px]" : "bottom-[8px]"}`}>
                        <Link href={branch.href} className={`inline-flex min-h-[4.5rem] items-center rounded-xl px-7 pt-2 text-4xl font-black tracking-[-0.04em] transition-transform duration-300 ease-out-expo hover:-translate-x-2 ${branch.sign}`}>{branch.label}</Link>
                    </li>
                ))}
            </ul>
        </div>
    </div>
);
