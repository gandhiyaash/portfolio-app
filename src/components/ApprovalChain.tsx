import { RouteSteps } from "./RouteSteps";

const levels = [
    { title: "Branch Head", detail: "First review" },
    { title: "City Admin", detail: "Second review" },
    { title: "State Admin", detail: "Final approval, by someone who approved no earlier level" },
];

/** The three-level driver KYC review in KAPS. */
export const ApprovalChain = () => (
    <figure>
        <RouteSteps steps={levels} vertical />
        <figcaption className="mt-10 border-t border-rule pt-5 text-base text-muted">
            Driver KYC in KAPS. No one can approve a driver alone.
        </figcaption>
    </figure>
);
