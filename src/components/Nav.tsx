"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CONTACT_HIRING, CONTACT_PROJECT } from "@/lib/links";
import { Logo } from "./Logo";
import { ProfileLinks } from "./ProfileLinks";

const links = [
    { label: "Home", href: "/", covers: ["/"] },
    { label: "Consulting", href: "/consulting", covers: ["/consulting"] },
    { label: "Case studies", href: "/experience", covers: ["/experience", "/sipstr", "/kaps"] },
    { label: "About", href: "/about", covers: ["/about"] },
];

const subscribeToScroll = (onChange: () => void) => {
    window.addEventListener("scroll", onChange, { passive: true });
    return () => window.removeEventListener("scroll", onChange);
};

export const Nav = () => {
    const pathname = usePathname();
    const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 16, () => false);
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleRef = useRef<HTMLButtonElement>(null);
    // Client work starts from the consulting page; everywhere else the contact form opens on hiring.
    const contactHref = pathname === "/consulting" ? CONTACT_PROJECT : CONTACT_HIRING;
    const current = links.findIndex(link => link.covers.includes(pathname));

    useEffect(() => {
        if (!menuOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return;
            setMenuOpen(false);
            toggleRef.current?.focus();
        };
        document.body.classList.add("max-md:overflow-hidden");
        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.classList.remove("max-md:overflow-hidden");
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [menuOpen]);

    // At the top the bar takes on the page's own colour; once scrolled it becomes a solid strip.
    const pageTone = ["/", "/kaps"].includes(pathname) ? "text-[#f3faf7] [--fg:#f3faf7]" : "text-ink [--fg:#0d1b19]";
    const tone = scrolled && !menuOpen ? "ground-paper shadow-[0_1px_0_rgb(13_27_25/0.15)]" : menuOpen ? "text-ink [--fg:#0d1b19]" : pageTone;

    return (
        <>
            <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${tone}`}>
                <div className="shell flex h-16 items-center justify-between md:h-20">
                    <Link href="/" onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center gap-3 text-xl font-black tracking-[-0.03em] lg:text-2xl">
                        <Logo className="size-9 md:size-10" />
                        <span className="pt-1">Yash Gandhi</span>
                    </Link>

                    <nav aria-label="Main" className="hidden items-center gap-1 md:flex lg:gap-3">
                        {links.map((link, i) => (
                            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={`flex min-h-11 items-center px-2.5 pt-1 text-base lg:px-3 underline-offset-8 decoration-[3px] hover:underline ${i === current ? "font-bold underline" : ""}`}>
                                {link.label}
                            </Link>
                        ))}
                        <Link href={contactHref} className="btn ml-2 lg:ml-3 !min-h-11 bg-ink !px-5 text-base text-white hover:bg-teal">Contact</Link>
                    </nav>

                    <button ref={toggleRef} type="button" className="-mr-2 flex size-12 flex-col items-center justify-center gap-[7px] md:hidden" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(open => !open)}>
                        <span className={`h-1 w-7 rounded-full bg-current transition-transform duration-300 ${menuOpen ? "translate-y-[5.5px] rotate-45" : ""}`} />
                        <span className={`h-1 w-7 rounded-full bg-current transition-transform duration-300 ${menuOpen ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
                    </button>
                </div>
            </header>

            {/* Mobile menu: the pages are stops on a line */}
            <div id="mobile-menu" inert={!menuOpen} className={`ground-yellow fixed inset-0 z-40 flex flex-col overflow-y-auto transition-[transform,visibility] duration-500 ease-out-expo md:hidden ${menuOpen ? "visible" : "invisible -translate-y-full"}`}>
                <nav aria-label="Mobile" className="shell flex flex-1 flex-col pt-24 pb-8">
                    <div className="relative mb-10">
                        <div className="absolute top-8 bottom-8 left-[11px] w-2.5 bg-ink" aria-hidden="true" />
                        <ul>
                        {links.map((link, i) => (
                            <li key={link.href} className="relative">
                                <Link href={link.href} onClick={() => setMenuOpen(false)} aria-current={pathname === link.href ? "page" : undefined} className="flex min-h-16 items-center gap-5 text-4xl font-black tracking-[-0.04em]">
                                    <span className={`size-8 shrink-0 rounded-full border-[6px] border-ink ${i === current ? "bg-orange" : "bg-white"}`} aria-hidden="true" />
                                    <span className="pt-2">{link.label}</span>
                                </Link>
                            </li>
                        ))}
                        </ul>
                    </div>
                    <Link href={contactHref} onClick={() => setMenuOpen(false)} className="btn btn-solid mt-auto">Contact</Link>
                    <div className="mt-4 flex justify-center"><ProfileLinks /></div>
                </nav>
            </div>
        </>
    );
};
