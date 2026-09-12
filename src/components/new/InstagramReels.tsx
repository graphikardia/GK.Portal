"use client";

import { useMemo, useState } from "react";
import {
  IG_PROFILE,
  WEIGHT,
  igMediaUrl,
  instagramPosts,
  postUrl,
  type IgMetrics,
  type IgPost,
} from "@/data/instagram";
import Reveal from "@/components/new/Reveal";

type TypeFilter = "all" | "reel" | "post";
type GroupBy = "person" | "category";
type MetricKey = keyof IgMetrics;

const METRICS: { key: MetricKey; label: string }[] = [
  { key: "views", label: "Views" },
  { key: "likes", label: "Likes" },
  { key: "comments", label: "Comments" },
];

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}

function ReelIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="23 7 16 12 23 17 23 7" />
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </svg>
  );
}

function GridIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  );
}

function MutedIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

function IgLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

/* Real, never-expiring Instagram thumbnail via the media-size endpoint. */
function Cover({ post }: { post: IgPost }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-surface to-brass/15">
      <div className="dot-grid absolute inset-0 opacity-30" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={igMediaUrl(post)}
        alt={post.type === "reel" ? `Reel cover: ${post.caption}` : `Post image: ${post.caption}`}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/25"
      />
    </div>
  );
}

/* Video card: plays muted + looping when a direct mp4 source exists in the data.
   Otherwise it shows the original thumbnail and links out to the Instagram reel. */
function Media({ post }: { post: IgPost }) {
  if (post.type === "reel" && post.videoUrl) {
    return (
      <video
        src={post.videoUrl}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    );
  }
  return <Cover post={post} />;
}

function ReelCard({ post }: { post: IgPost }) {
  const isReel = post.type === "reel";
  return (
    <li>
      <Reveal>
        <a
          href={postUrl(post)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${post.person} — ${post.caption}`}
          className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface outline-none hover:border-accent/40 focus-visible:border-accent"
        >
          <Media post={post} />

          <span className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-white backdrop-blur-sm">
            {isReel ? <ReelIcon className="size-3" /> : <GridIcon className="size-3" />}
            {isReel ? "Reel" : "Post"}
            {isReel ? (
              <span className="ml-0.5 inline-flex items-center gap-1 text-white/70">
                <MutedIcon className="size-3" />
              </span>
            ) : null}
          </span>

          <span className="absolute right-3 top-3 z-10 inline-flex size-8 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm">
            <IgLogo className="size-4" />
          </span>

          <span className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1.5 p-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/75">
              {post.person}
            </span>
            <span className="line-clamp-2 font-sans text-sm leading-snug text-white">
              {post.caption}
            </span>
            <span className="mt-1 flex flex-wrap gap-1.5">
              {post.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="font-mono text-[10px] text-white/60">
                  {tag}
                </span>
              ))}
            </span>
          </span>
        </a>
      </Reveal>
    </li>
  );
}

/* Metrics chart — real per-account totals for the selected metric. */
function MetricsChart({ data }: { data: IgPost[] }) {
  const [metric, setMetric] = useState<MetricKey>("views");

  const byGroup = useMemo(() => {
    const totals = new Map<string, { label: string; value: number; count: number }>();
    for (const post of data) {
      const key = post.person;
      const current = totals.get(key) ?? { label: post.person, value: 0, count: 0 };
      current.value += post.metrics[metric] ?? 0;
      current.count += 1;
      totals.set(key, current);
    }
    const rows = Array.from(totals.values());
    return rows.sort((a, b) => (WEIGHT[a.label] ?? 99) - (WEIGHT[b.label] ?? 99));
  }, [data, metric]);

  const cap = Math.max(...byGroup.map((row) => row.value), 1);

  return (
    <div className="glass card-premium w-full rounded-3xl p-6 md:p-10">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="mb-1 font-serif text-2xl text-fg">Reach by client</h3>
          <p className="font-sans text-sm text-muted">
            Totals as shown on each account&apos;s public pages when last synced (Sep&nbsp;2026) — counts on
            Instagram move constantly, so open a post to see the latest.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a metric">
          {METRICS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setMetric(key)}
              className={`rounded-full border px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-widest transition-colors ${
                metric === key
                  ? "border-accent bg-accent text-bg"
                  : "border-line-strong text-muted hover:border-accent hover:text-fg"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {byGroup.map((row) => {
          const pct = Math.round((row.value / cap) * 100);
          return (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-2 sm:grid-cols-[180px_1fr_auto] sm:items-center sm:gap-5"
            >
              <div className="truncate font-sans text-sm font-medium text-fg" title={row.label}>
                {row.label}
                <span className="ml-2 font-mono text-[10px] uppercase tracking-widest text-muted">
                  {row.count} posts
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-accent/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-accent-strong transition-[width] duration-700 ease-out"
                  style={{ width: `${Math.max(pct, 3)}%` }}
                />
              </div>
              <div className="font-mono text-sm text-accent-fg">{formatNumber(row.value)}</div>
            </div>
          );
        })}
      </div>

      <p className="mt-8 border-t border-line pt-4 font-sans text-xs leading-relaxed text-muted">
        Counts are as shown on each account&apos;s public page. Reels that showed no public counts
        are stored as zero and update automatically when re-scraped.
      </p>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-widest transition-colors ${
        active
          ? "border-accent bg-accent text-bg"
          : "border-line-strong text-muted hover:border-accent hover:text-fg"
      }`}
    >
      {children}
    </button>
  );
}

export default function InstagramReels() {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [groupBy, setGroupBy] = useState<GroupBy>("person");

  const filtered = useMemo(
    () => instagramPosts.filter((post) => typeFilter === "all" || post.type === typeFilter),
    [typeFilter],
  );

  const groups = useMemo(() => {
    const keyFor = (post: IgPost): string => (groupBy === "person" ? post.person : post.category);
    const map = new Map<string, IgPost[]>();
    for (const post of filtered) {
      const key = keyFor(post);
      const list = map.get(key) ?? [];
      list.push(post);
      map.set(key, list);
    }
    return Array.from(map.entries()).sort((a, b) => {
      const wa = WEIGHT[a[0]];
      const wb = WEIGHT[b[0]];
      if (wa !== undefined && wb !== undefined) return wa - wb;
      if (wa !== undefined) return -1;
      if (wb !== undefined) return 1;
      return b[1].length - a[1].length;
    });
  }, [filtered, groupBy]);

  const reelsCount = filtered.filter((p) => p.type === "reel").length;
  const postsCount = filtered.length - reelsCount;

  return (
    <section id="instagram" aria-labelledby="instagram-heading" className="w-full scroll-mt-24">
      <div className="section-ambient w-full">
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 border-b border-line pb-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 flex items-center gap-4 text-sm font-sans uppercase tracking-widest text-muted">
                <span className="dot-mark" aria-hidden="true" />
                Instagram Reels &amp; Posts
              </p>
              <h2 id="instagram-heading" className="font-serif text-4xl text-fg md:text-5xl">
                Stories we edit<span className="text-accent-fg">.</span>
              </h2>
              <p className="mt-4 max-w-2xl font-sans leading-relaxed text-muted">
                Reels and social posts produced by Graphikardia for client doctors and clinics —
                every video below is shot and mixed to always play muted in-feed.
              </p>
            </div>
            <a href={IG_PROFILE} target="_blank" rel="noopener noreferrer" className="btn btn-outline shrink-0">
              Follow @graphikardia
            </a>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="mb-12">
            <MetricsChart data={filtered} />
          </div>
        </Reveal>

        <Reveal delay={40}>
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter content type">
              <FilterPill active={typeFilter === "all"} onClick={() => setTypeFilter("all")}>
                All
              </FilterPill>
              <FilterPill active={typeFilter === "reel"} onClick={() => setTypeFilter("reel")}>
                Reels ({reelsCount})
              </FilterPill>
              <FilterPill active={typeFilter === "post"} onClick={() => setTypeFilter("post")}>
                Posts ({postsCount})
              </FilterPill>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Group by">
              <FilterPill active={groupBy === "person"} onClick={() => setGroupBy("person")}>
                By person
              </FilterPill>
              <FilterPill active={groupBy === "category"} onClick={() => setGroupBy("category")}>
                By category
              </FilterPill>
            </div>
          </div>
        </Reveal>

        {groups.map(([group, posts]) => (
          <div key={group} className="mb-12 last:mb-0">
            <Reveal>
              <h3 className="mb-6 flex items-center gap-4 font-sans text-xs font-semibold uppercase tracking-widest text-muted">
                <span className="dot-mark" aria-hidden="true" />
                {group}
                <span className="font-mono text-[10px] text-muted">
                  {posts.length} {posts.length === 1 ? "item" : "items"}
                </span>
              </h3>
            </Reveal>
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
              {posts.map((post) => (
                <ReelCard key={`${post.handle}-${post.id}`} post={post} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}