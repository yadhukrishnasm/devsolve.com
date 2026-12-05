import { OralMessageIcon, VillageHutIcon } from "@/components/icons";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionShell } from "@/components/ui/section-shell";
import {
  contactEmail,
  contactEmailHref,
  registeredOfficeAddress,
} from "@/lib/contact";

export default function Contact() {
  return (
    <SectionShell
      id="contact"
      className="border-t border-rule bg-surface-warm text-ink"
      dividerClassName="hidden"
    >
      <Container>
        <SectionHeading
          title="How Can We Be Contacted"
          description="Write to us or visit our registered office. We would be glad to hear from you."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex items-center gap-3 border border-brand/20 bg-surface p-4 lg:gap-5 lg:p-6">
            <VillageHutIcon aria-hidden="true" className="h-auto w-14 shrink-0 text-brand sm:w-20 lg:w-24" />
            <div className="min-w-0">
              <p className="text-lg font-semibold">Registered Office</p>
              <p className="mt-2 wrap-anywhere text-base leading-relaxed text-ink-soft">
                {registeredOfficeAddress}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 border border-brand/20 bg-surface p-4 lg:gap-5 lg:p-6">
            <OralMessageIcon aria-hidden="true" className="h-auto w-14 shrink-0 text-brand sm:w-20 lg:w-24" />
            <div className="min-w-0">
              <p className="text-lg font-semibold">Email</p>
              <a
                href={contactEmailHref}
                className="mt-2 inline-block max-w-full wrap-anywhere text-base text-brand underline underline-offset-4 hover:decoration-2"
              >
                {contactEmail}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
