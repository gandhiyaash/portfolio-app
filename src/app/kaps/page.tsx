import type { Metadata } from "next";
import { ApprovalChain } from "@/components/ApprovalChain";
import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { KapsGallery } from "@/components/KapsShots";
import { SystemDiagram } from "@/components/SystemDiagram";

export const metadata: Metadata = {
    title: "KAPS case study | Yash Gandhi",
    description: "Building the admin portal, approval engine and area-based access for a multi-city on-demand platform.",
    alternates: { canonical: "/kaps" },
};

export default function KapsCaseStudy() {
    return (
        <CaseStudyLayout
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
            visual={<div className="space-y-16"><KapsGallery /><ApprovalChain /></div>}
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
