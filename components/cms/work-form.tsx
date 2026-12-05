import Link from "next/link";
import { saveWork } from "@/app/admin/actions";
import type { ContentKind, Work } from "@/lib/cms";
import { categories, contentSections, sectionOf } from "@/lib/content-model";
import { MAIN_AREAS } from "@/lib/content/main-areas";

const field = "mt-2 w-full rounded-sm border border-rule bg-surface px-4 py-3 text-base font-normal outline-none transition-colors placeholder:text-ink-muted focus:border-brand focus:ring-1 focus:ring-brand";

const copy: Record<ContentKind, { label: string; title: string; description: string }> = {
  work: {
    label: "work",
    title: "Work",
    description: "Showcase a project, consultancy assignment, research study, or completed training initiative.",
  },
  link: {
    label: "link",
    title: "Link",
    description: "An external website, report, download, or resource worth sharing.",
  },
  image: {
    label: "image",
    title: "Image",
    description: "A photograph or artwork for the public DevSolve gallery.",
  },
  programme: { label: "programme", title: "Programme", description: "Publish training, workshops, events, shows, and courses with clear dates and registration instructions." },
  resource: { label: "resource", title: "Resource", description: "Share a publication, announcement, podcast episode, video, or useful link." },
  career: { label: "opportunity", title: "Career", description: "Publish a job, internship, or consultancy opportunity with a clear application deadline." },
};

export function WorkForm({ work, error, kind = "work" }: { work?: Work | null; error?: string; kind?: ContentKind }) {
  const contentKind = work?.kind ?? kind;
  const details = copy[contentKind];
  const section = sectionOf(contentKind);
  const sectionInfo = contentSections.find((item) => item.kind === section)!;
  const sectionLink = `/admin?section=${section}`;

  return (
    <main className="min-h-screen bg-surface">
      <header className="border-b border-rule bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5 lg:px-10">
          <div className="flex items-center gap-3 text-sm">
            <Link href="/admin" className="font-bold text-brand">DevSolve CMS</Link>
            <span className="text-ink-muted">/</span>
            <Link href={sectionLink} className="font-semibold text-ink-muted hover:text-brand">{sectionInfo.label}</Link>
            <span className="text-ink-muted">/</span>
            <span className="font-semibold">{work ? "Edit" : "Create"}</span>
          </div>
          <Link href={sectionLink} className="rounded-sm border border-rule bg-surface px-4 py-2.5 text-sm font-semibold hover:border-brand">Cancel and return</Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10 lg:py-14">
        <div className="max-w-3xl">
          <p className="font-sans text-xs normal-case tracking-normal text-brand">{work ? `Editing ${details.label}` : `New ${details.label}`}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">{work ? work.title : `Create a new ${details.label}`}</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">{details.description}</p>
        </div>

        {error && <div role="alert" className="mt-8 border-l-4 border-brand bg-surface px-5 py-4 text-sm font-medium text-brand">{error}</div>}

        <form action={saveWork} className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_280px]" encType="multipart/form-data">
          {work && <input type="hidden" name="id" value={work.id} />}
          <input type="hidden" name="kind" value={contentKind} />

          <div className="space-y-6">
            <section className="border border-rule bg-surface p-6 md:p-8">
              <div className="border-b border-rule pb-5">
                <p className="font-sans text-xs normal-case tracking-normal text-brand">Step 1</p>
                <h2 className="mt-2 text-2xl font-bold">Basic information</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">Give visitors a clear reason to open and understand this content.</p>
              </div>
              <div className="mt-6 space-y-6">
                <label className="block text-sm font-bold">Category
                  <select name="category" className={field} defaultValue={work?.category ?? categories[section][0]}>
                    {categories[section].map((category) => <option key={category}>{category}</option>)}
                  </select>
                  {section === "resource" && <span className="mt-2 block font-normal leading-relaxed text-ink-muted">Choose Announcement for the homepage notice board, or Podcast for an episode in Listen & Watch.</span>}
                </label>
                {section === "work" && (
                  <label className="block text-sm font-bold">Main area of work
                    <span className="mt-1 block font-normal text-ink-muted">Connect this entry to the relevant homepage area.</span>
                    <select name="focus_area" className={field} defaultValue={work?.focus_area ?? ""}>
                      <option value="">Not assigned</option>
                      {MAIN_AREAS.map((area) => <option key={area.id} value={area.id}>{area.title}</option>)}
                    </select>
                  </label>
                )}
                <label className="block text-sm font-bold">
                  Title <span className="text-brand">*</span>
                  <span className="mt-1 block font-normal text-ink-muted">Use a short, descriptive name that makes sense out of context.</span>
                  <input className={field} name="title" defaultValue={work?.title} required maxLength={140} placeholder={contentKind === "work" ? "Community leadership programme" : contentKind === "link" ? "Kerala development resources" : "Workshop with local leaders"} />
                </label>
                <label className="block text-sm font-bold">
                  Page identifier <span className="text-brand">*</span>
                  <span className="mt-1 block font-normal text-ink-muted">Lowercase words separated by hyphens. Used for direct links.</span>
                  <div className="mt-2 flex rounded-sm border border-rule bg-surface focus-within:border-brand focus-within:ring-1 focus-within:ring-brand">
                    <span className="border-r border-rule bg-surface px-4 py-3 font-sans text-sm text-ink-muted">{sectionInfo.path}/</span>
                    <input className="min-w-0 flex-1 px-4 py-3 font-sans text-sm outline-none" name="slug" defaultValue={work?.slug} required maxLength={100} placeholder="community-leadership" pattern="[a-z0-9-]+" />
                  </div>
                </label>
                <label className="block text-sm font-bold">
                  Short summary <span className="text-brand">*</span>
                  <span className="mt-1 block font-normal text-ink-muted">A concise introduction shown prominently on the public page. Maximum 360 characters.</span>
                  <textarea className={field} name="summary" defaultValue={work?.summary} required rows={3} maxLength={360} placeholder="Explain what this is and why it matters." />
                </label>
              </div>
            </section>

            <section className="border border-rule bg-surface p-6 md:p-8">
              <div className="border-b border-rule pb-5">
                <p className="font-sans text-xs normal-case tracking-normal text-brand">Step 2</p>
                <h2 className="mt-2 text-2xl font-bold">Content and destination</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">Add the supporting detail and where visitors should go next.</p>
              </div>
              <div className="mt-6 space-y-6">
                <label className="block text-sm font-bold">
                  Detailed description
                  <span className="mt-1 block font-normal text-ink-muted">Optional supporting information. Paragraph breaks will be preserved.</span>
                  <textarea className={field} name="content" defaultValue={work?.content} rows={10} placeholder="Add context, outcomes, credits, or other useful details." />
                </label>
                <label className="block text-sm font-bold">
                  {section === "career" ? "Application URL" : section === "programme" ? "Registration / application URL" : contentKind === "link" ? <>Destination URL <span className="text-brand">*</span></> : "Related / destination URL"}
                  <span className="mt-1 block font-normal text-ink-muted">{section === "career" || section === "programme" ? "The application form visitors should use. Leave blank to direct them to Contact Us." : "Use the full URL. For podcasts, paste the episode’s Spotify, Apple Podcasts, or other listening link here, or add a YouTube video below."}</span>
                  <input className={field} name="external_url" type="url" defaultValue={work?.external_url ?? ""} placeholder="https://example.org/resource" required={contentKind === "link"} />
                </label>
                {(section === "work" || section === "resource" || section === "programme") && (
                  <label className="block text-sm font-bold">
                    YouTube video
                    <span className="mt-1 block font-normal text-ink-muted">Optional. Paste a complete YouTube or youtu.be URL.</span>
                    <input className={field} name="youtube_url" type="url" defaultValue={work?.youtube_id ? `https://youtu.be/${work.youtube_id}` : ""} placeholder="https://youtu.be/…" />
                  </label>
                )}
                <label className="block text-sm font-bold">Document / brochure URL
                  <span className="mt-1 block font-normal text-ink-muted">Optional public PDF or supporting document.</span>
                  <input className={field} name="document_url" type="url" defaultValue={work?.document_url ?? ""} placeholder="https://…" />
                </label>
                <label className="block text-sm font-bold">{section === "career" ? "Responsibilities and requirements" : "Contribution and outcomes"}
                  <textarea className={field} name="outcomes" rows={4} defaultValue={work?.outcomes} />
                </label>
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block text-sm font-bold">Location / online delivery
                    <input className={field} name="location" defaultValue={work?.location} />
                  </label>
                  {section === "work" ? <label className="block text-sm font-bold">Client / partner
                    <input className={field} name="client" defaultValue={work?.client} />
                  </label> : <label className="block text-sm font-bold">{section === "career" ? "Employment type / eligibility" : "Intended audience"}
                    <input className={field} name="audience" defaultValue={work?.audience} />
                  </label>}
                </div>
                {(section === "programme" || section === "career" || section === "resource") && (
                  <div className="grid gap-6 sm:grid-cols-3">
                    <label className="block text-sm font-bold">Start date<input type="date" name="start_date" className={field} defaultValue={work?.start_date ?? ""} /></label>
                    <label className="block text-sm font-bold">End date<input type="date" name="end_date" className={field} defaultValue={work?.end_date ?? ""} /></label>
                    <label className="block text-sm font-bold">Application deadline<input type="date" name="deadline" className={field} defaultValue={work?.deadline ?? ""} /></label>
                  </div>
                )}
                {section === "resource" && <p className="text-sm leading-relaxed text-ink-muted">For announcements, use End date to remove the notice from the homepage after that day. Dates are optional for other resources.</p>}
              </div>
            </section>

            <section className="border border-rule bg-surface p-6 md:p-8">
              <div className="border-b border-rule pb-5">
                <p className="font-sans text-xs normal-case tracking-normal text-brand">Step 3</p>
                <h2 className="mt-2 text-2xl font-bold">Image</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{contentKind === "image" ? "An image is required for gallery entries." : "Add an optional cover image to improve visual recognition."}</p>
              </div>
              {work?.image_url && (
                <div className="mt-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={work.image_url} alt={`Current image for ${work.title}`} className="max-h-72 w-full object-cover" />
                  <p className="mt-2 text-xs text-ink-muted">Current image. Uploading a new file will replace it.</p>
                </div>
              )}
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <label className="block text-sm font-bold">
                  Upload an image
                  <span className="mt-1 block font-normal text-ink-muted">JPG, PNG, WebP, or GIF. Maximum 5 MB.</span>
                  <input className={`${field} file:mr-3 file:border-0 file:bg-surface file:px-3 file:py-2 file:text-sm file:font-semibold`} name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" />
                </label>
                <label className="block text-sm font-bold">
                  Or use an image URL
                  <span className="mt-1 block font-normal text-ink-muted">Use a secure, publicly accessible image address.</span>
                  <input className={field} name="image_url" type="url" defaultValue={work?.image_url ?? ""} placeholder="https://…" />
                </label>
              </div>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-6">
            <section className="border border-rule bg-surface p-6">
              <h2 className="text-lg font-bold">Publishing</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">Choose whether this entry is public now or saved privately as a draft.</p>
              <label className="mt-5 flex cursor-pointer items-start gap-3 border border-rule bg-surface p-4">
                <input name="published" type="checkbox" defaultChecked={work?.published} className="mt-1 h-4 w-4 accent-brand" />
                <span><span className="block text-sm font-bold">Publish on website</span><span className="mt-1 block text-xs leading-relaxed text-ink-muted">Uncheck to keep this entry as a draft.</span></span>
              </label>
              <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">
                <input type="checkbox" name="featured" defaultChecked={work?.featured} className="mt-1 accent-brand" />
                <span><span className="font-bold">Feature on homepage</span><span className="mt-1 block text-xs text-ink-muted">Published entries can appear in homepage highlights.</span></span>
              </label>
              <label className="mt-5 block text-sm font-bold">Status
                <select className={field} name="status" defaultValue={work?.status ?? "Active"}>
                  {["Active", "Upcoming", "Open", "Completed", "Closed", "Cancelled"].map((status) => <option key={status}>{status}</option>)}
                </select>
              </label>
              <label className="mt-5 block text-sm font-bold">
                Display order
                <span className="mt-1 block font-normal text-ink-muted">Lower numbers appear first.</span>
                <input className={field} name="sort_order" type="number" defaultValue={work?.sort_order ?? 0} />
              </label>
            </section>

            <section className="border border-rule bg-surface p-6">
              <h2 className="text-sm font-bold normal-case tracking-normal text-ink-muted">Ready to save?</h2>
              <button className="mt-4 w-full rounded-sm bg-brand px-5 py-3 font-semibold text-surface transition-colors hover:bg-brand-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">{work ? `Save ${details.label}` : `Create ${details.label}`}</button>
              <button name="intent" value="preview" className="mt-3 w-full rounded-sm border border-rule px-5 py-3 text-sm font-semibold">Save and preview</button>
              <Link href={sectionLink} className="mt-3 block w-full rounded-sm border border-rule px-5 py-3 text-center text-sm font-semibold hover:border-brand">Cancel</Link>
              <p className="mt-4 text-xs leading-relaxed text-ink-muted">Required fields are marked with an asterisk. You can edit this entry again at any time.</p>
            </section>
          </aside>
        </form>
      </div>
    </main>
  );
}
