import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { CareerMap } from "@/components/CareerMap";
import { Icon } from "@/components/Icon";
import { CALENDLY, EMAIL } from "@/lib/links";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About — Yash Gandhi | Full-Stack Engineer",
    description: "Full-stack product engineer in Bangalore. Previously at Barclays and Saint-Gobain INDEC, now building client products end to end.",
    alternates: { canonical: "/about" },
};

const stack = [
    { category: "Frontend", items: ["React 19", "Next.js", "TypeScript", "Redux Toolkit", "Zustand", "React Query / RTK Query", "Tailwind CSS", "MUI", "shadcn/ui"] },
    { category: "Mobile", items: ["React Native", "Expo"] },
    { category: "Backend", items: ["Java 21 / Spring Boot", "Node.js", "Socket.io", "REST APIs", "WebSockets"] },
    { category: "Data", items: ["PostgreSQL", "PostGIS", "Redis", "Supabase"] },
    { category: "Infrastructure", items: ["AWS", "Docker", "CI/CD", "Vercel"] },
    { category: "Payments & Integrations", items: ["Stripe", "Firebase", "Google Maps", "Razorpay"] },
    { category: "Automation", items: ["RPA (Automation Anywhere)", "Data pipelines"] },
];

const timeline = [
    {
        role: "Lead Engineer",
        company: "Client Work",
        description: "Led engineering on client platforms in on-demand delivery and logistics. Sipstr: built four production apps (customer, in-store tablet, driver, marketing site) and major vendor/admin portal features for a real-time, 4-sided alcohol delivery marketplace. KAPS Admin: designed and built the operations admin portal (30+ modules) for a multi-city on-demand platform.",
    },
    {
        role: "Backend / Platform Engineer",
        company: "Barclays",
        description: "Owned and contributed to data pipeline and reporting systems in a large-scale financial environment. Improved pipeline throughput and reliability by 30-50% through query optimisation, infrastructure improvements and more resilient service design. Built Dockerised services with automated CI/CD under strict security, compliance and distributed-systems standards.",
    },
    {
        role: "Robotic Process Automation Consultant",
        company: "Saint-Gobain INDEC",
        description: "Built bots across Web, SAP, Excel and Outlook automation, with a 50% improvement in process agility and a 40% throughput gain on invoice processing. Migrated automation workflows from Automation Anywhere v10 to v11 across production bots.",
    },
];

export default function About() {
    return (
        <>
            <Nav />
            <main id="main">
                <header className="overflow-hidden">
                    <div className="shell pt-28 md:pt-36">
                        <h1 className="type-title">About me</h1>
                        <p className="mt-8 max-w-[26ch] text-[clamp(1.625rem,3.3vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-pretty md:mt-12 lg:max-w-[34ch]">
                            I&apos;m a full-stack product engineer in Bangalore with 5+ years of experience building and shipping production systems.
                        </p>
                    </div>
                    <CareerMap />
                    <div className="shell grid gap-6 pb-20 text-muted md:grid-cols-3 md:gap-12 md:pb-32">
                        <p>
                            I started in automation at Saint-Gobain INDEC, then worked on data pipelines at Barclays, where reliability came first. Since then I&apos;ve led engineering on client products built from zero.
                        </p>
                        <p>
                            That work includes a four-sided delivery marketplace with apps for customers, stores and drivers, and the operations portal for a multi-city transport platform.
                        </p>
                        <p>
                            I have an MS in Computer Science from Stevens Institute of Technology and a BE in Information Technology from the University of Mumbai.
                        </p>
                    </div>
                </header>

                <section className="ground-teal">
                    <div className="shell py-20 md:py-32">
                        <h2 className="type-title mb-12 md:mb-20">Experience</h2>
                        {timeline.map(item => (
                            <article key={item.role} className="rise grid gap-5 border-t-2 border-rule py-9 md:grid-cols-2 md:gap-14 md:py-12">
                                <div>
                                    <h3 className="type-heading">{item.company}</h3>
                                    <p className="mt-3 font-bold text-route">{item.role}</p>
                                </div>
                                <p className="max-w-2xl text-muted">{item.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="shell py-20 md:py-32">
                    <h2 className="type-title mb-12 md:mb-20">Tech stack</h2>
                    <dl>
                        {stack.map(group => (
                            <div key={group.category} className="rise grid gap-2 border-t border-rule py-6 md:grid-cols-[1fr_2.6fr] md:gap-12 md:py-7">
                                <dt className="pt-1 font-bold text-muted">{group.category}</dt>
                                <dd>
                                    <ul className="flex flex-wrap gap-x-7 gap-y-1.5 text-[clamp(1.25rem,2.1vw,2rem)] leading-tight font-black tracking-[-0.025em]">
                                        {group.items.map(item => <li key={item}>{item}</li>)}
                                    </ul>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section id="contact" className="ground-orange scroll-mt-16">
                    <div className="shell grid gap-12 py-20 md:py-32 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
                        <div>
                            <h2 className="type-title">Start a project</h2>
                            <p className="mt-7 max-w-lg text-xl leading-normal">
                                Tell me what you&apos;re building and where it&apos;s breaking. I&apos;ll tell you exactly how I can help.
                            </p>
                            <div className="mt-8 flex flex-col items-start gap-4">
                                <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn-solid max-sm:!px-4 max-sm:text-base">
                                    Book a free 30-min discovery call
                                    <Icon name="calendar" />
                                </a>
                                <a href={`mailto:${EMAIL}`} className="text-link">{EMAIL}</a>
                            </div>
                        </div>
                        <div id="contact-form" className="ground-paper scroll-mt-24 rounded-3xl p-5 sm:p-8 md:p-11">
                            <ContactForm />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
