import Link from "next/link";
import { deleteWork, logout } from "./actions";
import { getAllWorks } from "@/lib/cms";
import { getSupabaseConfig } from "@/lib/supabase/config";

export const metadata = { title: "Content manager" };

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  if (!getSupabaseConfig()) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-20">
        <h1 className="text-4xl font-bold">CMS setup required</h1>
        <p className="mt-5 text-ink-soft">Add the Supabase environment variables and run the included migration. See the CMS setup section in README.md.</p>
      </main>
    );
  }

  const [works, params] = await Promise.all([getAllWorks(), searchParams]);
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-12">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-6">
        <div>
          <Link href="/" className="text-sm font-semibold text-brand">DevSolve</Link>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">Content manager</h1>
        </div>
        <div className="flex gap-3">
          <Link href="/works" className="border border-rule px-4 py-2 text-sm font-semibold">View site</Link>
          <form action={logout}><button className="border border-rule px-4 py-2 text-sm font-semibold">Sign out</button></form>
        </div>
      </header>

      {params.success && <p className="mt-6 border border-green-700 bg-green-50 p-3 text-sm text-green-800">{params.success}</p>}
      {params.error && <p className="mt-6 border border-brand bg-brand-10 p-3 text-sm text-brand">{params.error}</p>}

      <div className="mt-10 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Works</h2>
          <p className="mt-1 text-sm text-ink-muted">Projects, publications, stories, and videos.</p>
        </div>
        <Link href="/admin/works/new" className="bg-brand px-5 py-3 text-sm font-semibold text-white">Add work</Link>
      </div>

      <div className="mt-6 divide-y divide-rule border-y border-rule">
        {works.length ? works.map((work) => (
          <div key={work.id} className="flex flex-wrap items-center justify-between gap-4 py-5">
            <div>
              <p className="font-semibold">{work.title}</p>
              <p className="mt-1 text-sm text-ink-muted">/{work.slug} · {work.published ? "Published" : "Draft"}</p>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/works/${work.id}`} className="border border-rule px-4 py-2 text-sm font-semibold">Edit</Link>
              <form action={deleteWork}>
                <input type="hidden" name="id" value={work.id} />
                <button className="border border-brand px-4 py-2 text-sm font-semibold text-brand">Delete</button>
              </form>
            </div>
          </div>
        )) : <p className="py-8 text-ink-muted">No work has been added yet.</p>}
      </div>
    </main>
  );
}
