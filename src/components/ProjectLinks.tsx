import { Icon } from "./Icon";

interface ExternalLink {
    label: string;
    href: string;
}

const sipstrLinks: ExternalLink[] = [
    { label: "App Store", href: "https://apps.apple.com/us/app/sipstr/id6754295423" },
    { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.sipstr.customer" },
    { label: "sipstr.com", href: "https://sipstr.com" },
];

/** Set to true once www.kaps9.in is online. Then remove the "not yet online" line in KapsWebsite. */
const KAPS_SITE_IS_LIVE = false;

const kapsLinks: ExternalLink[] = [{ label: "KAPS website", href: "https://www.kaps9.in" }];

const LinkList = ({ links }: { links: ExternalLink[] }) => (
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

export const StoreLinks = () => <LinkList links={sipstrLinks} />;

export const KapsLinks = () => KAPS_SITE_IS_LIVE && <LinkList links={kapsLinks} />;
