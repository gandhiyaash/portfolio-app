import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CareerMap } from "@/components/CareerMap";
import { ClosingCta } from "@/components/ClosingCta";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About | Yash Gandhi",
    description: "Product engineer specialising in backend systems, based in Bangalore. Previously at Barclays and Saint-Gobain INDEC, now building client products.",
    alternates: { canonical: "/about" },
};

const stack = [
    { category: "Frontend", items: ["React 19", "Next.js", "TypeScript", "Redux Toolkit", "Zustand", "React Query / RTK Query", "Tailwind CSS", "MUI", "shadcn/ui"] },
    { category: "Mobile", items: ["React Native", "Expo"] },
    { category: "Backend", items: ["Java 21 / Spring Boot", "Python", "Node.js", "REST APIs", "WebSockets"] },
    { category: "Data", items: ["PostgreSQL", "PostGIS", "Redis", "Supabase"] },
    { category: "Infrastructure", items: ["AWS", "Docker", "CI/CD", "Vercel"] },
    { category: "Payments & Integrations", items: ["Stripe", "Firebase", "Google Maps", "Razorpay"] },
    { category: "Testing", items: ["JUnit", "Testcontainers"] },
    { category: "Automation", items: ["RPA (Automation Anywhere)", "Data pipelines"] },
];

const timeline = [
    {
        role: "Consultant",
        company: "KAPS",
        dates: "Jan 2026 – Present",
        description: "A multi-city on-demand platform, in client testing. Main engineer on the operations admin portal (40+ pages) and contributor on the backend, where I designed and wrote the driver approval engine, built the shared area check, and made payouts and payment messages safe to repeat.",
    },
    {
        role: "Consultant",
        company: "Sipstr",
        dates: "Jun 2025 – Present",
        description: "An alcohol delivery marketplace. Led frontend and mobile, built four apps (customer, in-store tablet, driver, marketing site) and contributed to the vendor and admin portals and the backend.",
    },
    {
        role: "Backend / Platform Engineer",
        company: "Barclays",
        dates: "Jun 2023 – May 2025",
        description: "Worked in a team migrating trade data from a legacy database to AWS S3. Co-wrote the Python scripts that sorted trades by business rules, keeping some on-premises and sending the rest to S3 as Parquet files. Used a job scheduler to run the jobs, and AWS Glue and Athena to test the migrated data.",
    },
    {
        role: "Robotic Process Automation Consultant",
        company: "Saint-Gobain INDEC",
        dates: "Feb 2019 – Jun 2020",
        description: "Built bots across Web, SAP, Excel and Outlook automation, including invoice processing. Migrated automation workflows from Automation Anywhere v10 to v11 across production bots.",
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
                            I&apos;m a product engineer specialising in backend systems, based in Bangalore, with 5+ years across product engineering, backend, data and automation.
                        </p>
                    </div>
                    <CareerMap />
                    <div className="shell grid gap-6 pb-20 text-muted md:grid-cols-3 md:gap-12 md:pb-32">
                        <p>
                            I started in automation at Saint-Gobain INDEC, then worked on data pipelines at Barclays, where reliability came first. Since then I&apos;ve built client products as a consultant, from architecture to release.
                        </p>
                        <p>
                            That work includes a four-sided delivery marketplace with apps for customers, stores and drivers, and the operations portal for a multi-city transport platform.
                        </p>
                        <p>
                            I have an MS in Computer Science from Stevens Institute of Technology (2021 – 2022) and a BE in Information Technology from the University of Mumbai (2014 – 2018).
                        </p>
                    </div>
                </header>

                <section className="ground-teal">
                    <div className="shell py-20 md:py-32">
                        <h2 className="type-title mb-12 md:mb-20">Experience</h2>
                        {timeline.map(item => (
                            <article key={item.company} className="rise grid gap-5 border-t-2 border-rule py-9 md:grid-cols-2 md:gap-14 md:py-12">
                                <div>
                                    <h3 className="type-heading">{item.company}</h3>
                                    <p className="mt-3 font-bold text-route">{item.role}</p>
                                    <p className="text-muted">{item.dates}</p>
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

                <ClosingCta />
            </main>
            <Footer />
        </>
    );
}
