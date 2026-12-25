import { Icon } from "./Icon";

const links = [
    { label: "App Store", href: "https://apps.apple.com/us/app/sipstr/id6754295423" },
    { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.sipstr.customer" },
    { label: "sipstr.com", href: "https://sipstr.com" },
];

export const StoreLinks = () => (
    <ul className="flex flex-wrap gap-x-7">
        {links.map(link => (
            <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-link">
                    {link.label}
                    <Icon name="external" className="size-4" />
                </a>
            </li>
        ))}
    </ul>
);
