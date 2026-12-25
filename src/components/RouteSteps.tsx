interface RouteStepsProps {
    steps: { title: string; detail: string }[];
    /** Stacked at every width, for narrow columns. */
    vertical?: boolean;
    headingLevel?: "h3" | "h4";
}

/** Ordered steps drawn as stops on a line. The line draws and the stops fill as the page scrolls; on wide screens a marker rides along. */
export const RouteSteps = ({ steps, vertical = false, headingLevel: Heading = "h3" }: RouteStepsProps) => (
    <div className="relative">
        {!vertical && (
            <>
                <div className="absolute top-[9px] left-0 hidden h-2.5 w-[100vw] bg-route lg:block" aria-hidden="true" />
                <div className="ride-x absolute inset-x-0 top-0 z-10 hidden lg:block" aria-hidden="true">
                    <span className="block size-7 rounded-full border-[6px] border-fg bg-route" />
                </div>
            </>
        )}
        <ol className={`relative grid gap-10 ${vertical ? "" : "lg:grid-cols-4 lg:gap-8"}`}>
            {steps.map((step, i) => (
                <li key={step.title} className={`relative pl-14 ${vertical ? "" : "lg:pt-16 lg:pl-0"}`}>
                    {i < steps.length - 1 && <span className={`draw-y absolute top-3 -bottom-13 left-[9px] w-2.5 bg-route ${vertical ? "" : "lg:hidden"}`} aria-hidden="true" />}
                    <span className={`stop-fill absolute top-0 left-0 size-7 rounded-full border-[6px] border-fg bg-ground ${vertical ? "" : "lg:![animation:none]"}`} aria-hidden="true" />
                    <Heading className="type-sub mb-2 pt-0.5">{step.title}</Heading>
                    <p className="max-w-md text-muted">{step.detail}</p>
                </li>
            ))}
        </ol>
    </div>
);
