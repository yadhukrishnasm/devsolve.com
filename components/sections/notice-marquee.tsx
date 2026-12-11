"use client";

import { useId } from "react";
import Link from "next/link";
import { OralMessageIcon } from "@/components/icons";

type Notice = { id: string; title: string; href: string; dateTime: string; dateLabel: string };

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
  return <aside id="notice-board" aria-labelledby="notice-title" className="bg-surface py-4">
    <TriangleFrieze />
    <div className="mx-auto max-w-7xl px-6 py-3 md:px-10">
      <div className="grid overflow-hidden rounded-sm border border-brand/25 bg-brand/5 md:grid-cols-[auto_minmax(0,1fr)_auto]">
        <h2 id="notice-title" className="flex items-center gap-2 bg-brand px-4 py-2 text-base font-semibold text-surface">
          <OralMessageIcon aria-hidden="true" focusable="false" className="h-auto w-9 shrink-0" />
          Announcements
        </h2>
        <div className="notice-window flex min-w-0 items-center overflow-hidden">
          <div className="notice-track">
            {[false, true].map((duplicate) => (
              <ul key={String(duplicate)} aria-hidden={duplicate || undefined} className="notice-list">
                {notices.map((notice) => (
                  <li key={notice.id} className="flex min-w-0 items-center gap-2">
                    <span aria-hidden="true" className="size-1.5 shrink-0 rotate-45 bg-brand" />
                    <Link
                      href={notice.href}
                      tabIndex={duplicate ? -1 : undefined}
                      className="group min-w-0 py-3 text-base font-medium text-brand focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand"
                    >
                      <time dateTime={notice.dateTime} className="mb-0.5 block text-sm font-normal text-brand/80">{notice.dateLabel}</time>
                      <span className="underline-offset-4 group-hover:underline group-focus-visible:underline">{notice.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <Link href="/resources?category=Announcement" className="border-t border-brand/20 px-4 py-2 text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand md:flex md:items-center md:border-l md:border-t-0">All announcements →</Link>
      </div>
    </div>
    <TriangleFrieze />
  </aside>;
}
