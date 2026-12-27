import { RESUME } from "@/lib/links";
import { Icon } from "./Icon";

/** Renders nothing until an approved resume is set in lib/links. */
export const ResumeLink = ({ className = "" }: { className?: string }) => RESUME && (
    <a href={RESUME} download className={`btn btn-line ${className}`}>
        Download resume
        <Icon name="arrowDown" />
    </a>
);
