import Link from "next/link";
import { logout } from "./actions";
import { DeleteContentButton } from "@/components/cms/delete-content-button";
import { getAllWorks, type ContentKind } from "@/lib/cms";
import { getSupabaseConfig } from "@/lib/supabase/config";

export const metadata = { title: "Content Dashboard" };

const sections: { kind: ContentKind; label: string; singular: string; description: string }[] = [
  { kind: "work", label: "Works", singular: "work", description: "Publish projects, programmes, publications, stories, and videos." },
  { kind: "link", label: "Links", singular: "link", description: "Share useful websites, downloads, reports, and external resources." },
  { kind: "image", label: "Images", singular: "image", description: "Build the public gallery with photographs, artwork, and captions." },
];

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; success?: string; section?: string }>;
}) {
  if (!getSupabaseConfig()) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-20">
        <p className="font-mono text-sm uppercase tracking-widest text-brand">DevSolve CMS</p>
        <h1 className="mt-4 text-4xl font-bold">Complete your CMS setup</h1>
        <p className="mt-5 leading-relaxed text-ink-soft">Connect Supabase and run the database migrations before opening the content dashboard. The setup steps are documented in README.md.</p>
      </main>
    );
  }

  const [items, params] = await Promise.all([getAllWorks(), searchParams]);
  const section: ContentKind = params.section === "link" || params.section === "image"
    ? params.section
    : "work";
  const active = sections.find((item) => item.kind === section)!;
  const visibleItems = items.filter((item) => item.kind === section);
  const published = items.filter((item) => item.published).length;
  const drafts = items.length - published;

  return (
    <main className="min-h-screen bg-[#f5f1e8]">
      <header className="border-b border-rule bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-5 lg:px-10">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-xl font-bold tracking-tight text-brand">DevSolve</Link>
            <span className="h-6 w-px bg-rule" aria-hidden="true" />
            <span className="text-sm font-semibold text-ink-muted">Content Management</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/works" target="_blank" className="rounded-sm border border-rule bg-white px-4 py-2.5 text-sm font-semibold transition-colors hover:border-brand">View published page ↗</Link>
            <form action={logout}>
              <button className="rounded-sm px-4 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:bg-surface-warm hover:text-ink">Sign out</button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">Administration</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Content dashboard</h1>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink-muted">Create, review, and publish everything that appears on DevSolve’s Work & Resources page.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {sections.map((item) => (
              <Link key={item.kind} href={`/admin/works/new?type=${item.kind}`} className={item.kind === "work" ? "rounded-sm bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-90" : "rounded-sm border border-rule bg-white px-4 py-3 text-sm font-semibold hover:border-brand"}>
                + Add {item.singular}
              </Link>
            ))}
          </div>
        </div>

        {params.success && <div role="status" className="mt-8 border-l-4 border-green-700 bg-green-50 px-5 py-4 text-sm font-medium text-green-900">{params.success}</div>}
        {params.error && <div role="alert" className="mt-8 border-l-4 border-brand bg-brand-10 px-5 py-4 text-sm font-medium text-brand">{params.error}</div>}

        <section className="mt-10 grid gap-4 sm:grid-cols-3" aria-label="Content summary">
          <div className="border border-rule bg-white p-6"><p className="text-sm font-semibold text-ink-muted">Total content</p><p className="mt-3 text-4xl font-bold tracking-tight">{items.length}</p><p className="mt-2 text-sm text-ink-muted">Across all sections</p></div>
          <div className="border border-rule bg-white p-6"><p className="text-sm font-semibold text-ink-muted">Published</p><p className="mt-3 text-4xl font-bold tracking-tight text-green-800">{published}</p><p className="mt-2 text-sm text-ink-muted">Visible on the website</p></div>
          <div className="border border-rule bg-white p-6"><p className="text-sm font-semibold text-ink-muted">Drafts</p><p className="mt-3 text-4xl font-bold tracking-tight text-amber-700">{drafts}</p><p className="mt-2 text-sm text-ink-muted">Not yet public</p></div>
        </section>

        <section className="mt-10 overflow-hidden border border-rule bg-white">
          <nav className="grid border-b border-rule sm:grid-cols-3" aria-label="Content sections">
            {sections.map((item) => {
              const count = items.filter((entry) => entry.kind === item.kind).length;
              const selected = section === item.kind;
              return (
                <Link key={item.kind} href={`/admin?section=${item.kind}`} aria-current={selected ? "page" : undefined} className={`border-b-2 px-6 py-5 transition-colors sm:border-b-0 sm:border-r sm:last:border-r-0 ${selected ? "border-brand bg-brand-10" : "border-transparent hover:bg-surface"}`}>
                  <span className="flex items-center justify-between gap-4"><span className="font-bold">{item.label}</span><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${selected ? "bg-brand text-white" : "bg-surface-warm text-ink-muted"}`}>{count}</span></span>
                  <span className="mt-2 block text-sm leading-relaxed text-ink-muted">{item.description}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule px-6 py-5">
            <div><h2 className="text-2xl font-bold">Manage {active.label.toLowerCase()}</h2><p className="mt-1 text-sm text-ink-muted">{visibleItems.length} {visibleItems.length === 1 ? "entry" : "entries"} in this section</p></div>
            <Link href={`/admin/works/new?type=${section}`} className="rounded-sm bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-90">Add a new {active.singular}</Link>
          </div>

          {visibleItems.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead className="bg-surface text-xs uppercase tracking-wider text-ink-muted">
                  <tr><th className="px-6 py-4 font-semibold">Content</th><th className="px-4 py-4 font-semibold">Status</th><th className="px-4 py-4 font-semibold">Order</th><th className="px-4 py-4 font-semibold">Last updated</th><th className="px-6 py-4 text-right font-semibold">Actions</th></tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {visibleItems.map((item) => (
                    <tr key={item.id} className="transition-colors hover:bg-[#fcfaf5]">
                      <td className="px-6 py-5"><p className="font-bold text-ink">{item.title}</p><p className="mt-1 max-w-md truncate text-sm text-ink-muted">{item.summary}</p><p className="mt-1 font-mono text-xs text-ink-muted">/{item.slug}</p></td>
                      <td className="px-4 py-5"><span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${item.published ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>{item.published ? "Published" : "Draft"}</span></td>
                      <td className="px-4 py-5 text-sm font-medium text-ink-muted">{item.sort_order}</td>
                      <td className="px-4 py-5 text-sm text-ink-muted">{formatDate(item.updated_at)}</td>
                      <td className="px-6 py-5"><div className="flex items-center justify-end gap-1"><Link href={`/admin/works/${item.id}`} className="rounded-sm border border-rule px-4 py-2 text-sm font-semibold transition-colors hover:border-brand hover:text-brand">Edit</Link><DeleteContentButton id={item.id} title={item.title} /></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="px-6 py-16 text-center">
              <p className="text-xl font-bold">No {active.label.toLowerCase()} yet</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">{active.description} Create the first entry when you are ready.</p>
              <Link href={`/admin/works/new?type=${section}`} className="mt-6 inline-block rounded-sm bg-brand px-5 py-3 text-sm font-semibold text-white">Add your first {active.singular}</Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
