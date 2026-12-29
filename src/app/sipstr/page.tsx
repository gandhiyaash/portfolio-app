import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { Device } from "@/components/Device";
import { ExpandableShot } from "@/components/ExpandableShot";
import { StoreLinks } from "@/components/ProjectLinks";
import { SystemDiagram } from "@/components/SystemDiagram";
import { sipstr } from "@/lib/shots";

export const metadata: Metadata = {
    title: "Sipstr case study | Yash Gandhi",
    description: "Building the customer, store tablet and driver apps for an alcohol delivery marketplace. The customer app is live on the App Store and Google Play.",
    alternates: { canonical: "/sipstr" },
};

const phones = [sipstr.home, sipstr.search, sipstr.cart, sipstr.ageCheck];

const Gallery = () => (
    <section className="ground-orange overflow-clip">
        <div className="pt-20 pb-16 md:pt-28 md:pb-28">
            <h2 className="shell type-title">Customer app</h2>
            {/* On phones the row scrolls sideways; the line shows there is more to come */}
            <div tabIndex={0} role="region" aria-label="Customer app screens" className="relative mt-12 overflow-x-auto overscroll-x-contain -outline-offset-4 max-md:snap-x max-md:snap-mandatory md:mt-16 md:overflow-visible">
                <div className="relative w-max md:w-full">
                    <div className="draw-x absolute top-[53px] left-0 h-2.5 w-full bg-route" aria-hidden="true" />
                    <ul className="relative mx-auto flex gap-6 px-[clamp(1.25rem,4.5vw,5rem)] pb-20 md:max-w-[100rem] md:gap-[4.5%]">
                        {phones.map((shot, i) => (
                            <li key={shot.src} className="relative w-[66vw] shrink-0 snap-center md:w-auto md:shrink md:flex-1">
                                <p className="type-sub h-9 !leading-9">{shot.caption}</p>
                                <span className="mt-2 mb-8 block size-7 rounded-full border-[6px] border-ink bg-white" aria-hidden="true" />
                                <div className="rise-md" style={{ "--rise": `${3 + i * 3}rem` } as CSSProperties}>
                                    <Device kind="phone" shot={shot} sizes="(min-width: 768px) 21vw, 66vw" className="transition-transform duration-500 ease-out-expo hover:-translate-y-3" />
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="shell mt-4 md:mt-14">
                <h2 className="rise type-title mb-10 md:mb-16">Store Ops tablet</h2>
                <div className="lay-flat"><ExpandableShot kind="tablet" shot={sipstr.queue} sizes="(min-width: 1600px) 1440px, 91vw" /></div>
                <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-14">
                    <ExpandableShot kind="tablet" shot={sipstr.substitute} sizes="(min-width: 768px) 45vw, 91vw" />
                    <ExpandableShot kind="tablet" shot={sipstr.inventory} sizes="(min-width: 768px) 45vw, 91vw" />
                </div>
            </div>
        </div>
    </section>
);

const HeroDevices = () => (
    <div className="relative mt-12 h-[62vw] md:mt-16 md:h-[34vw] 2xl:h-[36rem]">
        <Device kind="tablet" shot={sipstr.queue} sizes="(min-width: 768px) 75vw, 130vw" eager className="absolute top-[12%] left-0 w-[135%] md:top-[8%] md:w-[84%]" />
        <Device kind="phone" shot={sipstr.home} sizes="(min-width: 768px) 24vw, 40vw" eager className="absolute top-0 right-0 w-[40%] md:right-[2%] md:w-[24%]" />
    </div>
);

export default function SipstrCaseStudy() {
    return (
        <CaseStudyLayout
            ground="ground-orange"
            title="Sipstr"
            subtitle="An alcohol delivery marketplace connecting customers, stores, drivers and admins. I led frontend and mobile, and built four of its apps."
            tags={["React Native", "Expo", "React", "Next.js", "TypeScript", "Spring Boot", "PostgreSQL", "Firebase", "Stripe"]}
            role="Lead engineer on frontend and mobile, contributor on the backend"
            status="Customer app live on the App Store and Google Play"
            links={<StoreLinks />}
            heroVisual={<HeroDevices />}
            visual={<Gallery />}
            next={{ title: "KAPS", href: "/kaps" }}
            problem="Alcohol delivery has rules that food delivery doesn't. Customers must be of legal age, stores can only deliver inside certain boundaries, and items often run out after the customer has paid. Customers, stores, drivers and admins all need to see the same order change state as it happens."
            constraints={[
                "Delivery areas follow drawn boundaries, not a simple radius.",
                "Orders change after payment, so substitutions and refunds are routine.",
                "Order state has to stay in sync across the customer, store, driver and web apps.",
                "Stores are busy and noisy, so a new order must be hard to miss.",
            ]}
            architecture={
                <SystemDiagram
                    nodes={[
                        { id: "customer", label: "Customer app", x: 110, y: 65 },
                        { id: "store", label: "Store Ops tablet", x: 110, y: 155 },
                        { id: "driver", label: "Driver app", x: 110, y: 245 },
                        { id: "web", label: "Vendor / admin web", x: 110, y: 335 },
                        { id: "api", label: "Spring Boot API", x: 400, y: 200 },
                        { id: "push", label: "Push notifications", x: 690, y: 90 },
                        { id: "db", label: "PostgreSQL", x: 690, y: 200 },
                        { id: "stripe", label: "Stripe", x: 690, y: 310 },
                    ]}
                    edges={[
                        { source: "customer", target: "api" },
                        { source: "store", target: "api" },
                        { source: "driver", target: "api" },
                        { source: "web", target: "api" },
                        { source: "api", target: "push" },
                        { source: "api", target: "db" },
                        { source: "api", target: "stripe" },
                    ]}
                />
            }
            tradeoffs={[
                { title: "A new-order alarm staff can't miss", desc: "I built the Store Ops tablet app from scratch around an alert that keeps ringing on the alarm audio channel until someone taps it, including for scheduled orders. Offline handling and crash reporting back it up." },
                { title: "Drawn delivery zones instead of a radius", desc: "Admins draw zones on Google Maps, freehand or by uploading KML/KMZ files, so coverage matches real boundaries." },
                { title: "Order updates that feel instant", desc: "Status changes appear immediately in the vendor portal, then reconcile with the server. Regular checks and push notifications bring in new orders." },
                { title: "Menus that match each role", desc: "Permission-filtered menus and role-gated components mean store staff only see what they can act on." },
                { title: "Payments and private data", desc: "A teammate built the Stripe payment module. I worked on its saved-card flow: the amount comes from the order on the server, ownership is checked before a charge, and Stripe's success and failure messages update the order. Proof-of-delivery photos are served through presigned URLs, and only the customer, the order's store staff, its driver and admins can track an order." },
            ]}
            outcomes={[
                { value: "4 apps", label: "built: customer, store tablet, driver and marketing site" },
                { value: "About 40", label: "screens in the customer app, from search to checkout and orders" },
                { value: "Live", label: "customer app on the App Store and Google Play" },
            ]}
        />
    );
}
