"use client";
import { useState } from "react";

// Each run mirrors a flow we really built. The visitor's message is an example.
const RUNS = [
  { tab: "Clinic", img: "/work/vruksho-d.webp", ask: "I’d like to see an orthopaedic doctor about my knee.", who: "Example booking, on the flow we built for Vruksho Health Care", steps: [["Picks the doctor and the reason", "From the clinic’s own list"], ["Gets a token number", "As soon as the request is sent"], ["Hears back on WhatsApp", "The clinic confirms the slot"]], done: "Request is with the clinic" },
  { tab: "College", img: "/work/kgi-admissions.jpg", ask: "Which management courses can I join after 12th?", who: "Example enquiry, on the flow we built for Koshys Group of Institutions", steps: [["Finds the matching courses", "From the college’s own course list"], ["Saves the enquiry to the CRM", "With the course they asked about"], ["Sends a follow-up email", "So no student waits for a reply"]], done: "Enquiry saved and answered" },
];

export function RunPanel() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const r = RUNS[i];
  return (
    <div className="stage">
    <div className="site" aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {RUNS.map((x, k) => <img key={x.tab} src={x.img} alt="" data-on={k === i} />)}
    </div>
    <div className="run">
      <div className="picks" role="group" aria-label="Choose a business">
        {RUNS.map((x, k) => <button key={x.tab} type="button" aria-pressed={k === i} onClick={() => { setI(k); setN(n + 1); }}>{x.tab}</button>)}
      </div>
      <div className="thread" key={n}>
        <p className="ask">{r.ask}</p>
        <p className="who">{r.who}</p>
        <ol className="steps">
          {r.steps.map(([t, d], k) => (
            <li key={t} style={{ "--i": k } as React.CSSProperties}>
              <svg viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="12" /><path d="M7 12.5l3.4 3.3L17 9" /></svg>
              <div><b>{t}</b><span>{d}</span></div>
            </li>
          ))}
        </ol>
        <div className="done">{r.done}<button type="button" onClick={() => setN(n + 1)}>Play again</button></div>
      </div>
    </div>
    </div>
  );
}
