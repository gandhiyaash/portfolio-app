import Link from "next/link";

export const ClosingCta = () => (
    <section className="py-24 md:py-32 px-6 md:px-8 lg:px-20 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:items-end">
            <div>
                <h2 className="font-syne text-3xl md:text-5xl font-extrabold tight-tracked text-white uppercase mb-5">Tell me what you&apos;re building</h2>
                <p className="font-body text-lg text-on-surface-variant max-w-xl leading-relaxed">
                    A new product, or one that&apos;s already breaking. In 30 minutes I&apos;ll tell you how I&apos;d approach it and whether I&apos;m the right person.
                </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://calendly.com/letyashknow" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-br from-[#F7931A] to-[#FFB874] text-[#4b2800] px-7 py-4 font-mono text-sm font-bold text-center">
                    Book a 30-min call
                </a>
                <Link href="/about#contact" className="border border-[#F7931A]/50 text-[#F7931A] px-7 py-4 font-mono text-sm font-bold text-center hover:bg-[#F7931A]/10 transition-colors">
                    Send a message
                </Link>
            </div>
        </div>
    </section>
);
