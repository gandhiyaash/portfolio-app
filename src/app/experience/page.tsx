import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ClosingCta } from "@/components/ClosingCta";
import { WorkList } from "@/components/WorkList";

export const metadata: Metadata = {
    title: "Case studies | Yash Gandhi",
    description: "How I built Sipstr, an alcohol delivery marketplace, and the KAPS operations portal.",
    alternates: { canonical: "/experience" },
};

export default function CaseStudies() {
    return (
        <div className="min-h-screen bg-background selection:bg-primary/30">
            <Nav />
            <main>
                <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-20 pt-36 pb-24">
                    <h1 className="font-syne text-[clamp(2rem,6vw,4.5rem)] font-extrabold tight-tracked uppercase text-white mb-6">Case studies</h1>
                    <p className="font-body text-lg text-on-surface-variant max-w-2xl leading-relaxed mb-14">
                        Two products, what made them hard, and what I built in each.
                    </p>
                    <WorkList />
                </div>
                <ClosingCta />
            </main>
            <Footer />
        </div>
    );
}
