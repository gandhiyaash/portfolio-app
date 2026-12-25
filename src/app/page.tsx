import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ClosingCta } from "@/components/ClosingCta";
import { ProductShots } from "@/components/ProductShots";
import { WorkList } from "@/components/WorkList";

export const metadata: Metadata = {
    title: "Yash Gandhi | Full-Stack Product Engineer",
    description: "I build web and mobile products end to end with React, React Native and Spring Boot. Work includes Sipstr, live on the App Store and Google Play.",
    alternates: { canonical: "/" },
};

const background = [
    { place: "Client products", role: "Lead engineer", detail: "Marketplaces, mobile apps and operations portals, from first commit to store release." },
    { place: "Barclays", role: "Backend / platform engineer", detail: "Data pipelines and reporting. Improved throughput and reliability by 30–50%." },
    { place: "Saint-Gobain INDEC", role: "Automation consultant", detail: "Bots across SAP, Excel and Outlook. 40% higher invoice-processing throughput." },
];

const steps = [
    { title: "Understand the problem", detail: "I learn your business, users and constraints before writing code." },
    { title: "Agree the scope", detail: "You get a clear scope, a realistic timeline and technology that fits your stage." },
    { title: "Build in the open", detail: "You see working progress every week, so changes happen early." },
    { title: "Hand over properly", detail: "Deployed, tested and documented, so your team can own it without me." },
];

const heading = "font-syne text-[clamp(1.375rem,7.4vw,1.875rem)] md:text-5xl font-extrabold tight-tracked text-white uppercase";

export default function Home() {
    return (
        <div className="min-h-screen bg-background selection:bg-primary/30">
            <Nav />
            <main>
                <section className="relative px-6 md:px-8 lg:px-20 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden hero-gradient">
                    <div className="absolute inset-0 canvas-grid opacity-20 pointer-events-none" />
                    <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
                        <div>
                            <h1 className="font-syne text-[clamp(1.65rem,8.2vw,2.5rem)] lg:text-[clamp(2.25rem,3.9vw,3.75rem)] font-extrabold tight-tracked text-white leading-[1.08] uppercase mb-7">
                                Web and mobile products, <span className="text-[#F7931A]">built end to end</span>
                            </h1>
                            <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-xl leading-relaxed mb-9">
                                I&apos;m Yash, a full-stack engineer with 5+ years of experience. I build with React, React Native and Spring Boot, and take products from first commit to the app stores.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link href="#work" className="bg-gradient-to-br from-[#F7931A] to-[#FFB874] text-[#4b2800] px-7 py-4 font-mono text-sm font-bold text-center hover:shadow-[0_0_24px_rgba(247,147,26,0.4)] transition-shadow">
                                    See my work
                                </Link>
                                <a href="https://calendly.com/letyashknow" target="_blank" rel="noopener noreferrer" className="border border-[#F7931A]/50 text-[#F7931A] px-7 py-4 font-mono text-sm font-bold text-center hover:bg-[#F7931A]/10 transition-colors">
                                    Book a 30-min call
                                </a>
                            </div>
                        </div>
                        <ProductShots shot="orders" eager />
                    </div>
                </section>

                <section id="work" className="scroll-mt-16 px-6 md:px-8 lg:px-20 pt-20 md:pt-28 bg-[#0A0A0A]">
                    <div className="max-w-7xl mx-auto">
                        <h2 className={`${heading} mb-12`}>Selected work</h2>
                        <WorkList />
                    </div>
                </section>

                <section className="px-6 md:px-8 lg:px-20 py-24 md:py-32 bg-[#0A0A0A]">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12">
                        <div>
                            <h2 className={`${heading} mb-6`}>Background</h2>
                            <Link href="/about" className="font-mono text-sm text-[#F7931A] underline underline-offset-4 hover:text-white transition-colors">More about me</Link>
                        </div>
                        <dl>
                            {background.map(item => (
                                <div key={item.place} className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-2 md:gap-8 py-6 border-t border-white/10 first:border-t-0 first:pt-0">
                                    <dt>
                                        <span className="block font-body text-lg font-semibold text-white">{item.place}</span>
                                        <span className="font-body text-sm text-on-surface-variant">{item.role}</span>
                                    </dt>
                                    <dd className="font-body text-on-surface-variant leading-relaxed">{item.detail}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                <section className="px-6 md:px-8 lg:px-20 py-24 md:py-32 border-t border-white/5">
                    <div className="max-w-7xl mx-auto">
                        <h2 className={`${heading} mb-14`}>How I work</h2>
                        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                            {steps.map((step, i) => (
                                <li key={step.title} className="border-t-2 border-[#F7931A] pt-5">
                                    <span className="font-mono text-sm text-[#F7931A]">{i + 1}</span>
                                    <h3 className="font-body text-lg font-semibold text-white mt-2 mb-2">{step.title}</h3>
                                    <p className="font-body text-on-surface-variant leading-relaxed">{step.detail}</p>
                                </li>
                            ))}
                        </ol>
                        <Link href="/services" className="inline-block mt-14 font-mono text-sm text-[#F7931A] underline underline-offset-4 hover:text-white transition-colors">See services, including fractional CTO</Link>
                    </div>
                </section>

                <ClosingCta />
            </main>
            <Footer />
        </div>
    );
}
