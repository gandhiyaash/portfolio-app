import Link from "next/link";
import type { Metadata } from "next";
import { AudiencePaths } from "@/components/AudiencePaths";
import { ClosingCta } from "@/components/ClosingCta";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { KapsStage } from "@/components/KapsStage";
import { MagnifiedDevice } from "@/components/MagnifiedDevice";
import { Nav } from "@/components/Nav";
import { ProfileLinks } from "@/components/ProfileLinks";
import { ResumeLink } from "@/components/ResumeLink";
import { RouteSteps } from "@/components/RouteSteps";
import { KapsLinks, StoreLinks } from "@/components/ProjectLinks";
import { kaps, sipstr } from "@/lib/shots";

export const metadata: Metadata = {
    title: "Yash Gandhi | Product Engineer, Backend Systems",
    description: "Product engineer specialising in backend systems, with 5+ years of experience. I take web and mobile products from architecture to release.",
    alternates: { canonical: "/" },
};

const sipstrPoints = [
    "Built four apps: customer, in-store tablet, driver and marketing site.",
    "Customer app of about 40 screens, with Stripe payments, saved cards and an age-verification gate.",
    "Store tablet app with a live order queue and an alarm that rings until staff respond.",
];

const kapsPoints = [
    "Built the React admin portal from an empty repository as its main engineer: 30+ modules.",
    "Wrote the approval engine behind three-level driver KYC.",
    "Made admin access follow each person's assigned area.",
];

const areas = [
    {
        title: "Product engineering",
        detail: "Complete products, from the screens people use to the systems behind them. I built Sipstr's customer, store and driver apps.",
        tools: "React, React Native, Next.js, TypeScript",
    },
    {
        title: "Backend systems",
        detail: "APIs, data models and workflows that stay correct when two things happen at once. On KAPS, that means approvals, access control and payment checks.",
        tools: "Java, Spring Boot, PostgreSQL, Redis, REST APIs",
    },
    {
        title: "Data and automation",
        detail: "Moving data and removing manual steps: a trade data migration to AWS at Barclays, and office automation at Saint-Gobain INDEC.",
        tools: "Python, AWS S3, Glue, Athena, Parquet",
    },
];

const background = [
    { place: "Client products", role: "Consultant", detail: "KAPS, an operations platform, and Sipstr, a delivery marketplace with apps in both stores." },
    { place: "Barclays", role: "Backend / platform engineer", detail: "Migrating trade data to AWS with Python, S3, Glue and Athena." },
    { place: "Saint-Gobain INDEC", role: "Automation consultant", detail: "Bots across SAP, Excel and Outlook, including invoice processing." },
];

const steps = [
    { title: "Understand the problem", detail: "I learn your business, users and constraints before writing code." },
    { title: "Agree the scope", detail: "You get a clear scope, a realistic timeline and technology that fits your stage." },
    { title: "Build in the open", detail: "You see working progress every week, so changes happen early." },
    { title: "Hand over properly", detail: "Deployed, tested and documented, so your team can own it without me." },
];

export default function Home() {
    return (
        <>
            <Nav />
            <main id="main">
                {/* On wide screens the height leaves room for the devices below the headline */}
                <section className="ground-teal relative flex flex-col overflow-hidden lg:min-h-[min(23rem+37vw,71rem)]">
                    <div className="shell pt-20 md:pt-28">
                        <h1 className="type-hero type-hero-long relative z-10">
                            Product Engineer specialising <br className="hidden lg:block" />
                            in Backend Systems
                        </h1>
                        <div className="relative z-10 mt-5 lg:mt-10 lg:mb-14 lg:w-[30%]">
                            <p className="mb-3 max-w-2xl text-xl leading-snug font-bold lg:text-2xl lg:leading-snug">I turn business problems into <span className="whitespace-nowrap">end-to-end</span> working systems.</p>
                            <p className="max-w-2xl leading-normal lg:text-xl lg:leading-normal">
                                I&apos;m Yash Gandhi, based in Bangalore, with 5+ years across product engineering, backend and data. I take products from architecture to release.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-2.5 lg:mt-8 lg:gap-3">
                                <a href="#work" className="btn btn-solid whitespace-nowrap">
                                    Explore my work
                                    <Icon name="arrowDown" />
                                </a>
                                <ResumeLink className="whitespace-nowrap" />
                            </div>
                            <div className="mt-3">
                                <ProfileLinks />
                            </div>
                        </div>
                    </div>
                    <KapsStage />
                </section>

                <AudiencePaths />

                <section id="work" className="scroll-mt-16 md:scroll-mt-20" aria-labelledby="work-heading">
                    <h2 id="work-heading" className="shell type-sub pt-16 pb-10 md:pt-24 md:pb-14">Selected work</h2>

                    <article className="ground-teal overflow-clip">
                        <div className="shell pt-20 pb-20 md:pt-32 md:pb-28">
                            <div className="grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-20">
                                <h3 className="text-[clamp(5rem,14vw,14rem)] leading-[0.8] font-black tracking-[-0.06em]">KAPS</h3>
                                <div className="max-w-2xl">
                                    <p className="mb-3 font-bold text-route">Backend and operations</p>
                                    <p className="type-sub !font-bold">The operations portal for an on-demand platform covering goods transport, cabs, cranes, drivers and handyman services.</p>
                                </div>
                            </div>
                            <figure className="mt-14 md:mt-20">
                                <div className="lay-flat max-md:w-[175%] lg:mx-auto lg:w-[86%]">
                                    <MagnifiedDevice
                                        kind="browser"
                                        shot={kaps.coverage}
                                        sizes="(min-width: 1024px) 78vw, (min-width: 768px) 92vw, 165vw"
                                        region={{ x: 555, y: 336, width: 545, height: 84 }}
                                        detailClassName="-bottom-[9%] left-[2%] w-[50%] md:-bottom-[7%] md:left-auto md:-right-[2%] md:w-[52%]"
                                        detailSizes="(min-width: 768px) 170vw, 330vw"
                                    />
                                </div>
                                <figcaption className="mt-20 text-base text-muted md:mt-14 lg:ml-[7%]">City setup in the admin portal, shown with sample data</figcaption>
                            </figure>
                            <ul className="mt-12 grid gap-x-12 md:mt-20 md:grid-cols-3">
                                {kapsPoints.map(point => <li key={point} className="border-t border-rule py-5">{point}</li>)}
                            </ul>
                            <div className="mt-8 flex flex-col items-start gap-4">
                                <Link href="/kaps" className="btn btn-solid">
                                    Read the KAPS case study
                                    <Icon name="arrowRight" />
                                </Link>
                                <KapsLinks />
                            </div>
                        </div>
                    </article>

                    <article className="shell grid gap-12 overflow-x-clip pt-24 pb-24 md:pt-36 md:pb-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:items-center lg:gap-20">
                        <div>
                            <h3 className="text-[clamp(5rem,14vw,14rem)] leading-[0.85] font-black tracking-[-0.06em]">Sipstr</h3>
                            <p className="mt-3 font-bold md:mt-5">A whole product, live on the App Store and Google Play</p>
                            <p className="type-sub mt-6 !font-bold">An alcohol delivery marketplace connecting customers, stores, drivers and admins.</p>
                            <ul className="mt-6">
                                {sipstrPoints.map(point => <li key={point} className="border-t border-rule py-4 text-muted">{point}</li>)}
                            </ul>
                            <div className="mt-4 flex flex-col items-start gap-4">
                                <Link href="/sipstr" className="btn btn-solid">
                                    Read the Sipstr case study
                                    <Icon name="arrowRight" />
                                </Link>
                                <StoreLinks />
                            </div>
                        </div>
                        <div className="lay-flat max-lg:order-first max-lg:mt-4 max-lg:mb-16 lg:-mr-[14vw]">
                            <div className="w-[150%] sm:w-full">
                                <MagnifiedDevice
                                    kind="tablet"
                                    shot={sipstr.substitute}
                                    sizes="(min-width: 1024px) 65vw, (min-width: 640px) 90vw, 135vw"
                                    region={{ x: 10, y: 548, width: 640, height: 136 }}
                                    detailClassName="-bottom-[24%] left-[3%] w-[60%] sm:-bottom-[17%] sm:left-[34%] sm:w-[46%] lg:left-[33%] lg:w-[44%]"
                                    detailSizes="(min-width: 640px) 90vw, 180vw"
                                />
                            </div>
                        </div>
                    </article>
                </section>

                <section className="ground-ink">
                    <div className="shell py-20 md:py-32">
                        <h2 className="type-title mb-12 md:mb-20">What I work on</h2>
                        <div className="grid gap-10 md:grid-cols-3 md:gap-10 lg:gap-16">
                            {areas.map(area => (
                                <div key={area.title} className="rise border-t-[6px] border-route pt-6">
                                    <h3 className="type-sub">{area.title}</h3>
                                    <p className="mt-4 text-muted">{area.detail}</p>
                                    <p className="mt-4 text-base font-bold">{area.tools}</p>
                                </div>
                            ))}
                        </div>
                        <p className="mt-12 max-w-2xl md:mt-16">
                            <span className="font-bold text-route">Where I&apos;m heading: </span>
                            AI features inside products like these. It&apos;s an area I&apos;m exploring, and I&apos;ll add a case study when there&apos;s real work to show.
                        </p>
                    </div>
                </section>

                <section className="shell py-24 md:py-36">
                    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 md:mb-16">
                        <h2 className="type-title">Experience</h2>
                        <Link href="/about" className="text-link">More about me</Link>
                    </div>
                    <dl>
                        {background.map(item => (
                            <div key={item.place} className="rise grid gap-3 border-t-2 border-fg py-7 md:grid-cols-[1.4fr_1fr] md:items-baseline md:gap-12 md:py-9">
                                <dt>
                                    <span className="type-heading block">{item.place}</span>
                                    <span className="mt-2 block font-bold">{item.role}</span>
                                </dt>
                                <dd className="max-w-lg text-muted">{item.detail}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className="ground-yellow overflow-clip">
                    <div className="shell py-20 md:py-32">
                        <h2 className="font-bold">How I work</h2>
                        <figure className="rise mt-5 mb-14 md:mb-24">
                            <blockquote className="type-title max-w-[16ch]">“Simplicity is prerequisite for reliability.”</blockquote>
                            <figcaption className="mt-5 font-bold">Edsger W. Dijkstra, computer scientist</figcaption>
                            <p className="mt-8 max-w-2xl text-xl leading-normal">I start with the problem, choose the simplest design that solves it, and test the parts that would hurt most if they failed.</p>
                        </figure>
                        <RouteSteps steps={steps} />
                        <Link href="/consulting" className="text-link mt-14 md:mt-20">See consulting</Link>
                    </div>
                </section>

                <ClosingCta />
            </main>
            <Footer />
        </>
    );
}
