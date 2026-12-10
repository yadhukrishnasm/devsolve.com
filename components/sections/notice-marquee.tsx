"use client";

import { useId, useState } from "react";
import Link from "next/link";

type Notice = { id: string; title: string; href: string };

function WarliFrieze() {
  const patternId = useId();
  return <svg aria-hidden="true" focusable="false" className="h-10 w-full text-brand/40" width="100%" height="40">
    <defs>
      <pattern id={patternId} width="96" height="40" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="24" cy="7" r="2.5" />
          <path d="m24 12-5 9h10l-5-9Zm0 9-5 8h10l-5-8Zm-2 8-4 7m8-7 4 7M24 14l-12 5m12-5 12 5M60 34V8m0 12-9-9m9 15 10-10" />
          <circle cx="51" cy="10" r="2" /><circle cx="70" cy="15" r="2" /><circle cx="60" cy="6" r="2" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="40" fill={`url(#${patternId})`} />
  </svg>;
}

export function NoticeMarquee({ notices }: { notices: Notice[] }) {
  const [paused, setPaused] = useState(false);
  return <aside id="notice-board" aria-labelledby="notice-title" className="bg-surface py-6">
    <WarliFrieze />
    <div className="mx-auto max-w-7xl px-6 py-5 md:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="notice-title" className="text-2xl font-semibold tracking-tight">Announcements</h2>
        <button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} className="notice-pause min-h-11 text-base underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand">
          {paused ? "Resume scrolling" : "Pause scrolling"}
        </button>
      </div>
      <div className="notice-window mt-4 overflow-hidden">
        <div className="notice-track" style={{ animationPlayState: paused ? "paused" : undefined }}>
          {[false, true].map((duplicate) => <ul key={String(duplicate)} aria-hidden={duplicate || undefined} inert={duplicate || undefined} className="notice-list">
            {notices.map((notice) => <li key={notice.id} className="flex items-center gap-6 pr-10">
              <Link href={notice.href} className="block max-w-[min(80vw,36rem)] py-3 text-xl font-medium leading-relaxed underline decoration-brand/30 underline-offset-4 hover:decoration-brand focus-visible:outline-2 focus-visible:outline-brand">{notice.title}</Link>
              <span aria-hidden="true" className="text-brand/40">◆</span>
            </li>)}
          </ul>)}
        </div>
      </div>
      <Link href="/resources?category=Announcement" className="mt-3 inline-block py-2 text-base underline underline-offset-4">All announcements →</Link>
    </div>
    <WarliFrieze />
  </aside>;
}
