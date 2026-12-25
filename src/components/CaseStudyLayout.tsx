import { ReactNode } from "react";
import Link from "next/link";
import { ClosingCta } from "./ClosingCta";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

interface CaseStudyProps {
    title: string;
    subtitle: string;
    tags: string[];
    role: string;
    links?: ReactNode;
    visual?: ReactNode;
    problem: string;
    constraints: string[];
    architecture: ReactNode;
    tradeoffs: { title: string; desc: string }[];
    outcomes: { value: string; label: string }[];
}

const heading = "font-syne text-2xl md:text-3xl font-bold text-white uppercase mb-8";

export const CaseStudyLayout = (props: CaseStudyProps) => (
    <div className="min-h-screen bg-background text-on-background">
        <Nav />
        <main>
            <div className="pt-32 pb-24 px-6 md:px-8 max-w-5xl mx-auto space-y-20 md:space-y-28">
                <header>
                    <Link href="/experience" className="inline-flex items-center gap-2 font-mono text-sm text-[#F7931A] mb-8 hover:text-white transition-colors">
                        <span className="material-symbols-outlined !text-base" aria-hidden="true">arrow_back</span>
                        All case studies
                    </Link>
                    <h1 className="font-syne text-[clamp(2.5rem,13vw,3rem)] md:text-7xl font-extrabold tight-tracked mb-6 uppercase text-white">{props.title}</h1>
                    <p className="font-body text-xl md:text-2xl text-on-surface-variant max-w-3xl mb-8 leading-relaxed">{props.subtitle}</p>
                    <p className="font-body text-white mb-3"><span className="text-on-surface-variant">My role: </span>{props.role}</p>
                    <p className="font-mono text-xs text-white/60 leading-relaxed mb-8">{props.tags.join(" · ")}</p>
                    {props.links}
                </header>

                <section aria-label="Results">
                    <dl className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {props.outcomes.map(outcome => (
                            <div key={outcome.label} className="flex flex-col-reverse justify-end border-t-2 border-[#F7931A] pt-5">
                                <dt className="font-body text-on-surface-variant leading-relaxed">{outcome.label}</dt>
                                <dd className="font-body text-4xl font-bold text-white mb-2">{outcome.value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                {props.visual}

                <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                        <h2 className={heading}>The problem</h2>
                        <p className="font-body text-lg text-on-surface-variant leading-relaxed">{props.problem}</p>
                    </div>
                    <div>
                        <h2 className={heading}>What made it hard</h2>
                        <ul className="space-y-4">
                            {props.constraints.map(constraint => (
                                <li key={constraint} className="flex gap-3 font-body text-on-surface-variant leading-relaxed">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#F7931A] mt-2.5 shrink-0" aria-hidden="true" />
                                    {constraint}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section>
                    <h2 className={heading}>Architecture</h2>
                    {props.architecture}
                </section>

                <section>
                    <h2 className={heading}>What I built, and why</h2>
                    {props.tradeoffs.map(tradeoff => (
                        <div key={tradeoff.title} className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-3 md:gap-10 py-7 border-t border-white/10">
                            <h3 className="font-body font-semibold text-lg text-white">{tradeoff.title}</h3>
                            <p className="font-body text-on-surface-variant leading-relaxed">{tradeoff.desc}</p>
                        </div>
                    ))}
                </section>
            </div>
            <ClosingCta />
        </main>
        <Footer />
    </div>
);
