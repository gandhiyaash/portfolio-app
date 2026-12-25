export interface Story {
    title: string;
    problem: string;
    solution: string;
    proof: string;
}

const parts = [
    { key: "problem", label: "Problem" },
    { key: "solution", label: "What I did" },
    { key: "proof", label: "How I know it works" },
] as const;

/** Engineering problems told as problem, solution and evidence. */
export const ProblemStories = ({ title, intro, stories }: { title: string; intro: string; stories: Story[] }) => (
    <section className="shell pt-20 md:pt-32">
        <h2 className="type-heading">{title}</h2>
        <p className="mt-5 mb-12 max-w-2xl text-xl leading-normal text-muted md:mb-16">{intro}</p>
        {stories.map(story => (
            <article key={story.title} className="rise border-t-2 border-fg py-9 md:py-12">
                <h3 className="type-sub max-w-3xl md:!text-[2.25rem]">{story.title}</h3>
                <dl className="mt-6 grid gap-6 md:mt-8 md:grid-cols-3 md:gap-10">
                    {parts.map(({ key, label }) => (
                        <div key={key} className={key === "proof" ? "border-l-[6px] border-route pl-5" : ""}>
                            <dt className="mb-1.5 font-bold">{label}</dt>
                            <dd className={key === "proof" ? "" : "text-muted"}>{story[key]}</dd>
                        </div>
                    ))}
                </dl>
            </article>
        ))}
    </section>
);
