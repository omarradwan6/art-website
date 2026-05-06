import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Omar Radwan.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 sm:px-10 sm:py-28">
      <header className="mb-20 space-y-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
          Get in touch
        </p>
        <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
          Contact
        </h1>
        <p className="max-w-prose pt-2 text-base leading-relaxed text-muted">
          For inquiries about availability, prints, or exhibitions, please send
          a message below.
        </p>
      </header>
      <ContactForm />
    </div>
  );
}
