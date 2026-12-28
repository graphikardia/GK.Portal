import { requireAdmin } from "@/lib/auth";
import { getAdmin, READONLY, type Site } from "@/lib/store";
import * as data from "@/lib/admin-data";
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
const GH = data.MODE === "github";

export default async function Admin({ searchParams }: { searchParams: Promise<{ tab?: string; site?: string; filter?: string; note?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const tab = TABS.some(([t]) => t === sp.tab) ? sp.tab! : "inbox";
  const site: Site = sp.site === "gk" ? "gk" : "graphikardia";
  const q = (o: Record<string, string>) => "?" + new URLSearchParams({ tab, site, ...o }).toString();
  let messages: Awaited<ReturnType<typeof data.listMessages>> = [];
  let inboxError = "";
  try {
    messages = await data.listMessages();
  } catch (e) {
    inboxError = GH ? "Couldn't read the inbox repo. Check GITHUB_TOKEN has access to it." : String(e);
  }
  const unread = messages.filter((m) => !m.read).length;

  return (
    <div className="gkp-shell">
      <aside className="gkp-side">
        <p className="gkp-brand"><span className="gkp-dot" /> Studio admin</p>
        <nav>
          {TABS.map(([t, l]) => (
            <a key={t} href={q({ tab: t })} className={t === tab ? "on" : ""}>
              {l} {t === "inbox" && unread > 0 && <b>{unread}</b>}
            </a>
          ))}
        </nav>
        <form action={logout}><button className="gkp-ghost">Sign out</button></form>
        <p className="gkp-hint">Signed in as {getAdmin()?.email}</p>
        {GH && <p className="gkp-hint">Saves go to GitHub; the live site updates about 1–2 minutes later.</p>}
      </aside>

      <main className="gkp-main">
        {(tab === "videos" || tab === "content" || tab === "media") && (
          <div className="gkp-switch">
            {(["graphikardia", "gk"] as Site[]).map((s) => (
              <a key={s} href={q({ site: s })} className={s === site ? "on" : ""}>{SITE_LABEL[s]}</a>
            ))}
          </div>
        )}

        {tab === "inbox" && <Inbox all={messages} error={inboxError} filter={sp.filter} q={q} />}
        {tab === "videos" && <Videos site={site} />}
        {tab === "content" && <Content site={site} />}
        {tab === "media" && <Media site={site} />}
        {tab === "resume" && <Resume />}
        {tab === "security" && (
          <section>
            <h1>Security</h1>
            {READONLY ? (
              <div className="gkp-card">
                <h3>On Vercel, your login lives in Vercel&apos;s settings</h3>
                <p>To change the password or authenticator: on your computer run <code>npm run admin:vercel</code>, then replace <code>ADMIN_PASSWORD_HASH</code> and <code>ADMIN_TOTP_SECRET</code> in Vercel → Project → Settings → Environment Variables, and redeploy.</p>
                <p className="gkp-hint">To sign out every device, change <code>SESSION_SECRET</code> there and redeploy.{sp.note === "secret" && " (That's the only way on Vercel.)"}</p>
              </div>
            ) : (
              <div className="gkp-grid2">
                <PasswordForm />
                <form action={signOutEverywhere} className="gkp-card">
                  <h3>Sign out every device</h3>
                  <p>Use this if you signed in on a shared computer or lost a phone.</p>
                  <button className="danger">Sign out everywhere</button>
                </form>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

function Inbox({ all, error, filter, q }: { all: Awaited<ReturnType<typeof data.listMessages>>; error: string; filter?: string; q: (o: Record<string, string>) => string }) {
  const msgs = all.filter((m) => (filter === "gk" ? m.site === "gk" : filter === "graphikardia" ? m.site === "graphikardia" : filter === "starred" ? m.starred : true));
  return (
    <section>
      <div className="gkp-head">
        <h1>Inbox <small>{all.length} messages</small></h1>
        <a className="gkp-btn" href="/api/admin/export">Export CSV</a>
      </div>
      <div className="gkp-switch">
        {[["", "All"], ["graphikardia", "Graphikardia"], ["gk", "GK"], ["starred", "Starred"]].map(([f, l]) => (
          <a key={f} href={q({ tab: "inbox", filter: f })} className={(filter || "") === f ? "on" : ""}>{l}</a>
        ))}
      </div>
      {error && <p className="gkp-err">{error}</p>}
      {!error && msgs.length === 0 && <p className="gkp-empty">No messages yet. Enquiries from both contact forms land here.</p>}
      <ul className="gkp-msgs">
        {msgs.map((m) => (
          <li key={m.id} className={`gkp-card gkp-msg-card ${m.read ? "" : "unread"}`}>
            <div className="gkp-msg-top">
              <strong>{m.name}</strong>
              <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your enquiry")}`}>{m.email}</a>
              <span className={`gkp-tag ${m.site}`}>{m.site === "gk" ? "GK" : "Graphikardia"}</span>
              {m.topic && <span className="gkp-tag">{m.topic}</span>}
              <time>{new Date(m.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}</time>
            </div>
            {m.org && <p className="gkp-org">{m.org}</p>}
            <p className="gkp-body">{m.message}</p>
            <form action={messageAction} className="gkp-row">
              <input type="hidden" name="id" value={m.id} />
              <a className="gkp-btn" href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your enquiry")}`}>Reply</a>
              <button name="op" value={m.read ? "unread" : "read"} className="gkp-ghost">{m.read ? "Mark unread" : "Mark read"}</button>
              <input type="hidden" name="v" value={m.starred ? 0 : 1} />
              <button name="op" value="star" className="gkp-ghost">{m.starred ? "★ Starred" : "☆ Star"}</button>
              <button name="op" value="delete" className="gkp-ghost danger">Delete</button>
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function Videos({ site }: { site: Site }) {
  const vids = await data.listVideos(site);
  return (
    <section>
      <h1>Videos <small>{SITE_LABEL[site]} · {vids.length}</small></h1>
      <VideoUpload site={site} maxMB={data.MAX_UPLOAD_MB} github={GH} />
      <ul className="gkp-vids">
        {vids.map((v, i) => (
          <li key={v.id} className={`gkp-card gkp-vid ${v.visible ? "" : "hidden"}`}>
            {v.poster ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.previewUrl(site, v.poster)} alt="" />
            ) : <video src={data.previewUrl(site, v.src)} muted preload="metadata" />}
            <form action={videoAction} className="gkp-vid-form">
              <input type="hidden" name="id" value={v.id} />
              <input type="hidden" name="site" value={site} />
              <label>Title<input name="title" defaultValue={v.title} /></label>
              <label>Label<input name="tag" defaultValue={v.tag} /></label>
              <input type="hidden" name="v" value={v.visible ? 0 : 1} />
              <div className="gkp-row">
                <button name="op" value="save">Save</button>
                <button name="op" value="up" className="gkp-ghost" disabled={i === 0}>↑</button>
                <button name="op" value="down" className="gkp-ghost" disabled={i === vids.length - 1}>↓</button>
                <button name="op" value="toggle" className="gkp-ghost">{v.visible ? "Hide" : "Show"}</button>
                <a className="gkp-ghost" href={data.previewUrl(site, v.src)} target="_blank">Preview</a>
                <button name="op" value="delete" className="gkp-ghost danger">Delete</button>
              </div>
              {!v.visible && <p className="gkp-hint">Hidden from the site</p>}
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function Content({ site }: { site: Site }) {
  const raw = await data.getContentRaw(site);
  return (
    <section>
      <h1>Text &amp; info <small>{SITE_LABEL[site]}</small></h1>
      <p className="gkp-hint">Every heading, paragraph, service, case study, FAQ, note and SEO field. Open a section, edit, then Save.{GH ? " The site updates about 1–2 minutes after saving." : " Changes are live immediately."}</p>
      {raw ? (
        <>
          <ContentEditor key={site} site={site} initial={raw as never} github={GH} />
          {!GH && (
            <form action={resetContentAction} className="gkp-reset">
              <input type="hidden" name="site" value={site} />
              <button className="gkp-ghost danger">Reset all text to the original version</button>
            </form>
          )}
        </>
      ) : (
        <p className="gkp-empty">No content found yet for this site. {GH ? "Check content/site.json exists in its repo." : `Open ${site === "gk" ? "the GK site" : "graphikardia.com"} once, then refresh.`}</p>
      )}
    </section>
  );
}

async function Media({ site }: { site: Site }) {
  const items = await data.listMedia(site);
  return (
    <section>
      <h1>Photos &amp; media <small>{SITE_LABEL[site]} · {items.length} files</small></h1>
      <MediaUpload site={site} maxMB={data.MAX_UPLOAD_MB} github={GH} />
      <ul className="gkp-vids">
        {items.map((m) => (
          <li key={m.key} className="gkp-card gkp-vid">
            {/\.(mp4|webm)$/.test(m.path) ? <video src={data.previewUrl(site, m.path)} muted preload="metadata" /> : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.previewUrl(site, m.path)} alt="" />
            )}
            <div>
              <p><strong>{m.name}</strong></p>
              <p className="gkp-hint"><code>{m.path}</code> · {(m.size / 1024 / 1024).toFixed(1)} MB</p>
              <form action={removeMedia} className="gkp-row">
                <CopyLink url={m.path} />
                <a className="gkp-ghost" href={data.previewUrl(site, m.path)} target="_blank">Open</a>
                <input type="hidden" name="key" value={m.key} />
                <input type="hidden" name="site" value={site} />
                <button className="gkp-ghost danger">Delete</button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function Resume() {
  const f = await data.getResume();
  return (
    <section>
      <h1>Résumé <small>shown on the GK site</small></h1>
      <div className="gkp-card">
        {f ? (
          <>
            <p>Current: <a href={data.previewUrl("gk", f.path)} target="_blank">{f.name}</a> · {(f.size / 1024).toFixed(0)} KB · updated {new Date(f.updated_at).toLocaleDateString("en-IN")}</p>
            <form action={removeResume}><button className="gkp-ghost danger">Remove résumé from the site</button></form>
          </>
        ) : (
          <p>No résumé uploaded. The download button is hidden on the site until you add one.</p>
        )}
      </div>
      <ResumeUpload maxMB={15} github={GH} />
    </section>
  );
}
