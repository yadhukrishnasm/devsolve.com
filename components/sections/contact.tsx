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
      className="bg-surface text-ink"
      dividerClassName="hidden"
    >
      <Container className="max-w-7xl px-6 md:px-10">
        <SectionHeading
          title="Contact the Institute"
          description="For programme enquiries, institutional partnerships, and further information."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex items-start gap-5 py-4">
            <VillageHutIcon aria-hidden="true" className="h-auto w-14 shrink-0 text-brand sm:w-20 lg:w-24" />
            <div className="min-w-0">
              <p className="text-lg font-semibold">Registered Office</p>
              <p className="mt-2 wrap-anywhere text-lg leading-relaxed text-brand/80">
                {registeredOfficeAddress}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-5 py-4">
            <OralMessageIcon aria-hidden="true" className="h-auto w-14 shrink-0 text-brand sm:w-20 lg:w-24" />
            <div className="min-w-0">
              <p className="text-lg font-semibold">Email</p>
              <a
                href={contactEmailHref}
                className="mt-2 inline-block max-w-full wrap-anywhere text-xl text-brand underline underline-offset-4 hover:decoration-2"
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
