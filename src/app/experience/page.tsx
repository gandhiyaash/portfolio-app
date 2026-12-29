import Link from "next/link";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { ClosingCta } from "@/components/ClosingCta";
import { Device } from "@/components/Device";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { KapsLinks, StoreLinks } from "@/components/ProjectLinks";
import { kaps, sipstr } from "@/lib/shots";

export const metadata: Metadata = {
    title: "Case studies | Yash Gandhi",
    description: "How I built the KAPS operations portal and Sipstr, an alcohol delivery marketplace.",
    alternates: { canonical: "/experience" },
};

interface CaseProps {
    ground: string;
    title: string;
    status: string;
    summary: string;
    tags: string[];
    href: string;
    links?: ReactNode;
    children: ReactNode;
}

const Case = ({ ground, title, status, summary, tags, href, links, children }: CaseProps) => (
    <article className={`${ground} group flex flex-col overflow-hidden px-[clamp(1.25rem,4.5vw,5rem)] pt-10 md:pt-12`}>
        <h2 className="text-[clamp(5rem,11vw,12rem)] leading-[0.82] font-black tracking-[-0.06em]">{title}</h2>
        <p className="mt-7 font-bold lg:mt-8">{status}</p>
        <p className="type-sub mt-4 max-w-xl !font-bold">{summary}</p>
        <p className="mt-5 max-w-xl text-base text-muted">{tags.join(", ")}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href={href} className="btn btn-solid">
                Read the {title} case study
                <Icon name="arrowRight" />
            </Link>
            {links}
        </div>
        {children}
    </article>
);

export default function CaseStudies() {
    return (
        <>
            <Nav />
            <main id="main">
                <header className="shell grid gap-5 pt-24 pb-10 md:pt-28 md:pb-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-20">
                    <h1 className="type-title">Case studies</h1>
                    <p className="max-w-md text-xl leading-snug text-muted">Two products, what made them hard, and what I built in each.</p>
                </header>

                <div className="grid lg:grid-cols-2">
                    <Case
                        ground="ground-teal"
                        title="KAPS"
                        status="Client project, in client testing"
                        summary="The operations portal for an on-demand platform covering goods transport, cabs, cranes, drivers and handyman services."
                        tags={["React 19", "TypeScript", "RTK Query", "Java 21", "Spring Boot", "PostgreSQL", "Redis"]}
                        href="/kaps"
                        links={<><KapsLinks /><p className="pt-1 text-base text-muted">Shown with sample data</p></>}
                    >
                        <div className="relative mt-10 flex-1">
                            <Device kind="browser" shot={kaps.dashboard} sizes="(min-width: 1024px) 58vw, 130vw" eager className="w-[135%] transition-transform duration-700 ease-out-expo group-hover:-translate-y-4 max-lg:-mb-16 lg:absolute lg:top-0 lg:left-0" />
                        </div>
                    </Case>
                    <Case
                        ground="ground-orange"
                        title="Sipstr"
                        status="Customer app live on the App Store and Google Play"
                        summary="An alcohol delivery marketplace connecting customers, stores, drivers and admins."
                        tags={["React Native", "Expo", "Next.js", "Spring Boot", "PostgreSQL", "Firebase", "Stripe"]}
                        href="/sipstr"
                        links={<StoreLinks />}
                    >
                        <div className="mt-20 -mb-24 flex flex-1 items-start justify-center gap-[5%] lg:-mb-52">
                            {[sipstr.home, sipstr.cart, sipstr.ageCheck].map((shot, i) => (
                                <Device key={shot.src} kind="phone" shot={shot} sizes="(min-width: 1024px) 15vw, 30vw" eager className={`w-[30%] transition-transform duration-700 ease-out-expo group-hover:-translate-y-4 ${["", "-translate-y-10 delay-75 group-hover:!-translate-y-16", "delay-150"][i]}`} />
                            ))}
                        </div>
                    </Case>
                </div>
                <ClosingCta />
            </main>
            <Footer />
        </>
    );
}
