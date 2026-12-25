import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { CALENDLY } from "@/lib/links";
import type { Metadata } from "next";
import type { CSSProperties } from "react";

export const metadata: Metadata = {
    title: "Services — Yash Gandhi | Full-Stack Engineer",
    alternates: { canonical: "/services" },
    description: "MVP development, dashboards, web & mobile apps, real-time systems, and fractional CTO. Enterprise-grade reliability at startup speed.",
};

const services = [
    {
        id: "mvp",
        title: "MVP Development",
        sign: "MVP Development",
        description: "From idea to production-ready in 6–\u206012 weeks. Built to scale from day one, not something you'll need to rebuild in 3 months.",
        items: ["Scoping & architecture planning", "React / Next.js frontend", "Spring Boot or Node.js backend", "AWS deployment & CI/CD"],
        tag: "6–12 weeks"
    },
    {
        id: "dashboards",
        title: "Dashboards & Internal Tools",
        sign: "Dashboards & Internal Tools",
        description: "Replace spreadsheets and manual chaos with a dashboard your team actually uses. Cut hours of weekly admin without adding headcount.",
        items: ["Data visualisation & reporting", "Role-based access & permissions", "Real-time data updates", "Integrations with existing tools"],
        tag: "2–6 weeks"
    },
    {
        id: "apps",
        title: "Web & Mobile Apps (React + React Native)",
        sign: "Web & Mobile Apps",
        description: "Responsive web apps, and iOS and Android apps from one React Native codebase. Built so your team can maintain them.",
        items: ["React / Next.js development", "React Native (Expo)", "Cross-platform mobile apps", "TypeScript & modern stack", "Performance optimisation", "SEO & Core Web Vitals"],
        tag: "Flexible"
    },
    {
        id: "real-time",
        title: "Real-Time Systems",
        sign: "Real-Time Systems",
        description: "WebSocket queues, live feeds, real-time notifications. Built for traffic spikes, load-tested before launch, not just in local dev.",
        items: ["WebSocket & Socket.io", "Redis pub/sub & queues", "Scalable event-driven design", "Load-tested before launch"],
        tag: "Speciality"
    },
    {
        id: "fixing",
        title: "Fixing Existing Products",
        sign: "Fixing Existing Products",
        description: "Slow load times, broken features, growing tech debt. I get up to speed fast and fix what's blocking your growth.",
        items: ["Performance audit & fixes", "Bug fixing & refactoring", "Scalability improvements", "Code quality uplift"],
        tag: "Flexible"
    },
    {
        id: "fractional-cto",
        title: "Fractional CTO / Tech Lead",
        sign: "Fractional CTO / Tech Lead",
        description: "Senior technical ownership without the full-time cost. Architecture decisions, code reviews, and a clear path forward.",
        items: ["Architecture & stack decisions", "Engineering team mentorship", "Vendor & tech evaluation", "Monthly retainer available"],
        tag: "Ongoing"
    }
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

export default function Services() {
    return (
        <>
            <Nav />
            <main id="main">
                <header className="ground-yellow overflow-hidden">
                    <div className="shell grid gap-12 pt-28 pb-14 md:pt-36 lg:min-h-[min(100svh,60rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-0">
                        <div className="lg:pb-20">
                            <h1 className="type-title lg:!text-[clamp(5rem,8vw,9rem)]">What I can help you with</h1>
                            <p className="mt-7 max-w-lg text-xl leading-normal">
                                End-to-end engineering for startups and scale-ups. From idea to production-ready, or fixing what&apos;s already breaking.
                            </p>
                        </div>
                        <nav aria-label="Services" className="relative flex flex-col justify-end lg:pb-16">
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

                <section className="ground-ink">
                    <div className="shell flex flex-col items-start gap-10 py-20 md:py-28 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <h2 className="type-title">Not sure what you need?</h2>
                            <p className="mt-6 text-xl text-muted">Let&apos;s talk through your project. No commitment, 30 minutes.</p>
                        </div>
                        <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn-solid shrink-0">
                            Book a discovery call
                            <Icon name="calendar" />
                        </a>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
