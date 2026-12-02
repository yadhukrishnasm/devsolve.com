import Link from "next/link";
import { redirect } from "next/navigation";
import { login } from "../actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "CMS sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    const { data } = await supabase.auth.getClaims();
    if (data?.claims?.sub) {
      const { data: isAdmin } = await supabase.rpc("is_cms_admin");
      if (isAdmin) redirect("/admin");
    }
  }
  const { error } = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-16">
      <Link href="/" className="mb-10 text-sm font-semibold text-brand">← DevSolve</Link>
      <h1 className="text-4xl font-bold tracking-tight">CMS sign in</h1>
      <p className="mt-3 text-ink-muted">For authorised DevSolve editors only.</p>
      {error && <p className="mt-6 border border-brand bg-brand-10 p-3 text-sm text-brand">{error}</p>}
      <form action={login} className="mt-8 space-y-5">
        <label className="block text-sm font-semibold">
          Email
          <input name="email" type="email" autoComplete="email" required className="mt-2 w-full border border-rule bg-white px-4 py-3 font-normal outline-none focus:border-brand" />
        </label>
        <label className="block text-sm font-semibold">
          Password
          <input name="password" type="password" autoComplete="current-password" required className="mt-2 w-full border border-rule bg-white px-4 py-3 font-normal outline-none focus:border-brand" />
        </label>
        <button className="w-full bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-90">Sign in</button>
      </form>
    </main>
  );
}
