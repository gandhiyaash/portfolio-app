import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = { title: "Page not found | Yash Gandhi" };

export default function NotFound() {
    return (
        <>
            <Nav />
            <main id="main" className="shell pt-28 pb-24 md:pt-40 md:pb-40">
                <h1 className="type-title">Page not found</h1>
                <p className="mt-7 max-w-lg text-xl leading-normal text-muted">This address doesn&apos;t match a page here. It may have moved, or the link may have a typo.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <Link href="/" className="btn btn-solid">
                        Go to the homepage
                        <Icon name="arrowRight" />
                    </Link>
                    <Link href="/experience" className="btn btn-line">See case studies</Link>
                </div>
            </main>
            <Footer />
        </>
    );
}
