import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { ProfileLinks } from "@/components/ProfileLinks";
import { ResumeLink } from "@/components/ResumeLink";
import { CALENDLY, EMAIL } from "@/lib/links";

export const metadata: Metadata = {
    title: "Contact | Yash Gandhi",
    description: "Talk to Yash Gandhi about an engineering role, or about building or improving a software product.",
    alternates: { canonical: "/contact" },
};

export default function Contact() {
    return (
        <>
            <Nav />
            <main id="main" className="ground-orange">
                <div className="shell grid gap-12 pt-28 pb-20 md:pt-36 md:pb-32 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
                    <div>
                        <h1 className="type-title">Let’s talk</h1>
                        <p className="mt-7 max-w-lg text-xl leading-normal">
                            Hiring for your team, or planning a product? Send a message or book a call, whichever is easier.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                                Book a 30-min call
                                <Icon name="calendar" />
                            </a>
                            <ResumeLink />
                        </div>
                        <div className="mt-6">
                            <a href={`mailto:${EMAIL}`} className="text-link wrap-anywhere">{EMAIL}</a>
                            <ProfileLinks />
                        </div>
                    </div>
                    <div className="ground-paper rounded-3xl p-5 sm:p-8 md:p-11">
                        <ContactForm />
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
