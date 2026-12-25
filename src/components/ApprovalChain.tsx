const levels = [
    { title: "Branch Head", note: "First review" },
    { title: "City Admin", note: "Second review" },
    { title: "Super Admin", note: "Final approval, by someone who approved no earlier level" },
];

/** The three-level driver KYC review in KAPS. */
export const ApprovalChain = () => (
    <figure className="border border-white/10 bg-surface-container-lowest rounded-xl p-6 md:p-8">
        <ol>
            {levels.map((level, i) => (
                <li key={level.title} className="relative flex gap-5 pb-8 last:pb-0">
                    {i < levels.length - 1 && <span className="absolute left-[17px] top-9 bottom-0 w-px bg-[#F7931A]/40" aria-hidden="true" />}
                    <span className="w-9 h-9 shrink-0 rounded-full border border-[#F7931A] flex items-center justify-center font-mono text-sm text-[#F7931A]">{i + 1}</span>
                    <div className="pt-1">
                        <p className="font-body font-semibold text-white">{level.title}</p>
                        <p className="font-body text-sm text-on-surface-variant">{level.note}</p>
                    </div>
                </li>
            ))}
        </ol>
        <figcaption className="mt-6 pt-5 border-t border-white/10 font-body text-sm text-on-surface-variant">
            Driver KYC in KAPS. No one can approve a driver alone.
        </figcaption>
    </figure>
);
