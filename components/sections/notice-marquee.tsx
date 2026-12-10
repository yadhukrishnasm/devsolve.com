"use client";

import { useId } from "react";
import Link from "next/link";
import { OralMessageIcon } from "@/components/icons";

type Notice = { id: string; title: string; href: string };

function TriangleFrieze() {
  const patternId = useId();
  return <svg aria-hidden="true" focusable="false" className="h-10 w-full text-brand/40" width="100%" height="40">
    <defs>
      <pattern id={patternId} width="72" height="40" patternUnits="userSpaceOnUse">
        <path d="M8 30 22 10l14 20ZM43 10h20L53 24Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M17 25l5-7 5 7ZM50 13h6l-3 4Z" fill="currentColor" />
      </pattern>
    </defs>
    <rect width="100%" height="40" fill={`url(#${patternId})`} />
  </svg>;
}

export function NoticeMarquee({ notices }: { notices: Notice[] }) {
  const scrolls = notices.length > 1;
  const copies = scrolls ? [false, true] : [false];

  return <aside id="notice-board" aria-labelledby="notice-title" className="bg-surface py-6">
    <TriangleFrieze />
    <div className="mx-auto max-w-7xl px-6 py-5 md:px-10">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h2 id="notice-title" className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
          <OralMessageIcon aria-hidden="true" focusable="false" className="h-auto w-12 shrink-0 text-brand" />
          Announcements
        </h2>
        <Link href="/resources?category=Announcement" className="inline-block py-2 text-base underline underline-offset-4">All announcements →</Link>
      </div>
      <div className="notice-window mt-5 overflow-hidden">
        <div className={scrolls ? "notice-track" : undefined}>
          {copies.map((duplicate) => <ul key={String(duplicate)} aria-hidden={duplicate || undefined} inert={duplicate || undefined} className="notice-list">
            {notices.map((notice) => <li key={notice.id} className="max-w-full pr-3">
              <Link
                href={notice.href}
                className="group flex w-[19rem] max-w-full items-center gap-4 rounded-sm border border-dotted border-brand bg-brand/8 px-4 py-3 text-lg font-medium leading-snug text-brand hover:bg-brand/12 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand sm:px-5"
              >
                <span className="line-clamp-2 min-h-[2lh] min-w-0 flex-1 underline-offset-4 group-hover:underline group-focus-visible:underline">{notice.title}</span>
                <span aria-hidden="true" className="ml-auto shrink-0">→</span>
              </Link>
            </li>)}
          </ul>)}
        </div>
      </div>
    </div>
    <TriangleFrieze />
  </aside>;
}
