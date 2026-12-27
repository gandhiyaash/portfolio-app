import Link from "next/link";
import { CONTACT_HIRING, CONTACT_PROJECT } from "@/lib/links";
import { Icon } from "./Icon";
import { ProfileLinks } from "./ProfileLinks";

export const ClosingCta = () => (
    <section id="contact" className="ground-ink overflow-clip">
        <div className="shell pt-24 pb-20 md:pt-36 md:pb-28">
            <h2 className="type-title max-w-[14ch]">Hiring, or building something?</h2>
            <p className="mt-8 max-w-xl text-xl text-muted">
                Tell me about the role, or about the product you want to build or fix. I&apos;ll tell you honestly whether I&apos;m the right person.
            </p>
            <div className="relative mt-12 flex flex-col gap-4 sm:flex-row sm:items-center md:mt-20">
                {/* The line arrives from the edge of the window and ends at the buttons */}
                <div className="draw-x -ml-[50vw] hidden h-2.5 flex-1 bg-route sm:-mr-5 sm:block" aria-hidden="true" />
                <Link href={CONTACT_HIRING} className="btn btn-solid">
                    Talk about a role
                    <Icon name="arrowRight" />
                </Link>
                <Link href={CONTACT_PROJECT} className="btn btn-solid">
                    Discuss a project
                    <Icon name="arrowRight" />
                </Link>
            </div>
            <div className="mt-8 flex sm:justify-end"><ProfileLinks /></div>
        </div>
    </section>
);
