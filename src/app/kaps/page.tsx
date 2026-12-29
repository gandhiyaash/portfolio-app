import type { Metadata } from "next";
import { ApprovalChain } from "@/components/ApprovalChain";
import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { Device } from "@/components/Device";
import { KapsWebsite } from "@/components/KapsWebsite";
import { PortalTour } from "@/components/PortalTour";
import { KapsLinks } from "@/components/ProjectLinks";
import { ProblemStories, type Story } from "@/components/ProblemStories";
import { RoleSwitch } from "@/components/RoleSwitch";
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
        </div>
    </section>
);

const stories: Story[] = [
    {
        title: "Two reviewers, one decision",
        problem: "Two admins can open the same driver application and decide on it at the same moment.",
        solution: "I designed the approval engine so that it locks the application while a decision is saved, and the database accepts only one decision per level.",
        proof: "In 20 test rounds of two simultaneous approvals on a real Postgres database, exactly one was accepted each time.",
    },
    {
        title: "The winning driver who was told they'd lost",
        problem: "A driver who won a booking could also be told it was gone. Two parts of the system knew the same driver by different IDs.",
        solution: "I matched the right ID and changed the order of the steps. The obvious one-line fix would have exposed a second fault behind the first.",
        proof: "Six tests fail if the fix is removed. The booking itself always went to one driver.",
    },
    {
        title: "Area checks that are hard to forget",
        problem: "A permission says what an admin may do, and their area says where. It's easy to add an endpoint that checks only the first.",
        solution: "On top of the team's access model, I built one shared area check, and a test that goes through the endpoints looking for any that don't declare one.",
        proof: "Tests also send real requests from inside and outside an area to each endpoint that names a check.",
    },
    {
        title: "One withdrawal, one payout",
        problem: "Two admins can decide the same partner withdrawal at once, or the payment provider's reply can get lost. Either way, the partner must be paid once.",
        solution: "In a withdrawal flow built by teammates, I made each decision lock the withdrawal and save the approval before calling the provider. If the reply is unclear, the retry carries the same key, so the provider treats it as the same payout.",
        proof: "Tests on a real Postgres database run two approvals at once, and lose the provider's reply on purpose. One payout is sent.",
    },
    {
        title: "Payment messages that arrive late or twice",
        problem: "A payment provider can send the same message again, or send it late, and the result still has to be right.",
        solution: "On a payment module started by a teammate, I added signature and amount checks before a payment completes, and made repeats safe.",
        proof: "Database tests replay late and repeated messages, and check that a recharge is credited only once.",
    },
    {
        title: "An activity log too big to open",
        problem: "On the development server, loading a month of admin activity timed out after 52 seconds. One day alone held about 31,000 entries.",
        solution: "I added paging and filters, and stopped recording driver location updates, which made up 89% of the entries.",
        proof: "Each request now loads one page of results, however long the date range is. I haven't timed it again, so I don't claim a speed-up figure.",
    },
];

export default function KapsCaseStudy() {
    return (
        <CaseStudyLayout
            ground="ground-teal"
            title="KAPS"
            subtitle="The operations portal for an on-demand platform covering goods transport, cabs, cranes, drivers and handyman services across Indian cities."
            tags={["React 19", "TypeScript", "RTK Query", "Java 21", "Spring Boot", "PostgreSQL", "PostGIS", "Redis"]}
            role="Main engineer on the admin portal. On the backend team, I designed and wrote the approval engine."
            status="In client testing, not yet launched"
            links={<KapsLinks />}
            problem="The client needed an operations platform that could grow city by city. Super admins decide which services run where and what customers pay. Regional admins handle daily work, but only within their own area. Prices vary by city, vehicle and time of day, and every driver has to be verified before taking jobs."
            constraints={[
                "Access has two sides: what an admin may do, and where they may do it.",
                "Driver approval passes through three levels, and documents can change mid-review.",
                "Pricing changes by city, service, vehicle and time of day.",
            ]}
            heroVisual={<HeroPortal />}
            visual={<><KapsWebsite /><Gallery /><PortalTour /><RoleSwitch /></>}
            stories={<ProblemStories title="Problems behind the screens" intro="Six backend problems from this project, what I did about each, and the evidence." stories={stories} />}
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
                { title: "Three-level driver approval", desc: "I designed and wrote the approval engine behind driver KYC and built the review side of the flow; a teammate built partner submission." },
                { title: "Booking zones drawn on the map", desc: "Admins can draw an area and switch bookings on or off inside it. A zone overrides its PIN codes, and where zones overlap, the smallest one decides. It builds on a region hierarchy made by teammates." },
                { title: "One offer at a time", desc: "Teammates built the driver matching. I added a per-driver queue in Redis, so a driver sees one booking offer at a time. If Redis fails, offers go out at once, because an overlap costs less than a missed job. Its tests use a mocked Redis; it hasn't been tested against a real one." },
                { title: "Live connections that end with the session", desc: "I added sign-in to the platform's WebSocket connections. When someone signs in on another device, or an admin's sessions are ended, their open connections close too." },
                { title: "Tests on a real database", desc: "Tests with a mocked database missed a fault that broke every driver approval decision. I fixed it and introduced integration tests that run on PostgreSQL, which the team has since extended." },
                { title: "One component kit for the whole portal", desc: "I moved the portal onto shared components and design tokens, so new pages start from the same parts." },
            ]}
            outcomes={[
                { value: "40+", label: "admin pages built, from an empty repository" },
                { value: "5 services", label: "covered: goods transport, cabs, cranes, drivers and handyman" },
                { value: "3 levels", label: "of driver review, so no one can approve a partner alone" },
            ]}
        />
    );
}
