import Link from "next/link";
import type { Work } from "@/lib/cms";
import { contentPath, isClosed } from "@/lib/content-model";

export function CareerCard({ item }: { item: Work }) {
  const closed = isClosed(item);
  const status = ["Cancelled", "Completed", "Closed"].includes(item.status)
    ? item.status : closed ? "Closed" : item.status;
  const posted = new Date(item.created_at);
  return (
    <article className="rounded-sm border border-brand/20 p-5 md:p-6">
      <h3 className="text-2xl font-semibold leading-snug tracking-tight">
        <Link href={contentPath(item)} className="underline decoration-brand/30 underline-offset-4 hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">{item.title}</Link>
      </h3>
      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-base text-neutral-600">
        <p>{[item.category, item.location].filter(Boolean).join(" · ")}</p>
        <p className="font-medium text-brand">Status: {status}</p>
      </div>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-600">{item.summary}</p>
      <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-3 border-t border-brand/15 pt-4 text-base">
        <div>
          <dt className="inline text-neutral-600">Posted </dt>
          <dd className="inline font-medium"><time dateTime={item.created_at}>{new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(posted)}</time></dd>
        </div>
        {item.deadline && <div>
          <dt className="inline text-neutral-600">Application deadline </dt>
          <dd className="inline font-medium"><time dateTime={item.deadline}>{new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(`${item.deadline}T12:00:00Z`))}</time></dd>
        </div>}
      </dl>
    </article>
  );
}
