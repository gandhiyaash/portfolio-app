import Link from "next/link";
import { ReactNode } from "react";
import { KapsShot } from "./KapsShots";
import { ProductShots } from "./ProductShots";
import { StoreLinks } from "./StoreLinks";

interface WorkItemProps {
    title: string;
    status: string;
    summary: string;
    points: string[];
    tags: string[];
    href: string;
    visual: ReactNode;
    links?: ReactNode;
}

const WorkItem = ({ title, status, summary, points, tags, href, visual, links }: WorkItemProps) => (
    <article className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center py-14 md:py-20 border-t border-white/10">
        <div>
            <p className="font-mono text-xs text-[#F7931A] mb-3">{status}</p>
            <h3 className="font-syne text-3xl md:text-5xl font-extrabold tight-tracked uppercase text-white mb-5">{title}</h3>
            <p className="font-body text-lg text-white/90 leading-relaxed mb-6">{summary}</p>
            <ul className="space-y-3 mb-8">
                {points.map(point => (
                    <li key={point} className="flex gap-3 font-body text-on-surface-variant leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F7931A] mt-2.5 shrink-0" aria-hidden="true" />
                        {point}
                    </li>
                ))}
            </ul>
            <p className="font-mono text-xs text-white/60 leading-relaxed mb-8">{tags.join(" · ")}</p>
            <div className="flex flex-col items-start gap-6">
                <Link href={href} className="inline-flex items-center gap-3 bg-gradient-to-br from-[#F7931A] to-[#FFB874] text-[#4b2800] px-6 py-3.5 font-mono text-sm font-bold group">
                    Read the {title} case study
                    <span className="material-symbols-outlined !text-base group-hover:translate-x-1 transition-transform" aria-hidden="true">arrow_forward</span>
                </Link>
                {links}
            </div>
        </div>
        {visual}
    </article>
);

export const WorkList = () => (
    <div className="border-b border-white/10">
        <WorkItem
            title="Sipstr"
            status="Live on the App Store and Google Play"
            summary="An alcohol delivery marketplace connecting customers, stores, drivers and admins."
            points={[
                "Built four apps: customer, in-store tablet, driver and marketing site.",
                "Customer app of about 40 screens, with Stripe payments, saved cards and an age-verification gate.",
                "Store tablet app with a live order queue and an alarm that rings until staff respond.",
            ]}
            tags={["React Native", "Expo", "Next.js", "Socket.io", "Redis", "Stripe", "Spring Boot"]}
            href="/sipstr"
            visual={<ProductShots shot="substitution" />}
            links={<StoreLinks />}
        />
        <WorkItem
            title="KAPS"
            status="Client project"
            summary="The operations portal for an on-demand platform covering goods transport, cabs, cranes, drivers and handyman services."
            points={[
                "Built the React admin portal from an empty repository as its main engineer: 30+ modules.",
                "Wrote the approval engine behind three-level driver KYC.",
                "Made admin access follow each person's assigned area.",
            ]}
            tags={["React 19", "TypeScript", "RTK Query", "Java 21", "Spring Boot", "PostgreSQL", "Redis"]}
            href="/kaps"
            visual={<KapsShot shot="review" caption="Driver KYC review in the admin portal, shown with sample data" />}
        />
    </div>
);
