"use client";

import { useActionState, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { changePassword, login, saveContentAction } from "./actions";

/* ───────── login ───────── */
export function LoginForm() {
  const [state, action, pending] = useActionState(login, null as null | { error: string });
  return (
    <form action={action} className="gkp-card gkp-login">
      <p className="gkp-brand"><span className="gkp-dot" /> Studio admin</p>
      <h1>Sign in</h1>
      <label>Email<input name="email" type="email" autoComplete="username" required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
      <label>
        6-digit code from your authenticator app
        <input name="code" inputMode="numeric" pattern="[0-9 ]{6,7}" autoComplete="one-time-code" required />
      </label>
      {state?.error && <p className="gkp-err" role="alert">{state.error}</p>}
      <button disabled={pending}>{pending ? "Checking…" : "Sign in"}</button>
      <p className="gkp-hint">Protected by password + two-factor code. Five wrong tries locks sign-in for 15 minutes.</p>
    </form>
  );
}

/* ───────── uploads with progress ───────── */
const PIECE = 3 * 1024 * 1024; // must match PIECE_BYTES on the server

function useUpload() {
  const router = useRouter();
  const [pct, setPct] = useState<number | null>(null);
  const [msg, setMsg] = useState("");
  async function send(fd: FormData, done?: () => void, maxMB = 300, site = "graphikardia", PIECES = false) {
    const big = [...fd.values()].find((v) => v instanceof File && v.size > maxMB * 1024 * 1024) as File | undefined;
    if (big) {
      setMsg(`${big.name} is ${(big.size / 1048576).toFixed(1)} MB; the limit here is ${maxMB} MB. Export a shorter or smaller version.`);
      return;
    }
    setMsg("");
    setPct(0);
    if (PIECES) {
      // Vercel: send each file in 3 MB pieces (stored on GitHub), then one small request that saves it.
      try {
        const files = [...fd.entries()].filter(([, v]) => v instanceof File && v.size > 0) as [string, File][];
        const total = files.reduce((n, [, f]) => n + f.size, 0) || 1;
        let sent = 0;
        for (const [name, file] of files) {
          const shas: string[] = [];
          for (let at = 0; at < file.size; at += PIECE) {
            const part = file.slice(at, at + PIECE);
            let r: Response | null = null;
            for (let tries = 0; tries < 3 && !r?.ok; tries++) r = await fetch(`/api/admin/upload/piece?site=${site}`, { method: "POST", body: part, headers: { "Content-Type": "application/octet-stream" } });
            const j = await r!.json().catch(() => ({}));
            if (!r!.ok || !j.sha) throw new Error(j.error || `Upload failed (${r!.status})`);
            shas.push(j.sha);
            sent += part.size;
            setPct(Math.min(99, Math.round((sent / total) * 100)));
          }
          fd.delete(name);
          fd.set(`${name}Pieces`, JSON.stringify(shas));
          fd.set(`${name}Name`, file.name);
        }
        for (const [k, v] of [...fd.entries()]) if (v instanceof File) fd.delete(k);
        setMsg("Saving to GitHub…");
        const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
        const j = await r.json().catch(() => ({}));
        setPct(null);
        if (r.ok && j.ok) {
          setMsg("Saved ✓ — live on the site in about 1–2 minutes");
          done?.();
          router.refresh();
        } else setMsg(j.error || `Upload failed (${r.status})`);
      } catch (e) {
        setPct(null);
        setMsg(e instanceof Error ? e.message : "Network error");
      }
      return;
    }
    const x = new XMLHttpRequest();
    x.open("POST", "/api/admin/upload");
    x.upload.onprogress = (e) => e.lengthComputable && setPct(Math.round((e.loaded / e.total) * 100));
    x.onload = () => {
      setPct(null);
      let j: { ok?: boolean; error?: string } = {};
      try { j = JSON.parse(x.responseText); } catch {}
      if (x.status === 200 && j.ok) {
        setMsg("Saved ✓");
        done?.();
        router.refresh();
      } else setMsg(j.error || `Upload failed (${x.status})`);
    };
    x.onerror = () => { setPct(null); setMsg("Network error"); };
    x.send(fd);
  }
  return { pct, msg, send };
}

export function VideoUpload({ site, maxMB, github }: { site: string; maxMB: number; github: boolean }) {
  const form = useRef<HTMLFormElement>(null);
  const { pct, msg, send } = useUpload();
  return (
    <form
      ref={form}
      className="gkp-card gkp-upload"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        fd.set("kind", "video");
        fd.set("site", site);
        send(fd, () => form.current?.reset(), maxMB, site, github);
      }}
    >
      <h3>Add a video</h3>
      <div className="gkp-grid2">
        <label>Title<input name="title" required maxLength={120} placeholder="e.g. Knee pain explainer" /></label>
        <label>Label<input name="tag" maxLength={60} placeholder="e.g. Doctor explainer" /></label>
      </div>
      <div className="gkp-grid2">
        <label>Video (MP4 or WebM, max {maxMB} MB)<input name="file" type="file" accept="video/mp4,video/quicktime,video/webm" required /></label>
        <label>Cover image (optional)<input name="poster" type="file" accept="image/jpeg,image/png,image/webp" /></label>
      </div>
      {pct !== null && <progress max={100} value={pct}>{pct}%</progress>}
      <div className="gkp-row">
        <button disabled={pct !== null}>{pct !== null ? `Uploading ${pct}%` : "Upload video"}</button>
        {msg && <span className="gkp-msg">{msg}</span>}
      </div>
      <p className="gkp-hint">{github
        ? `Up to ${maxMB} MB. Short, light clips load fastest for visitors (a 6–10 second loop is ideal); add a cover image so it looks right before it plays. Saved to GitHub, live in about 1–2 minutes.`
        : "The server makes a light 6-second silent loop and a cover frame automatically (when ffmpeg is installed)."}</p>
    </form>
  );
}

export function MediaUpload({ site, maxMB, github = false }: { site: string; maxMB: number; github?: boolean }) {
  const form = useRef<HTMLFormElement>(null);
  const { pct, msg, send } = useUpload();
  return (
    <form ref={form} className="gkp-card gkp-upload" onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); fd.set("kind", "media"); fd.set("site", site); send(fd, () => form.current?.reset(), maxMB, site, github); }}>
      <h3>Upload a photo or video</h3>
      <label>JPG, PNG, WebP or MP4/WebM, max {Math.min(maxMB, 12)} MB for images, {maxMB} MB for video<input name="file" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime" required /></label>
      {pct !== null && <progress max={100} value={pct} />}
      <div className="gkp-row">
        <button disabled={pct !== null}>{pct !== null ? `Uploading ${pct}%` : "Upload"}</button>
        {msg && <span className="gkp-msg">{msg}</span>}
      </div>
      <p className="gkp-hint">Then copy its link (below) into any image or video field in Text &amp; info, e.g. GK → Hero → Portrait or About video.</p>
    </form>
  );
}

export function CopyLink({ url }: { url: string }) {
  const [done, setDone] = useState(false);
  return <button type="button" className="gkp-ghost" onClick={() => { navigator.clipboard.writeText(url); setDone(true); setTimeout(() => setDone(false), 1500); }}>{done ? "Copied ✓" : "Copy link"}</button>;
}

export function ResumeUpload({ maxMB, github = false }: { maxMB: number; github?: boolean }) {
  const { pct, msg, send } = useUpload();
  return (
    <form
      className="gkp-card gkp-upload"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        fd.set("kind", "resume");
        send(fd, undefined, maxMB, "gk", github);
      }}
    >
      <h3>Upload a new résumé</h3>
      <label>PDF only, max {maxMB} MB<input name="file" type="file" accept="application/pdf" required /></label>
      {pct !== null && <progress max={100} value={pct} />}
      <div className="gkp-row">
        <button disabled={pct !== null}>{pct !== null ? `Uploading ${pct}%` : "Replace résumé"}</button>
        {msg && <span className="gkp-msg">{msg}</span>}
      </div>
    </form>
  );
}

/* ───────── generic content editor ───────── */
type J = string | number | boolean | null | J[] | { [k: string]: J };

const human = (k: string) =>
  k.replace(/([A-Z])/g, " $1").replace(/[_-]/g, " ").replace(/^./, (c) => c.toUpperCase()).replace(/\bUrl\b/, "URL").replace(/\bSeo\b/, "SEO");

function blank(v: J): J {
  if (typeof v === "string") return "";
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  if (Array.isArray(v)) return v.length && typeof v[0] !== "object" ? [] : [];
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)]));
  return "";
}

/** Shapes for lists that start empty, so "Add" creates the right fields. */
const TEMPLATES: Record<string, J> = {
  testimonials: { quote: "", name: "", role: "", consent: false },
  results: { value: "", label: "" },
};

function Field({ k, v, set, depth }: { k: string; v: J; set: (v: J) => void; depth: number }) {
  if (typeof v === "string") {
    const long = v.length > 70 || v.includes("\n") || /lede|desc|text|brief|treatment|cut|para|answer|^a$|^v$|^d$|manifesto|logline/i.test(k);
    return (
      <label className="gkp-field">
        <span>{human(k)}</span>
        {long ? <textarea value={v} rows={Math.min(8, Math.max(2, Math.ceil(v.length / 80)))} onChange={(e) => set(e.target.value)} /> : <input value={v} onChange={(e) => set(e.target.value)} />}
      </label>
    );
  }
  if (typeof v === "number") return <label className="gkp-field"><span>{human(k)}</span><input type="number" value={v} onChange={(e) => set(Number(e.target.value))} /></label>;
  if (typeof v === "boolean") return <label className="gkp-field gkp-check"><input type="checkbox" checked={v} onChange={(e) => set(e.target.checked)} /> {human(k)}</label>;
  if (Array.isArray(v)) {
    const move = (i: number, d: number) => {
      const a = [...v];
      const j = i + d;
      if (j < 0 || j >= a.length) return;
      [a[i], a[j]] = [a[j], a[i]];
      set(a);
    };
    return (
      <fieldset className={`gkp-arr d${depth}`}>
        <legend>{human(k)} <small>({v.length})</small></legend>
        {v.map((item, i) => (
          <div className="gkp-item" key={i}>
            <div className="gkp-item-tools">
              <span>#{i + 1}</span>
              <button type="button" onClick={() => move(i, -1)} aria-label="Move up">↑</button>
              <button type="button" onClick={() => move(i, 1)} aria-label="Move down">↓</button>
              <button type="button" className="danger" onClick={() => confirm("Remove this item?") && set(v.filter((_, x) => x !== i))} aria-label="Remove">✕</button>
            </div>
            <Field k={typeof item === "object" ? "" : `${human(k)} ${i + 1}`} v={item} set={(n) => set(v.map((x, xi) => (xi === i ? n : x)))} depth={depth + 1} />
          </div>
        ))}
        <button type="button" className="gkp-add" onClick={() => set([...v, v.length ? blank(v[v.length - 1]) : TEMPLATES[k] ?? ""])}>+ Add {human(k).replace(/s$/, "").toLowerCase()}</button>
      </fieldset>
    );
  }
  if (v && typeof v === "object") {
    const body = Object.entries(v).map(([ck, cv]) => <Field key={ck} k={ck} v={cv} set={(n) => set({ ...v, [ck]: n })} depth={depth + 1} />);
    if (!k) return <div className="gkp-obj">{body}</div>;
    return depth === 0 ? (
      <details className="gkp-section"><summary>{human(k)}</summary><div className="gkp-obj">{body}</div></details>
    ) : (
      <fieldset className="gkp-obj-f"><legend>{human(k)}</legend>{body}</fieldset>
    );
  }
  return null;
}

export function ContentEditor({ site, initial, github = false }: { site: string; initial: { [k: string]: J }; github?: boolean }) {
  const [data, setData] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [state, action, pending] = useActionState(saveContentAction, null as null | { ok: boolean; at: number });
  return (
    <form action={(fd) => { setDirty(false); return action(fd); }} className="gkp-editor">
      <input type="hidden" name="site" value={site} />
      <input type="hidden" name="json" value={JSON.stringify(data)} />
      <div className="gkp-savebar">
        <span>{pending ? "Saving…" : dirty ? "Unsaved changes" : state?.ok ? (github ? "Saved ✓ — the site updates in about 1–2 minutes" : "Saved ✓ — live on the site now") : state && !state.ok ? "Couldn't save" : "All changes saved"}</span>
        <button disabled={pending || !dirty}>Save changes</button>
      </div>
      {Object.entries(data).map(([k, v]) => (
        <Field key={k} k={k} v={v} depth={0} set={(n) => { setData({ ...data, [k]: n }); setDirty(true); }} />
      ))}
    </form>
  );
}

/* ───────── security ───────── */
export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, null as null | { msg: string });
  return (
    <form action={action} className="gkp-card">
      <h3>Change password</h3>
      <label>Current password<input name="current" type="password" autoComplete="current-password" required /></label>
      <label>New password (12+ characters)<input name="next" type="password" minLength={12} autoComplete="new-password" required /></label>
      <label>Authenticator code<input name="code" inputMode="numeric" autoComplete="one-time-code" required /></label>
      {state?.msg && <p className="gkp-err">{state.msg}</p>}
      <button disabled={pending}>Change password</button>
      <p className="gkp-hint">Changing the password signs out every device.</p>
    </form>
  );
}
