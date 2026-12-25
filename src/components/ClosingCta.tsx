import Link from "next/link";
import { CALENDLY } from "@/lib/links";
import { Icon } from "./Icon";

export const ClosingCta = () => (
    <section className="ground-ink overflow-clip">
        <div className="shell pt-24 pb-20 md:pt-36 md:pb-28">
            <h2 className="type-title max-w-[12ch]">Tell me what you&apos;re building</h2>
            <p className="mt-8 max-w-xl text-xl text-muted">
                A new product, or one that&apos;s already breaking. In 30 minutes I&apos;ll tell you how I&apos;d approach it and whether I&apos;m the right person.
            </p>
            <div className="relative mt-12 flex flex-col gap-4 sm:flex-row sm:items-center md:mt-20">
                {/* The line arrives from the edge of the window and ends at the call */}
                <div className="draw-x -ml-[50vw] hidden h-2.5 flex-1 bg-route sm:-mr-5 sm:block" aria-hidden="true" />
                <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                    Book a 30-min call
                    <Icon name="arrowRight" />
                </a>
                <Link href="/about#contact" className="btn btn-line">Send a message</Link>
            </div>
        </div>
    </section>
);
