import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { RouteSteps } from "@/components/RouteSteps";
import { CALENDLY, CONTACT_PROJECT } from "@/lib/links";
import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";

export const metadata: Metadata = {
    title: "Consulting | Yash Gandhi",
    alternates: { canonical: "/consulting" },
    description: "Consulting from a product engineer specialising in backend systems: new products, internal tools, web and mobile apps, and fixes to existing software.",
};

const services = [
    {
        id: "mvp",
        title: "MVP Development",
        sign: "MVP Development",
        description: "A first version, from scope to release. We agree what it has to do, and a timeline that fits, before I start building.",
        items: ["Scoping & architecture planning", "React / Next.js frontend", "Spring Boot backend", "Release & handover"],
        tag: "Example: Sipstr's four apps"
    },
    {
        id: "dashboards",
        title: "Dashboards & Internal Tools",
        sign: "Dashboards & Internal Tools",
        description: "Admin portals that bring daily operations into one place, where each person sees what their role and area allow.",
        items: ["Dashboards, reports & export", "Role-based access & permissions", "Approval workflows", "Maps & drawn zones"],
        tag: "Example: KAPS admin portal"
    },
    {
        id: "apps",
        title: "Web & Mobile Apps (React + React Native)",
        sign: "Web & Mobile Apps",
        description: "Responsive web apps, and iOS and Android apps from one React Native codebase.",
        items: ["React / Next.js development", "React Native (Expo)", "TypeScript", "Stripe payments & saved cards", "Apple & Google sign-in", "App Store & Google Play releases"],
        tag: "Example: Sipstr customer app"
    },
    {
        id: "real-time",
        title: "Real-Time Systems",
        sign: "Real-Time Systems",
        description: "Live orders, notifications and queues, designed for messages that arrive late, twice or at the same moment.",
        items: ["WebSockets", "Redis queues", "Push notifications", "Retry & failure handling"],
        tag: "Examples: KAPS and Sipstr"
    },
    {
        id: "fixing",
        title: "Fixing Existing Products",
        sign: "Fixing Existing Products",
        description: "Slow pages, broken features and code that's hard to change. I find the cause, fix it and add tests around the fix.",
        items: ["Performance investigation", "Bug fixing & refactoring", "Access & payment checks", "Integration tests"],
        tag: "Example: KAPS backend"
    },
    {
        id: "technical-lead",
        title: "Technical Lead",
        sign: "Technical Lead",
        description: "Hands-on technical ownership: architecture decisions, code reviews and a clear plan for what to build next.",
        items: ["Architecture & stack decisions", "Code reviews", "Shared components & standards", "Monthly retainer available"],
        tag: "Example: Sipstr frontend and mobile"
    }
];

const steps = [
    { title: "Understand the problem", detail: "I learn your business, users and constraints before writing code." },
    { title: "Agree the scope", detail: "You get a clear scope, a realistic timeline and technology that fits your stage." },
    { title: "Build in the open", detail: "You see working progress every week, so changes happen early." },
    { title: "Hand over properly", detail: "Deployed, tested and documented, so your team can own it without me." },
];

const terms = [
    { label: "Time", detail: "10 to 20 hours a week, depending on the work and its priority." },
    { label: "Place", detail: "Remote, from Bangalore, India (IST)." },
    { label: "Arrangement", detail: "A project with an agreed scope, or a monthly retainer." },
    { label: "Price", detail: "Quoted for your project once we've agreed the scope." },
];

/* Each sign points down to its service. */
const signs = [
    { board: "bg-ink text-white", offset: "lg:mr-[14%]" },
    { board: "bg-white text-ink", offset: "lg:ml-[10%] lg:mr-[2%]" },
    { board: "bg-orange text-ink", offset: "lg:mr-[4%]" },
    { board: "bg-teal text-white", offset: "lg:ml-[16%]" },
    { board: "bg-ink text-white", offset: "lg:ml-[3%] lg:mr-[12%]" },
    { board: "bg-white text-ink", offset: "lg:ml-[8%]" },
];

export default function Consulting() {
    return (
        <>
            <Nav />
            <main id="main">
                <header className="ground-yellow overflow-hidden">
                    <div className="shell grid gap-12 pt-28 pb-14 md:pt-36 lg:min-h-[min(100svh,60rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-0">
                        <div className="lg:pb-20">
                            <h1 className="type-title lg:!text-[clamp(5rem,8vw,9rem)]">What I can help you with</h1>
                            <p className="mt-7 max-w-lg text-xl leading-normal">
                                End-to-end engineering for founders and businesses: building a new product, or improving one you already have.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link href={CONTACT_PROJECT} className="btn btn-solid">
                                    Discuss a project
                                    <Icon name="arrowRight" />
                                </Link>
                                <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                                    Book a 30-min call
                                    <Icon name="calendar" />
                                </a>
                            </div>
                        </div>
                        <nav aria-label="Consulting services" className="relative flex flex-col justify-end lg:pb-16">
                            <span className="absolute inset-y-0 left-1/2 hidden w-5 -translate-x-1/2 bg-ink lg:-top-4 lg:block" aria-hidden="true" />
                            <ul className="relative grid gap-3 lg:gap-4">
                                {services.map((service, i) => (
                                    <li key={service.id} className={`sign ${signs[i].offset}`} style={{ "--swing": `${i % 2 ? 5 : -5}deg`, animationDelay: `${i * 70}ms` } as CSSProperties}>
                                        <a href={`#${service.id}`} className={`group flex min-h-14 items-center justify-between gap-4 rounded-xl px-5 pt-1 text-xl font-black tracking-[-0.02em] transition-transform duration-300 ease-out-expo hover:translate-x-2 lg:hover:-rotate-1 md:min-h-[4.75rem] md:px-7 md:text-2xl ${signs[i].board}`}>
                                            <span className="leading-tight">{service.sign}</span>
                                            <Icon name="arrowDown" className="size-6 md:size-8" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </header>

                <div className="shell py-16 md:py-28">
                    {services.map(service => (
                        <section key={service.id} id={service.id} aria-labelledby={`${service.id}-title`} className="grid scroll-mt-20 gap-8 border-t-2 border-fg py-10 first:border-t-0 md:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
                            <div>
                                <h2 id={`${service.id}-title`} className="type-heading max-w-[14ch]">{service.title}</h2>
                                <p className="mt-6 inline-block rounded-lg bg-yellow px-3.5 pt-2 pb-1 text-base font-bold leading-tight">{service.tag}</p>
                            </div>
                            <div>
                                <p className="text-xl leading-normal md:text-2xl md:leading-normal">{service.description}</p>
                                <ul className="mt-7 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                                    {service.items.map(item => (
                                        <li key={item} className="flex gap-3 text-muted">
                                            <Icon name="check" className="mt-1 size-5 text-teal" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>
                    ))}
                </div>

                <section className="ground-teal overflow-clip">
                    <div className="shell py-20 md:py-32">
                        <h2 className="type-title mb-12 md:mb-20">How a project runs</h2>
                        <RouteSteps steps={steps} />
                        <dl className="mt-16 grid gap-x-8 md:mt-24 md:grid-cols-2 lg:grid-cols-4">
                            {terms.map(term => (
                                <div key={term.label} className="border-t border-rule py-5">
                                    <dt className="font-bold text-route">{term.label}</dt>
                                    <dd className="mt-1 max-w-md">{term.detail}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                <section className="ground-ink">
                    <div className="shell flex flex-col items-start gap-10 py-20 md:py-28 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <h2 className="type-title">Not sure what you need?</h2>
                            <p className="mt-6 text-xl text-muted">Let&apos;s talk through your project. No commitment, 30 minutes.</p>
                        </div>
                        <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn-solid shrink-0">
                            Book a 30-min call
                            <Icon name="calendar" />
                        </a>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
