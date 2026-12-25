const links = [
    { label: "App Store", href: "https://apps.apple.com/us/app/sipstr/id6754295423" },
    { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.sipstr.customer" },
    { label: "sipstr.com", href: "https://sipstr.com" },
];

export const StoreLinks = () => (
    <ul className="flex flex-wrap gap-3">
        {links.map(link => (
            <li key={link.href}>
                <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 font-mono text-xs text-white hover:border-[#F7931A] hover:text-[#F7931A] transition-colors"
                >
                    {link.label}
                    <span className="material-symbols-outlined !text-sm" aria-hidden="true">open_in_new</span>
                </a>
            </li>
        ))}
    </ul>
);
