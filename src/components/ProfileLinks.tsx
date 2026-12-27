import { GITHUB, LINKEDIN } from "@/lib/links";
import { Icon } from "./Icon";

const profiles = [
    { label: "LinkedIn", href: LINKEDIN },
    { label: "GitHub", href: GITHUB },
];

export const ProfileLinks = () => (
    <ul className="flex flex-wrap gap-x-7">
        {profiles.map(profile => (
            <li key={profile.href}>
                <a href={profile.href} target="_blank" rel="noopener noreferrer" className="text-link">
                    {profile.label}
                    <Icon name="external" className="size-4" />
                </a>
            </li>
        ))}
    </ul>
);
