"use client";

import Image from "next/image";
import { useState } from "react";
import { kaps } from "@/lib/shots";
import { DeviceFrame } from "./Device";

const roles = [
    { name: "State Admin", area: "Maharashtra", partners: 12, shot: kaps.asState, notes: ["Sees partners in every city in the state", "Can block a partner", "Has the bookings list and the dashboard"] },
    { name: "City Admin", area: "Pune", partners: 7, shot: kaps.asCity, notes: ["Sees only Pune's partners", "Can't block a partner, so the button is gone", "Has the dashboard, but no bookings list"] },
    { name: "Branch Head", area: "North Branch", partners: 3, shot: kaps.asBranch, notes: ["Sees only the branch's own partners", "Can't block a partner", "Has the bookings list, but no dashboard"] },
];

/** The same page as three different admins, so the visitor can see access rules at work. */
export const RoleSwitch = () => {
    const [active, setActive] = useState(0);
    const role = roles[active];

    return (
        <section className="ground-yellow overflow-clip">
            <div className="shell py-20 md:py-28">
                <h2 className="rise type-title max-w-[15ch]">Same page, different admin</h2>
                <p className="mt-6 max-w-2xl text-xl leading-normal">Switch roles to see how the menu, the records and the actions change.</p>
                <div role="group" aria-label="Choose a role" className="mt-9 flex flex-wrap gap-2.5">
                    {roles.map((item, i) => (
                        <button key={item.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={`min-h-12 rounded-lg px-5 pt-1 text-lg font-bold transition-colors ${i === active ? "bg-ink text-white" : "shadow-[inset_0_0_0_2px_var(--rule)] hover:shadow-[inset_0_0_0_2px_var(--fg)]"}`}>
                            {item.name}
                        </button>
                    ))}
                </div>
                <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,2.6fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
                    <DeviceFrame kind="browser">
                        <div className="grid">
                            {roles.map((item, i) => (
                                <Image key={item.name} src={item.shot.src} alt={item.shot.alt} aria-hidden={i !== active} width={item.shot.width} height={item.shot.height} sizes="(min-width: 1024px) 64vw, 91vw" quality={90} className={`col-start-1 row-start-1 block h-auto w-full transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`} />
                            ))}
                        </div>
                    </DeviceFrame>
                    <div aria-live="polite">
                        <p className="font-bold">{role.name}, {role.area}</p>
                        <p className="type-title mt-2 !text-[clamp(3.5rem,7vw,6.5rem)]">{role.partners}</p>
                        <p>partners visible</p>
                        <ul className="mt-6">
                            {role.notes.map(note => <li key={note} className="border-t border-rule py-3.5">{note}</li>)}
                        </ul>
                    </div>
                </div>
                <p className="mt-12 max-w-2xl text-base">Sample data and an example setup. A Super Admin can change what each role may do.</p>
            </div>
        </section>
    );
};
