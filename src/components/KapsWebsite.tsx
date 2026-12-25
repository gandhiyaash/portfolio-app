import { kapsSite } from "@/lib/shots";
import { Device } from "./Device";
import { ExpandableShot } from "./ExpandableShot";

/** What KAPS offers, shown through its public website. */
export const KapsWebsite = () => (
    <section className="shell overflow-x-clip pt-12 pb-24 md:pt-20 md:pb-36">
        <div className="grid gap-6 border-t-2 border-fg pt-10 md:pt-14 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 className="rise type-title max-w-[11ch]">What KAPS does</h2>
            <p className="max-w-xl text-xl leading-normal text-muted">
                KAPS is for people and businesses that need a vehicle on demand. Its website introduces goods delivery, from a two-wheeler for documents to a truck for bulk loads. I built the site to the client&apos;s design.
            </p>
        </div>
        <div className="mt-12 grid gap-14 md:mt-16 md:grid-cols-[minmax(0,3.6fr)_minmax(0,1fr)] md:items-end md:gap-10 lg:gap-16">
            <ExpandableShot kind="browser" shot={kapsSite.home} sizes="(min-width: 768px) 70vw, 91vw" />
            <figure className="mx-auto w-[62%] max-w-72 md:w-full">
                <Device kind="phone" shot={kapsSite.mobile} sizes="(min-width: 768px) 20vw, 62vw" />
                <figcaption className="mt-6 text-base font-bold md:text-lg">{kapsSite.mobile.caption}</figcaption>
            </figure>
        </div>
        <p className="mt-10 text-base text-muted">The website is built and not yet online.</p>
    </section>
);
