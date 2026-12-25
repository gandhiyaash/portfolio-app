"use client";

import { useState } from "react";
import { EMAIL } from "@/lib/links";
import { Icon } from "./Icon";
import { RouteSteps } from "./RouteSteps";

type FormState = "idle" | "sending" | "success" | "error";

const nextSteps = [
    { title: "Message received", detail: "Your message is in my inbox. I read every one personally. No automated replies." },
    { title: "30-minute call", detail: "I'll reach out within 24 hours to schedule a quick call to understand what you're building." },
    { title: "Clear plan + timeline", detail: "I give you a concrete scope and honest feedback before any commitment." },
    { title: "We start building", detail: "Once we're aligned, we move fast. No delays, no hand-holding required." },
];

const label = "mb-2 block text-base font-bold";

export const ContactForm = () => {
    const [state, setState] = useState<FormState>("idle");
    const [form, setForm] = useState({ name: "", email: "", budget: "", message: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setState("sending");

        try {
            const res = await fetch("https://formspree.io/f/maqaklwz", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(form),
            });
            if (res.ok) {
                setState("success");
                setForm({ name: "", email: "", budget: "", message: "" });
            } else {
                setState("error");
            }
        } catch {
            setState("error");
        }
    };

    if (state === "success") {
        return (
            <div role="status">
                <p className="flex items-start gap-3 rounded-xl bg-teal px-5 pt-5 pb-4 leading-snug font-bold text-white">
                    <Icon name="check" className="size-6" />
                    Message received. I&apos;ll get back to you within 24 hours.
                </p>
                <h3 className="type-heading mt-10 mb-8 !text-4xl">What happens next</h3>
                <RouteSteps steps={nextSteps} vertical headingLevel="h4" />
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid gap-6 md:grid-cols-2">
                <div>
                    <label htmlFor="contact-name" className={label}>Your name</label>
                    <input required id="contact-name" name="name" autoComplete="name" value={form.name} onChange={handleChange} placeholder="Jane Smith" className="field" />
                </div>
                <div>
                    <label htmlFor="contact-email" className={label}>Email address</label>
                    <input required type="email" id="contact-email" name="email" autoComplete="email" value={form.email} onChange={handleChange} placeholder="jane@company.com" className="field" />
                </div>
            </div>

            <div>
                <label htmlFor="contact-budget" className={label}>Project budget</label>
                <div className="relative">
                    <select id="contact-budget" name="budget" value={form.budget} onChange={handleChange} className="field appearance-none pr-12">
                        <option value="">Select a range...</option>
                        <option value="5k-15k">$5,000 – $15,000</option>
                        <option value="15k-30k">$15,000 – $30,000</option>
                        <option value="30k-60k">$30,000 – $60,000</option>
                        <option value="60k-plus">$60,000+</option>
                        <option value="retainer">Monthly retainer (let&apos;s discuss)</option>
                    </select>
                    <Icon name="arrowDown" className="pointer-events-none absolute top-4 right-4 size-5" />
                </div>
            </div>

            <div>
                <label htmlFor="contact-message" className={label}>Tell me about your project</label>
                <textarea required id="contact-message" name="message" value={form.message} onChange={handleChange} rows={5} placeholder="What are you building? What problem are you solving? What's your timeline?" className="field resize-y" />
            </div>

            {state === "error" && (
                <p role="alert" className="flex items-start gap-3 rounded-xl border-2 border-[#b3140b] bg-white px-5 pt-4 pb-3 leading-snug text-[#8f1009]">
                    <Icon name="alert" className="size-6" />
                    <span>Something went wrong. Email me directly at{" "}
                    <a href={`mailto:${EMAIL}`} className="font-bold wrap-anywhere underline">{EMAIL}</a></span>
                </p>
            )}

            <button type="submit" disabled={state === "sending"} className="btn btn-solid w-full disabled:cursor-not-allowed disabled:opacity-60">
                {state === "sending" ? "Sending..." : <>Send message<Icon name="arrowRight" /></>}
            </button>
        </form>
    );
};
