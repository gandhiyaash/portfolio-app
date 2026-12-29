import Link from "next/link";
import { ReactNode } from "react";
import { CONTACT_HIRING, CONTACT_PROJECT } from "@/lib/links";
import { Icon } from "./Icon";
import { ProfileLinks } from "./ProfileLinks";
import { ResumeLink } from "./ResumeLink";

interface PathProps {
    id: string;
    audience: string;
    title: string;
    intro: string;
    stops: { label: string; detail: string; href: string }[];
    continues?: boolean;
    children: ReactNode;
}

const Path = ({ id, audience, title, intro, stops, continues = false, children }: PathProps) => (
    <article aria-labelledby={id} className="relative pl-14 lg:row-span-5 lg:grid lg:grid-rows-subgrid">
        {/* Below lg the paths are stacked, and the line runs on down to the next stop */}
        {continues && <span className="absolute top-3 -bottom-23 left-[9px] w-2.5 bg-orange lg:hidden" aria-hidden="true" />}
        <span className="absolute top-0 left-0 size-7 rounded-full border-[6px] border-ink bg-white" aria-hidden="true" />
        <p className="font-bold">{audience}</p>
        <h2 id={id} className="type-heading mt-3 max-w-[15ch]">{title}</h2>
        <p className="mt-5 max-w-lg text-xl leading-normal text-muted">{intro}</p>
        <ul className="mt-8 border-b border-rule">
            {stops.map(stop => (
                <li key={stop.label} className="border-t border-rule">
                    <Link href={stop.href} className="group flex min-h-11 items-center justify-between gap-5 py-4">
                        <span>
                            <span className="block font-bold underline-offset-4 decoration-2 group-hover:underline">{stop.label}</span>
                            <span className="block text-base text-muted">{stop.detail}</span>
                        </span>
                        <Icon name="arrowRight" className="size-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </li>
            ))}
        </ul>
        <div className="mt-8 flex flex-col items-start gap-3">{children}</div>
    </article>
);

/** One line leaves the hero and splits in two: hiring teams, and founders. */
export const AudiencePaths = () => (
    <section aria-label="Where to go next" className="shell">
        <div className="relative grid gap-y-20 pt-20 pb-20 md:pt-28 md:pb-28 lg:grid-cols-2 lg:gap-x-24 lg:gap-y-0">
            {/* Wide screens: the branch leaves the main line and turns down into the second column */}
            <span className="absolute top-10 right-[calc(50%-3rem-19px)] left-[9px] hidden h-20 rounded-tr-[2rem] border-t-10 border-r-10 border-orange lg:block" aria-hidden="true" />
            <span className="absolute top-0 left-[9px] h-24 w-2.5 bg-teal md:h-28" aria-hidden="true" />

            <Path
                id="path-hiring"
                continues
                audience="Hiring teams"
                title="Looking for an engineer who can own complex problems?"
                intro="See the backend problems I've solved, how I tested the solutions, and which parts were mine. I prefer remote roles, or in person in Bangalore."
                stops={[
                    { label: "KAPS", detail: "Approvals, access control and simultaneous decisions", href: "/kaps" },
                    { label: "Sipstr", detail: "Customer, store and driver apps for one marketplace", href: "/sipstr" },
                    { label: "Experience and tech stack", detail: "Client products, Barclays, Saint-Gobain INDEC", href: "/about" },
                ]}
            >
                <div className="flex flex-wrap gap-3">
                    <Link href={CONTACT_HIRING} className="btn btn-solid">
                        Talk about a role
                        <Icon name="arrowRight" />
                    </Link>
                    <ResumeLink />
                </div>
                <ProfileLinks />
            </Path>

            <Path
                id="path-founders"
                audience="Founders and businesses"
                title="Building or improving a software product?"
                intro="I design, build and improve web apps, mobile apps and the backend systems behind them."
                stops={[
                    { label: "A new product", detail: "Like Sipstr, whose customer app is live in both app stores", href: "/sipstr" },
                    { label: "A system to run your operations", detail: "Like KAPS, with approvals and access for each area", href: "/kaps" },
                    { label: "An existing product that needs work", detail: "Performance, bugs and code that's hard to change", href: "/consulting" },
                ]}
            >
                <Link href={CONTACT_PROJECT} className="btn btn-solid">
                    Discuss a project
                    <Icon name="arrowRight" />
                </Link>
            </Path>
        </div>
    </section>
);
