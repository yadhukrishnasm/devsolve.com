import Link from "next/link";
import { redirect } from "next/navigation";
import { login } from "../actions";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "CMS Sign In" };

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
  const errorMessage = error === "not-authorized"
    ? "Your login is valid, but this account has not been granted CMS administrator access."
    : error;

  return (
    <main className="grid min-h-screen bg-surface lg:grid-cols-[1.1fr_0.9fr]">
      <section className="hidden bg-brand p-12 text-surface lg:flex lg:flex-col lg:justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight">DevSolve</Link>
        <div className="max-w-xl">
          <p className="font-sans text-sm normal-case tracking-normal text-brand-30">Content Management</p>
          <h1 className="mt-5 text-5xl font-bold leading-tight tracking-tight">Publish with clarity and confidence.</h1>
          <p className="mt-6 text-lg leading-relaxed text-brand-10">Manage DevSolve’s works, resources, videos, and image gallery from one secure editorial dashboard.</p>
        </div>
        <p className="text-sm text-brand-30">Authorised editors only · Protected by Supabase authentication</p>
      </section>

      <section className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          <Link href="/" className="text-xl font-bold tracking-tight text-brand lg:hidden">DevSolve</Link>
          <p className="mt-10 font-sans text-xs normal-case tracking-normal text-brand lg:mt-0">Secure administration</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight">Sign in to the CMS</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">Use the email and password assigned to your DevSolve editor account.</p>

          {errorMessage && <div role="alert" className="mt-6 border-l-4 border-brand bg-surface px-4 py-3 text-sm font-medium text-brand">{errorMessage}</div>}

          <form action={login} className="mt-8 space-y-5">
            <label className="block text-sm font-bold">
              Email address
              <input name="email" type="email" autoComplete="email" required autoFocus className="mt-2 w-full rounded-sm border border-rule bg-surface px-4 py-3.5 font-normal outline-none transition-colors focus:border-brand focus:ring-1 focus:ring-brand" placeholder="editor@devsolve.com" />
            </label>
            <label className="block text-sm font-bold">
              Password
              <input name="password" type="password" autoComplete="current-password" required className="mt-2 w-full rounded-sm border border-rule bg-surface px-4 py-3.5 font-normal outline-none transition-colors focus:border-brand focus:ring-1 focus:ring-brand" />
            </label>
            <button className="w-full rounded-sm bg-brand px-5 py-3.5 font-bold text-surface transition-colors hover:bg-brand-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">Sign in to dashboard</button>
          </form>

          <div className="mt-8 border-t border-rule pt-6">
            <p className="text-sm leading-relaxed text-ink-muted">Need access? Ask an existing administrator to add your Supabase user ID to the CMS administrator list.</p>
            <Link href="/" className="mt-4 inline-block text-sm font-semibold text-brand">← Return to DevSolve website</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
