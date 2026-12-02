"use client";

import { deleteWork } from "@/app/admin/actions";

export function DeleteContentButton({ id, title }: { id: string; title: string }) {
  return (
    <form
      action={deleteWork}
      onSubmit={(event) => {
        if (!window.confirm(`Delete “${title}”? This cannot be undone.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="rounded-sm px-3 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        aria-label={`Delete ${title}`}
      >
        Delete
      </button>
    </form>
  );
}
