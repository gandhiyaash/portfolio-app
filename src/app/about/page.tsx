import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import * as motion from "framer-motion/client";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About — Yash Gandhi | Full-Stack Engineer",
    description: "Full-stack product engineer in Mumbai. Previously at Barclays and Saint-Gobain INDEC, now building client products end to end.",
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
        year: "",
        role: "Lead Engineer",
        company: "Client Work",
        description: "Led engineering on client platforms in on-demand delivery and logistics. Sipstr: built four production apps (customer, in-store tablet, driver, marketing site) and major vendor/admin portal features for a real-time, 4-sided alcohol delivery marketplace. KAPS Admin: designed and built the operations admin portal (30+ modules) for a multi-city on-demand platform.",
        highlight: true,
    },
    {
        year: "",
        role: "Backend / Platform Engineer",
        company: "Barclays",
        description: "Owned and contributed to data pipeline and reporting systems in a large-scale financial environment. Improved pipeline throughput and reliability by 30-50% through query optimisation, infrastructure improvements and more resilient service design. Built Dockerised services with automated CI/CD under strict security, compliance and distributed-systems standards.",
        highlight: false,
    },
    {
        year: "",
        role: "Robotic Process Automation Consultant",
        company: "Saint-Gobain INDEC",
        description: "Built bots across Web, SAP, Excel and Outlook automation, with a 50% improvement in process agility and a 40% throughput gain on invoice processing. Migrated automation workflows from Automation Anywhere v10 to v11 across production bots.",
        highlight: false,
    },
];

export default function About() {
    return (
        <div className="min-h-screen bg-background overflow-x-hidden selection:bg-primary/30">
            <Nav />
            <div className="fixed inset-0 canvas-grid opacity-20 pointer-events-none"></div>

            <main className="relative z-20 w-full max-w-5xl mx-auto px-6 md:px-12 pt-32 pb-24">

                {/* Header */}
                <motion.header
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-24"
                >
                    <h1 className="font-syne text-[clamp(2.25rem,12vw,3rem)] md:text-7xl font-extrabold tracking-tighter uppercase text-white mb-8">
                        About Me
                    </h1>
                    <div className="max-w-2xl">
                        <div className="space-y-6">
                            <p className="font-body text-lg text-on-surface-variant leading-relaxed border-l-2 border-[#F7931A] pl-6">
                                I&apos;m a full-stack product engineer in Mumbai with 5+ years of experience building and shipping production systems.
                            </p>
                            <p className="font-body text-base text-on-surface-variant leading-relaxed">
                                I started in automation at Saint-Gobain INDEC, then worked on data pipelines at Barclays, where reliability came first. Since then I&apos;ve led engineering on client products built from zero.
                            </p>
                            <p className="font-body text-base text-on-surface-variant leading-relaxed">
                                That work includes a four-sided delivery marketplace with apps for customers, stores and drivers, and the operations portal for a multi-city transport platform.
                            </p>
                            <p className="font-body text-base text-on-surface-variant leading-relaxed">
                                I have an MS in Computer Science from Stevens Institute of Technology and a BE in Information Technology from the University of Mumbai.
                            </p>
                        </div>
                    </div>
                </motion.header>

                {/* Experience Timeline */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-24"
                >
                    <h2 className="font-syne text-[clamp(1.375rem,7.4vw,1.875rem)] md:text-4xl font-extrabold uppercase text-white mb-12">Experience</h2>

                    <div className="space-y-6">
                        {timeline.map((item) => (
                            <div key={item.role} className={`glass p-8 border-l-2 ${item.highlight ? 'border-[#F7931A]' : 'border-white/10'}`}>
                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                                    <div>
                                        <h3 className="font-syne text-xl font-bold uppercase text-white">{item.role}</h3>
                                        <span className="font-mono text-sm text-[#F7931A]">{item.company}</span>
                                    </div>
                                    {item.year && <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 whitespace-nowrap">{item.year}</span>}
                                </div>
                                <p className="font-body text-base text-on-surface-variant leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </motion.section>

                {/* Tech Stack */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-24"
                >
                    <h2 className="font-syne text-[clamp(1.375rem,7.4vw,1.875rem)] md:text-4xl font-extrabold uppercase text-white mb-12">Tech Stack</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {stack.map((group) => (
                            <div key={group.category} className="glass p-6">
                                <span className="font-mono text-[10px] uppercase tracking-widest text-[#F7931A] font-bold block mb-4">{group.category}</span>
                                <div className="flex flex-wrap gap-2">
                                    {group.items.map(item => (
                                        <span key={item} className="font-mono text-[11px] px-3 py-1.5 bg-surface-variant text-white/80 uppercase tracking-wide">{item}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.section>

                {/* Contact Form */}
                <motion.section
                    id="contact"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="scroll-mt-24"
                >
                    <div className="mb-10">
                        <h2 className="font-syne text-[clamp(1.375rem,7.4vw,1.875rem)] md:text-4xl font-extrabold uppercase text-white mb-4">Start a project</h2>
                        <p className="font-body text-lg text-on-surface-variant max-w-lg leading-relaxed">
                            Tell me what you&apos;re building and where it&apos;s breaking. I&apos;ll tell you exactly how I can help.
                        </p>
                    </div>

                    <div id="contact-form" className="glass p-5 sm:p-8 md:p-12">
                        <ContactForm />
                    </div>
                </motion.section>
            </main>

            <Footer />
        </div>
    );
}
