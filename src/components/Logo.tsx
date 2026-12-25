/** A Y drawn as a route map: two lines meet at a stop and carry on as one. Keep in step with app/icon.svg. */
export const Logo = ({ className = "" }: { className?: string }) => (
    <svg viewBox="0 0 48 48" className={`logo ${className}`} aria-hidden="true">
        <rect width="48" height="48" rx="11" fill="#0d1b19" />
        <g fill="none" strokeWidth="7.5" strokeLinejoin="round">
            <path className="logo-line" pathLength="1" d="M36 8v4.5L24 24.5" stroke="#ffc22e" />
            <path className="logo-line" pathLength="1" d="M12 8v4.5l12 12V41" stroke="#ff5a0a" />
        </g>
        <circle cx="24" cy="24.5" r="5.75" fill="#0d1b19" stroke="#fff" strokeWidth="4" />
    </svg>
);
