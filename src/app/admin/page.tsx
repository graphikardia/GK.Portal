import { requireAdmin } from "@/lib/auth";
import { getAdmin, getFile, getRawContent, listMedia, listMessages, listVideos, unreadCount, type Site } from "@/lib/store";
import { logout, messageAction, removeMedia, removeResume, resetContentAction, signOutEverywhere, videoAction } from "./actions";
import { ContentEditor, CopyLink, MediaUpload, PasswordForm, ResumeUpload, VideoUpload } from "./ui";

const SITE_LABEL: Record<Site, string> = { graphikardia: "Graphikardia (studio)", gk: "GK (personal)" };
const TABS = [
  ["inbox", "Inbox"],
  ["videos", "Videos"],
  ["content", "Text & info"],
  ["media", "Photos & media"],
  ["resume", "Résumé"],
  ["security", "Security"],
] as const;

export default async function Admin({ searchParams }: { searchParams: Promise<{ tab?: string; site?: string; filter?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const tab = TABS.some(([t]) => t === sp.tab) ? sp.tab! : "inbox";
  const site: Site = sp.site === "gk" ? "gk" : "graphikardia";
  const unread = unreadCount();
  const q = (o: Record<string, string>) => "?" + new URLSearchParams({ tab, site, ...o }).toString();

  return (
    <div className="ad-shell">
      <aside className="ad-side">
        <p className="ad-brand"><span className="ad-dot" /> Studio admin</p>
        <nav>
          {TABS.map(([t, l]) => (
            <a key={t} href={q({ tab: t })} className={t === tab ? "on" : ""}>
              {l} {t === "inbox" && unread > 0 && <b>{unread}</b>}
            </a>
          ))}
        </nav>
        <form action={logout}><button className="ad-ghost">Sign out</button></form>
        <p className="ad-hint">Signed in as {getAdmin()?.email}</p>
      </aside>

      <main className="ad-main">
        {(tab === "videos" || tab === "content") && (
          <div className="ad-switch">
            {(["graphikardia", "gk"] as Site[]).map((s) => (
              <a key={s} href={q({ site: s })} className={s === site ? "on" : ""}>{SITE_LABEL[s]}</a>
            ))}
          </div>
        )}

        {tab === "inbox" && <Inbox filter={sp.filter} q={q} />}
        {tab === "videos" && <Videos site={site} />}
        {tab === "content" && <Content site={site} />}
        {tab === "resume" && <Resume />}
        {tab === "media" && <Media />}
        {tab === "security" && (
          <section>
            <h1>Security</h1>
            <div className="ad-grid2">
              <PasswordForm />
              <form action={signOutEverywhere} className="ad-card">
                <h3>Sign out every device</h3>
                <p>Use this if you signed in on a shared computer or lost a phone.</p>
                <button className="danger">Sign out everywhere</button>
              </form>
            </div>
            <p className="ad-hint">Lost your authenticator? Run <code>npm run admin:setup</code> on the server to reset the login and 2FA.</p>
          </section>
        )}
      </main>
    </div>
  );
}

function Inbox({ filter, q }: { filter?: string; q: (o: Record<string, string>) => string }) {
  const all = listMessages();
  const msgs = all.filter((m) => (filter === "gk" ? m.site === "gk" : filter === "graphikardia" ? m.site === "graphikardia" : filter === "starred" ? m.starred : true));
  return (
    <section>
      <div className="ad-head">
        <h1>Inbox <small>{all.length} messages</small></h1>
        <a className="ad-btn" href="/api/admin/export">Export CSV</a>
      </div>
      <div className="ad-switch">
        {[["", "All"], ["graphikardia", "Graphikardia"], ["gk", "GK"], ["starred", "Starred"]].map(([f, l]) => (
          <a key={f} href={q({ tab: "inbox", filter: f })} className={(filter || "") === f ? "on" : ""}>{l}</a>
        ))}
      </div>
      {msgs.length === 0 && <p className="ad-empty">No messages yet. Enquiries from both contact forms land here.</p>}
      <ul className="ad-msgs">
        {msgs.map((m) => (
          <li key={m.id} className={`ad-card ad-msg-card ${m.read ? "" : "unread"}`}>
            <div className="ad-msg-top">
              <strong>{m.name}</strong>
              <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your enquiry")}`}>{m.email}</a>
              <span className={`ad-tag ${m.site}`}>{m.site === "gk" ? "GK" : "Graphikardia"}</span>
              {m.topic && <span className="ad-tag">{m.topic}</span>}
              <time>{new Date(m.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}</time>
            </div>
            {m.org && <p className="ad-org">{m.org}</p>}
            <p className="ad-body">{m.message}</p>
            <form action={messageAction} className="ad-row">
              <input type="hidden" name="id" value={m.id} />
              <a className="ad-btn" href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your enquiry")}`}>Reply</a>
              <button name="op" value={m.read ? "unread" : "read"} className="ad-ghost">{m.read ? "Mark unread" : "Mark read"}</button>
              <input type="hidden" name="v" value={m.starred ? 0 : 1} />
              <button name="op" value="star" className="ad-ghost">{m.starred ? "★ Starred" : "☆ Star"}</button>
              <button name="op" value="delete" className="ad-ghost danger">Delete</button>
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Videos({ site }: { site: Site }) {
  const vids = listVideos(site, true);
  return (
    <section>
      <h1>Videos <small>{SITE_LABEL[site]} · {vids.length}</small></h1>
      <VideoUpload site={site} />
      <ul className="ad-vids">
        {vids.map((v, i) => (
          <li key={v.id} className={`ad-card ad-vid ${v.visible ? "" : "hidden"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {v.poster ? <img src={v.poster} alt="" /> : <video src={v.src} muted preload="metadata" />}
            <form action={videoAction} className="ad-vid-form">
              <input type="hidden" name="id" value={v.id} />
              <label>Title<input name="title" defaultValue={v.title} /></label>
              <label>Label<input name="tag" defaultValue={v.tag} /></label>
              <input type="hidden" name="v" value={v.visible ? 0 : 1} />
              <div className="ad-row">
                <button name="op" value="save">Save</button>
                <button name="op" value="up" className="ad-ghost" disabled={i === 0}>↑</button>
                <button name="op" value="down" className="ad-ghost" disabled={i === vids.length - 1}>↓</button>
                <button name="op" value="toggle" className="ad-ghost">{v.visible ? "Hide" : "Show"}</button>
                <a className="ad-ghost" href={v.src} target="_blank">Preview</a>
                <button name="op" value="delete" className="ad-ghost danger">Delete</button>
              </div>
              {!v.visible && <p className="ad-hint">Hidden from the site</p>}
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Content({ site }: { site: Site }) {
  const raw = getRawContent(site);
  return (
    <section>
      <h1>Text &amp; info <small>{SITE_LABEL[site]}</small></h1>
      <p className="ad-hint">Every heading, paragraph, service, case, FAQ and SEO field. Open a section, edit, then Save. Changes are live immediately.</p>
      {raw ? (
        <>
          <ContentEditor key={site} site={site} initial={raw as never} />
          <form action={resetContentAction} className="ad-reset">
            <input type="hidden" name="site" value={site} />
            <button className="ad-ghost danger">Reset all text to the original version</button>
          </form>
        </>
      ) : (
        <p className="ad-empty">Open {site === "gk" ? "gk.graphikardia.com" : "graphikardia.com"} once so it can register its content, then refresh this page.</p>
      )}
    </section>
  );
}

function Resume() {
  const f = getFile("resume");
  return (
    <section>
      <h1>Résumé <small>shown on gk.graphikardia.com</small></h1>
      <div className="ad-card">
        {f ? (
          <>
            <p>Current: <a href={f.path} target="_blank">{f.name}</a> · {(f.size / 1024).toFixed(0)} KB · updated {new Date(f.updated_at).toLocaleDateString("en-IN")}</p>
            <form action={removeResume}><button className="ad-ghost danger">Remove résumé from the site</button></form>
          </>
        ) : (
          <p>No résumé uploaded. The download button is hidden on the site until you add one.</p>
        )}
      </div>
      <ResumeUpload />
    </section>
  );
}

function Media() {
  const items = listMedia();
  return (
    <section>
      <h1>Photos &amp; media <small>{items.length} files</small></h1>
      <MediaUpload />
      <ul className="ad-vids">
        {items.map((m) => (
          <li key={m.key} className="ad-card ad-vid">
            {/\.(mp4|webm)$/.test(m.path) ? <video src={m.path} muted preload="metadata" /> : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={m.path} alt="" />
            )}
            <div>
              <p><strong>{m.name}</strong></p>
              <p className="ad-hint"><code>{m.path}</code> · {(m.size / 1024 / 1024).toFixed(1)} MB</p>
              <form action={removeMedia} className="ad-row">
                <CopyLink url={m.path} />
                <a className="ad-ghost" href={m.path} target="_blank">Open</a>
                <input type="hidden" name="key" value={m.key} />
                <button className="ad-ghost danger">Delete</button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
