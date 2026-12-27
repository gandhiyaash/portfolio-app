"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type ChangeEvent, type FormEvent, Suspense, useState } from "react";
import { EMAIL } from "@/lib/links";
import { Icon } from "./Icon";

type Topic = "hiring" | "project";
type FormState = "idle" | "sending" | "success" | "error";

const topics: { id: Topic; label: string }[] = [
    { id: "hiring", label: "Hiring" },
    { id: "project", label: "Project" },
];

const emptyForm = { name: "", email: "", company: "", role: "", budget: "", timeline: "", message: "" };
const label = "mb-2 block text-base font-bold";

const Optional = () => <span className="font-normal text-muted"> (optional)</span>;

interface FormProps {
    topic: Topic;
    onTopicChange: (topic: Topic) => void;
}

const Form = ({ topic, onTopicChange }: FormProps) => {
    const [state, setState] = useState<FormState>("idle");
    const [form, setForm] = useState(emptyForm);
    const hiring = topic === "hiring";

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setState("sending");
        const { name, email, company, message, role, budget, timeline } = form;

        try {
            const res = await fetch("https://formspree.io/f/maqaklwz", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    _subject: `${hiring ? "Hiring" : "Project"} enquiry from ${name}`,
                    enquiry: topic,
                    name, email, company, message,
                    ...(hiring ? { role } : { budget, timeline }),
                }),
            });
            if (!res.ok) throw new Error(`Formspree returned ${res.status}`);
            setState("success");
            setForm(emptyForm);
        } catch {
            setState("error");
        }
    };

    if (state === "success") {
        return (
            <div role="status" tabIndex={-1} ref={node => node?.focus()} className="outline-none">
                <p className="flex items-start gap-3 rounded-xl bg-teal px-5 pt-5 pb-4 leading-snug font-bold text-white">
                    <Icon name="check" className="size-6" />
                    Message sent. I read every one myself and will reply by email.
                </p>
                <p className="mt-8 text-muted">Meanwhile, you can see how I work in the case studies.</p>
                <div className="mt-2 flex flex-wrap gap-x-7">
                    <Link href="/kaps" className="text-link">KAPS</Link>
                    <Link href="/sipstr" className="text-link">Sipstr</Link>
                </div>
            </div>
        );
    }

    const field = (name: keyof typeof emptyForm) => ({ id: `contact-${name}`, name, value: form[name], onChange: handleChange, className: "field" });

    return (
        <form onSubmit={handleSubmit} className="grid gap-6">
            <fieldset>
                <legend className={label}>What is this about?</legend>
                <div className="grid grid-cols-2 gap-1.5 rounded-xl border-2 border-ink p-1.5">
                    {topics.map(({ id, label: text }) => (
                        <label key={id} className="flex min-h-11 cursor-pointer items-center justify-center rounded-lg pt-1 font-bold transition-colors hover:bg-ink/10 has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange">
                            <input type="radio" name="topic" value={id} checked={topic === id} onChange={() => onTopicChange(id)} className="sr-only" />
                            {text}
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="grid gap-6 md:grid-cols-2">
                <div>
                    <label htmlFor="contact-name" className={label}>Your name</label>
                    <input required autoComplete="name" {...field("name")} />
                </div>
                <div>
                    <label htmlFor="contact-email" className={label}>Email address</label>
                    <input required type="email" autoComplete="email" {...field("email")} />
                </div>
            </div>

            <div className={hiring ? "grid gap-6 md:grid-cols-2" : ""}>
                <div>
                    <label htmlFor="contact-company" className={label}>Company<Optional /></label>
                    <input autoComplete="organization" {...field("company")} />
                </div>
                {hiring && (
                    <div>
                        <label htmlFor="contact-role" className={label}>Role<Optional /></label>
                        <input {...field("role")} />
                    </div>
                )}
            </div>

            <div>
                <label htmlFor="contact-message" className={label}>{hiring ? "Tell me about the role" : "Tell me about your project"}</label>
                <textarea required rows={5} {...field("message")} placeholder={hiring ? "What would I work on? Where is the team based?" : "What are you building, or what needs fixing?"} className="field resize-y" />
            </div>

            {!hiring && (
                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <label htmlFor="contact-budget" className={label}>Budget<Optional /></label>
                        <input {...field("budget")} />
                    </div>
                    <div>
                        <label htmlFor="contact-timeline" className={label}>Timeline<Optional /></label>
                        <input {...field("timeline")} />
                    </div>
                </div>
            )}

            {state === "error" && (
                <p role="alert" className="flex items-start gap-3 rounded-xl border-2 border-[#b3140b] bg-white px-5 pt-4 pb-3 leading-snug text-[#8f1009]">
                    <Icon name="alert" className="size-6" />
                    <span>Your message wasn&apos;t sent. Try again, or email me at{" "}
                    <a href={`mailto:${EMAIL}`} className="font-bold wrap-anywhere underline">{EMAIL}</a></span>
                </p>
            )}

            <button type="submit" disabled={state === "sending"} className="btn btn-solid w-full disabled:cursor-not-allowed disabled:opacity-60">
                {state === "sending" ? "Sending..." : <>Send message<Icon name="arrowRight" /></>}
            </button>
        </form>
    );
};

/** The address decides which form shows, so a link can open either one: /contact?for=hiring */
const FormFromUrl = () => {
    const topic = useSearchParams().get("for") === "hiring" ? "hiring" : "project";
    return <Form topic={topic} onTopicChange={next => window.history.replaceState(null, "", `?for=${next}`)} />;
};

/** The project form is in the prerendered page, so nothing moves when the address is read. */
export const ContactForm = () => (
    <Suspense fallback={<Form topic="project" onTopicChange={() => {}} />}>
        <FormFromUrl />
    </Suspense>
);
