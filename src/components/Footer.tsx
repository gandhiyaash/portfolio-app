import { EMAIL } from "@/lib/links";
import { Logo } from "./Logo";

const links = [
    { label: "Email", href: `mailto:${EMAIL}` },
    { label: "LinkedIn", href: "https://linkedin.com/in/gandhiyash24" },
    { label: "GitHub", href: "https://github.com/gandhiyaash" },
    { label: "X", href: "https://x.com/__yashgandhi__" },
];

export const Footer = () => (
    <footer className="ground-ink">
        <div className="shell flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
            <div className="flex items-center gap-3">
                <Logo className="size-9" />
                <p className="pt-1 text-base text-muted">©2026 Yash Gandhi</p>
            </div>
            <ul className="-mx-3 flex flex-wrap">
                {links.map(link => (
                    <li key={link.label}>
                        <a href={link.href} {...(link.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className="flex min-h-11 min-w-11 items-center justify-center px-3 text-base font-bold underline-offset-8 decoration-[3px] decoration-route hover:underline">
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    </footer>
);
