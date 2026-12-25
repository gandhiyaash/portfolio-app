import type { Metadata } from "next";
import { ApprovalChain } from "@/components/ApprovalChain";
import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { Device } from "@/components/Device";
import { ExpandableShot } from "@/components/ExpandableShot";
import { SystemDiagram } from "@/components/SystemDiagram";
import { type Focus, ZoomStage } from "@/components/ZoomStage";
import { kaps, SAMPLE_DATA_NOTE } from "@/lib/shots";

export const metadata: Metadata = {
    title: "KAPS case study | Yash Gandhi",
    description: "Building the admin portal, approval engine and area-based access for a multi-city on-demand platform.",
    alternates: { canonical: "/kaps" },
};

const reviewFocuses: Focus[] = [
    { label: "Approval levels", x: 0.34, y: 0.46, zoom: 1.9, mobileZoom: 3.4 },
    { label: "Document expiry", x: 0.87, y: 0.62, zoom: 1.9, mobileZoom: 3.6 },
    { label: "Decision bar", x: 0.68, y: 0.84, zoom: 1.45, mobileZoom: 2.6 },
];

const HeroPortal = () => (
    <div className="mt-12 md:mt-16">
        <p className="mb-5 text-base text-muted">{SAMPLE_DATA_NOTE}</p>
        <div className="h-[64vw] md:h-[42vw] 2xl:h-[43rem]">
            <Device kind="browser" shot={kaps.dashboard} sizes="(min-width: 1600px) 1440px, (min-width: 768px) 91vw, 160vw" eager className="max-md:w-[165%]" />
        </div>
    </div>
);

const Gallery = () => (
    <section className="ground-teal overflow-clip">
        <div className="shell py-20 md:py-28">
            <h2 className="rise type-title max-w-[17ch]">One application moving through three levels</h2>
            <p className="mt-6 text-base text-muted">{SAMPLE_DATA_NOTE}</p>
            <div className="mt-10 grid gap-14 md:mt-14 lg:items-center lg:grid-cols-[minmax(0,2.7fr)_minmax(0,1fr)] lg:gap-16">
                <ZoomStage shot={kaps.review} focuses={reviewFocuses} sizes="(min-width: 1024px) 120vw, 300vw" />
                <ApprovalChain />
            </div>
            <div className="mt-24 grid gap-14 md:mt-36 md:grid-cols-2 md:gap-12">
                <div className="rise [--rise:7rem] md:mt-32"><ExpandableShot kind="browser" shot={kaps.queue} sizes="(min-width: 768px) 45vw, 91vw" note={SAMPLE_DATA_NOTE} /></div>
                <div className="rise"><ExpandableShot kind="browser" shot={kaps.bookings} sizes="(min-width: 768px) 45vw, 91vw" note={SAMPLE_DATA_NOTE} /></div>
            </div>
        </div>
    </section>
);

export default function KapsCaseStudy() {
    return (
        <CaseStudyLayout
            ground="ground-teal"
            title="KAPS"
            subtitle="The operations portal for an on-demand platform covering goods transport, cabs, cranes, drivers and handyman services across Indian cities."
            tags={["React 19", "TypeScript", "RTK Query", "Java 21", "Spring Boot", "PostgreSQL", "PostGIS", "Redis"]}
            role="Main engineer on the admin portal, contributor on the backend team"
            problem="The client needed an operations platform that could grow city by city. Super admins decide which services run where and what customers pay. Regional admins handle daily work, but only within their own area. Prices vary by city, vehicle and time of day, and every driver has to be verified before taking jobs."
            constraints={[
                "Access has two sides: what an admin may do, and where they may do it.",
                "Driver approval passes through three levels, and documents can change mid-review.",
                "Pricing changes by city, service, vehicle and time of day.",
            ]}
            heroVisual={<HeroPortal />}
            visual={<Gallery />}
            next={{ title: "Sipstr", href: "/sipstr" }}
            architecture={
                <SystemDiagram
                    nodes={[
                        { id: "customer", label: "Customer app", x: 110, y: 90 },
                        { id: "driver", label: "Driver app", x: 110, y: 200 },
                        { id: "admin", label: "Admin portal", x: 110, y: 310 },
                        { id: "api", label: "Spring Boot API", x: 400, y: 200 },
                        { id: "db", label: "PostgreSQL", x: 690, y: 90 },
                        { id: "redis", label: "Redis", x: 690, y: 200 },
                        { id: "mq", label: "RabbitMQ", x: 690, y: 310 },
                    ]}
                    edges={[
                        { source: "customer", target: "api" },
                        { source: "driver", target: "api" },
                        { source: "admin", target: "api" },
                        { source: "api", target: "db" },
                        { source: "api", target: "redis" },
                        { source: "api", target: "mq" },
                    ]}
                />
            }
            tradeoffs={[
                { title: "Three-level driver approval", desc: "I wrote the approval engine behind driver KYC and built the review side of the flow; a teammate built partner submission. If two reviewers act at once, only one decision counts." },
                { title: "Access that follows each admin's area", desc: "Permissions decide what an admin can do, and their assigned area decides where. I applied both across the portal and its APIs, on top of a region hierarchy built by teammates." },
                { title: "One offer at a time", desc: "I added a per-driver queue in Redis, so a driver sees one booking offer at a time." },
                { title: "One component kit for the whole portal", desc: "I moved the portal onto shared components and design tokens, so new pages start from the same parts." },
            ]}
            outcomes={[
                { value: "30+", label: "admin modules built, from an empty repository" },
                { value: "5 services", label: "covered: goods transport, cabs, cranes, drivers and handyman" },
                { value: "3 levels", label: "of driver review, so no one can approve a partner alone" },
            ]}
        />
    );
}
