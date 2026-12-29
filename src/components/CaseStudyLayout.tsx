import Link from "next/link";
import { ReactNode } from "react";
import { ClosingCta } from "./ClosingCta";
import { Footer } from "./Footer";
import { Icon } from "./Icon";
import { Nav } from "./Nav";

interface CaseStudyProps {
    ground: "ground-orange" | "ground-teal";
    title: string;
    subtitle: string;
    tags: string[];
    role: string;
    status: string;
    links?: ReactNode;
    heroVisual: ReactNode;
    visual: ReactNode;
    problem: string;
    constraints: string[];
    architecture: ReactNode;
    /** Problems told in detail, before the shorter list of decisions. */
    stories?: ReactNode;
    tradeoffs: { title: string; desc: string }[];
    outcomes: { value: string; label: string }[];
    next: { title: string; href: string };
}

export const CaseStudyLayout = (props: CaseStudyProps) => (
    <>
        <Nav />
        <main id="main">
            <header className={`${props.ground} overflow-hidden`}>
                <div className="shell pt-24 md:pt-32">
                    <Link href="/experience" className="text-link">
                        <Icon name="arrowLeft" className="size-4" />
                        All case studies
                    </Link>
                    <div className="mt-8 grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-20">
                        <h1 className="text-[clamp(5rem,27vw,8rem)] leading-[0.8] font-black tracking-[-0.06em] lg:text-[clamp(10rem,19vw,20rem)]">{props.title}</h1>
                        <div className="max-w-2xl lg:pb-2">
                            <p className="type-sub !font-bold">{props.subtitle}</p>
                            <p className="mt-5"><span className="font-bold">My role: </span>{props.role}</p>
                            <p className="mt-1"><span className="font-bold">Status: </span>{props.status}</p>
                            {props.links && <div className="mt-3">{props.links}</div>}
                        </div>
                    </div>
                    {props.heroVisual}
                </div>
            </header>

            <section aria-label="Results" className="shell py-16 md:py-24">
                <dl className="grid gap-10 md:grid-cols-3 md:gap-8">
                    {props.outcomes.map(outcome => (
                        <div key={outcome.label} className="rise flex flex-col-reverse justify-end">
                            <dt className="max-w-xs text-muted">{outcome.label}</dt>
                            <dd className="type-title mb-3 whitespace-nowrap !text-[clamp(3rem,5.6vw,6rem)]">{outcome.value}</dd>
                        </div>
                    ))}
                </dl>
                <p className="mt-12 border-t border-rule pt-6 text-base text-muted md:mt-16">{props.tags.join(", ")}</p>
            </section>

            {!props.stories && props.visual}

            <section className="shell grid gap-14 py-20 md:py-32 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
                <div>
                    <h2 className="type-heading mb-8">The problem</h2>
                    <p className="text-xl leading-normal md:text-2xl md:leading-normal">{props.problem}</p>
                </div>
                <div>
                    <h2 className="type-heading mb-6">What made it hard</h2>
                    <ul>
                        {props.constraints.map(constraint => (
                            <li key={constraint} className="border-t border-rule py-5 text-muted first:border-t-0">{constraint}</li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className={props.ground === "ground-teal" ? "ground-teal" : "ground-ink"}>
                <div className="shell py-20 md:py-28">
                    <h2 className="type-heading mb-10 md:mb-14">Architecture</h2>
                    <div className="mx-auto max-w-6xl">{props.architecture}</div>
                </div>
            </section>

            {/* Engineering stories come before the screens */}
            {props.stories}
            {props.stories && props.visual}

            <section className="shell py-20 md:py-32">
                <h2 className="type-heading mb-10 md:mb-16">What I built, and why</h2>
                {props.tradeoffs.map(tradeoff => (
                    <div key={tradeoff.title} className="rise grid gap-3 border-t-2 border-fg py-8 md:grid-cols-2 md:gap-12 md:py-10">
                        <h3 className="type-sub max-w-md md:!text-[2rem]">{tradeoff.title}</h3>
                        <p className="max-w-2xl text-muted">{tradeoff.desc}</p>
                    </div>
                ))}
                <Link href={props.next.href} className="btn btn-line mt-6">
                    Next: {props.next.title}
                    <Icon name="arrowRight" />
                </Link>
            </section>

            <ClosingCta />
        </main>
        <Footer />
    </>
);
