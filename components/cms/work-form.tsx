import Link from "next/link";
import { saveWork } from "@/app/admin/actions";
import type { Work } from "@/lib/cms";

const field = "mt-2 w-full border border-rule bg-white px-4 py-3 font-normal outline-none focus:border-brand";

export function WorkForm({ work, error }: { work?: Work | null; error?: string }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link href="/admin" className="text-sm font-semibold text-brand">← Content manager</Link>
      <h1 className="mt-6 text-4xl font-bold tracking-tight">{work ? "Edit work" : "Add work"}</h1>
      {error && <p className="mt-6 border border-brand bg-brand-10 p-3 text-sm text-brand">{error}</p>}
      <form action={saveWork} className="mt-8 space-y-6" encType="multipart/form-data">
        {work && <input type="hidden" name="id" value={work.id} />}
        <label className="block text-sm font-semibold">Title<input className={field} name="title" defaultValue={work?.title} required maxLength={140} /></label>
        <label className="block text-sm font-semibold">Slug<input className={field} name="slug" defaultValue={work?.slug} required maxLength={100} placeholder="my-project" pattern="[a-z0-9-]+" /></label>
        <label className="block text-sm font-semibold">Short summary<textarea className={field} name="summary" defaultValue={work?.summary} required rows={3} maxLength={360} /></label>
        <label className="block text-sm font-semibold">Full content<textarea className={field} name="content" defaultValue={work?.content} required rows={12} /></label>
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block text-sm font-semibold">Image upload<input className={field} name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" /></label>
          <label className="block text-sm font-semibold">Or image URL<input className={field} name="image_url" type="url" defaultValue={work?.image_url ?? ""} placeholder="https://…" /></label>
        </div>
        <label className="block text-sm font-semibold">YouTube URL<input className={field} name="youtube_url" type="url" defaultValue={work?.youtube_id ? `https://youtu.be/${work.youtube_id}` : ""} placeholder="https://youtu.be/…" /></label>
        <div className="flex flex-wrap items-center gap-8">
          <label className="text-sm font-semibold">Display order<input className="ml-3 w-24 border border-rule bg-white px-3 py-2 font-normal" name="sort_order" type="number" defaultValue={work?.sort_order ?? 0} /></label>
          <label className="flex items-center gap-2 text-sm font-semibold"><input name="published" type="checkbox" defaultChecked={work?.published} /> Publish now</label>
        </div>
        <div className="flex gap-3 border-t border-rule pt-6">
          <button className="bg-brand px-6 py-3 font-semibold text-white">Save work</button>
          <Link href="/admin" className="border border-rule px-6 py-3 font-semibold">Cancel</Link>
        </div>
      </form>
    </main>
  );
}
