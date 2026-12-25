import { kaps, SAMPLE_DATA_NOTE } from "@/lib/shots";
import { ExpandableShot } from "./ExpandableShot";

const groups = [
    {
        title: "Set up a city",
        detail: "Open a city one PIN code at a time, or draw a zone on the map and switch bookings on or off inside it.",
        shots: [kaps.coverage],
    },
    {
        title: "Decide who can do what",
        detail: "Each role has its own permissions and the areas it may cover. Each person then gets a role and an area.",
        shots: [kaps.roleRules, kaps.users],
    },
    {
        title: "Run the day",
        detail: "Find any booking, see who is waiting for approval, and check why a partner was blocked and by whom.",
        shots: [kaps.bookings, kaps.queue, kaps.blocked],
    },
    {
        title: "Trace what changed",
        detail: "Search admin activity by date, action or result, and export it.",
        shots: [kaps.audit],
    },
];

/** The admin portal, grouped by the job each screen does. */
export const PortalTour = () => (
    <section className="shell py-20 md:py-32">
        <h2 className="rise type-title max-w-[14ch]">A tour of the portal</h2>
        <p className="mt-6 text-base text-muted">{SAMPLE_DATA_NOTE} Select a screen to see it full size.</p>
        {groups.map(group => (
            <div key={group.title} className="mt-14 grid gap-8 border-t-2 border-fg pt-8 md:mt-20 md:pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <h3 className="type-sub md:!text-[2.25rem]">{group.title}</h3>
                    <p className="mt-4 max-w-md text-muted">{group.detail}</p>
                </div>
                <div className={`grid gap-x-8 gap-y-12 ${group.shots.length > 1 ? "md:grid-cols-2" : ""}`}>
                    {group.shots.map((shot, i) => (
                        <div key={shot.src} className={group.shots.length === 3 && i === 0 ? "md:col-span-2" : ""}>
                            <ExpandableShot kind="browser" shot={shot} sizes="(min-width: 1024px) 60vw, 91vw" note={SAMPLE_DATA_NOTE} />
                        </div>
                    ))}
                </div>
            </div>
        ))}
    </section>
);
