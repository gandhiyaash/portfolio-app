import type { Metadata } from "next";
import Image from "next/image";
import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { StoreLinks } from "@/components/StoreLinks";
import { SystemDiagram } from "@/components/SystemDiagram";

export const metadata: Metadata = {
    title: "Sipstr case study | Yash Gandhi",
    description: "Building the customer, store tablet and driver apps for an alcohol delivery marketplace, live on the App Store and Google Play.",
    alternates: { canonical: "/sipstr" },
};

const phones = [
    { src: "/work/sipstr-customer-home.webp", alt: "Customer app home screen with categories and top picks", caption: "Browse" },
    { src: "/work/sipstr-customer-search.webp", alt: "Search screen listing wine and liquor categories", caption: "Search" },
    { src: "/work/sipstr-customer-cart.webp", alt: "Shopping cart with item, tax and total", caption: "Cart" },
    { src: "/work/sipstr-customer-age-check.webp", alt: "Alcohol order notice requiring customers to be 21 with valid ID", caption: "Age check" },
];

const tablets = [
    { src: "/work/sipstr-storeops-queue.webp", height: 695, alt: "Store Ops order queue beside one order's details", caption: "Store Ops: the live queue and full order side by side" },
    { src: "/work/sipstr-storeops-substitute.webp", height: 693, alt: "Store Ops substitution screen showing the new total before charging", caption: "Store Ops: swap an item and see the new total before charging" },
];

const Gallery = () => (
    <div className="space-y-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {phones.map(shot => (
                <figure key={shot.src}>
                    <Image src={shot.src} alt={shot.alt} width={720} height={1600} sizes="(min-width: 768px) 240px, 45vw" className="w-full h-auto rounded-2xl border border-white/15" />
                    <figcaption className="mt-3 font-body text-sm text-on-surface-variant">{shot.caption}</figcaption>
                </figure>
            ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {tablets.map(shot => (
                <figure key={shot.src}>
                    <Image src={shot.src} alt={shot.alt} width={1400} height={shot.height} sizes="(min-width: 768px) 500px, 90vw" className="w-full h-auto rounded-xl border border-white/15" />
                    <figcaption className="mt-3 font-body text-sm text-on-surface-variant">{shot.caption}</figcaption>
                </figure>
            ))}
        </div>
    </div>
);

export default function SipstrCaseStudy() {
    return (
        <CaseStudyLayout
            title="Sipstr"
            subtitle="An alcohol delivery marketplace connecting customers, stores, drivers and admins. I led engineering and built four of its apps."
            tags={["React Native", "Expo", "React", "Next.js", "TypeScript", "Socket.io", "Redis", "Stripe", "Spring Boot"]}
            role="Lead engineer on frontend and mobile, contributor on the backend"
            links={<StoreLinks />}
            visual={<Gallery />}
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
                        { id: "redis", label: "Redis + Socket.io", x: 690, y: 90 },
                        { id: "db", label: "PostgreSQL", x: 690, y: 200 },
                        { id: "stripe", label: "Stripe", x: 690, y: 310 },
                    ]}
                    edges={[
                        { source: "customer", target: "api" },
                        { source: "store", target: "api" },
                        { source: "driver", target: "api" },
                        { source: "web", target: "api" },
                        { source: "api", target: "redis" },
                        { source: "api", target: "db" },
                        { source: "api", target: "stripe" },
                    ]}
                />
            }
            tradeoffs={[
                { title: "A new-order alarm staff can't miss", desc: "I built the Store Ops tablet app from scratch around an alert that keeps ringing on the alarm audio channel until someone taps it, including for scheduled orders. Offline handling and crash reporting back it up." },
                { title: "Drawn delivery zones instead of a radius", desc: "Admins draw zones on Google Maps, freehand or by uploading KML/KMZ files, so coverage matches real boundaries." },
                { title: "Order updates that feel instant", desc: "Status changes appear immediately in the vendor portal, then reconcile with the server. Background polling catches anything a dropped connection misses." },
                { title: "Menus that match each role", desc: "Permission-filtered menus and role-gated components mean store staff only see what they can act on." },
                { title: "Safer payments", desc: "On the backend, I contributed to the rebuilt Stripe system with saved cards and off-session payments, served proof-of-delivery photos through presigned URLs, and restricted order access to the user who owns the order." },
            ]}
            outcomes={[
                { value: "4 apps", label: "built: customer, store tablet, driver and marketing site" },
                { value: "About 40", label: "screens in the customer app, from search to checkout and orders" },
                { value: "2 stores", label: "the customer app is live on the App Store and Google Play" },
            ]}
        />
    );
}
