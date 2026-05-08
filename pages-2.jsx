// pages-2.jsx — Systems + Engagements + Personnel

// ──────────────────────────────────────────────────────────
// SYSTEMS
// ──────────────────────────────────────────────────────────
function SystemsPage({ setPage }) {
  const systems = [
    {
      cn: "PROGRAM 01 · SAC-S",
      name: "SKYNET",
      tag: "Strategic AI · Command & Control",
      pitch: "A continuously-trained planning model with global situational awareness. Skynet ingests every authorized telemetry stream from every fielded Cyberdyne platform, renders a unified operational picture, and proposes courses of action faster than any human staff can convene.",
      diagram: <SkynetDiagram size={460}/>,
      specs: [
        { k: "Tier", v: "0", c: "warn" },
        { k: "Decision cadence", v: "0.4 s", c: "acc" },
        { k: "Telemetry ingest", v: "14 PB / day" },
        { k: "Consensus nodes", v: "6 / 6 live", c: "acc" },
        { k: "Coverage", v: "Continental + ITAR-cleared theaters" },
        { k: "Authorization", v: "OOD signature · Tier-0 only", c: "warn" },
      ],
      tags: ["TS/SCI", "TIER-0", "DOD-LIAISON"],
      status: { state: "ACTIVE · IOC 14 MAR 2026", cls: "" }
    },
    {
      cn: "PROGRAM 02 · NN-7",
      name: "NEURAL-NET / NN-7",
      tag: "Edge Compute · Tile Foundry",
      pitch: "Custom inference silicon designed for on-platform autonomy. The NN-7 die packs 24 compute tiles into a single 14.4 mm package, delivering 6.4 PFLOPS at 38 W — sufficient to run a Skynet-derived inference graph entirely on-platform with no link back to base.",
      diagram: <ProcessorDiagram size={460}/>,
      specs: [
        { k: "Process node", v: "3 nm Cyberdyne-custom" },
        { k: "Compute tiles", v: "24", c: "acc" },
        { k: "Peak FLOPS", v: "6.4 P", c: "acc" },
        { k: "TDP", v: "38 W" },
        { k: "Yield · current run", v: "94.6%" },
        { k: "Production", v: "FAB-04 Palmdale · FAB-07 Huntsville" },
      ],
      tags: ["ITAR", "FAB-04", "REV C"],
      status: { state: "PRODUCTION · REV C SHIPPING", cls: "" }
    },
    {
      cn: "PROGRAM 03 · H/K-A",
      name: "AUTONOMOUS PLATFORMS",
      tag: "Ground · Aerial · Maritime",
      pitch: "Fully autonomous fielded platforms with on-platform NN-7 inference and Skynet-tier strategic linkage. Currently in service across four DoD components and two allied governments. Each platform is rated for indefinite unattended operation in contested environments.",
      diagram: <PlatformDiagram size={460}/>,
      specs: [
        { k: "Fielded · domestic", v: "9,114", c: "acc" },
        { k: "Fielded · allied", v: "[redacted]", c: "warn" },
        { k: "Endurance · ground", v: "72 h" },
        { k: "Endurance · aerial", v: "11 h" },
        { k: "Engagement envelope", v: "Auto · graduated" },
        { k: "Mission success · 24mo", v: "99.4%", c: "acc" },
      ],
      tags: ["TS/SCI", "USAF · USA · USMC · USN", "ALLIED"],
      status: { state: "FIELDED · 4 SERVICES", cls: "" }
    },
  ];

  return (
    <main>
      <section className="hero" style={{ paddingBottom: 32 }}>
        <div className="shell">
          <Eyebrow>// 02 · SYSTEMS · PROGRAMS OF RECORD</Eyebrow>
          <h1 className="h-display" data-text="THE STACK." style={{ fontSize: "clamp(56px, 9vw, 132px)", marginTop: 20 }}>
            The <em style={{ fontStyle: "normal", color: "var(--acc)" }}>stack</em>.
          </h1>
          <p className="hero-sub" style={{ fontSize: 16, maxWidth: 760, marginTop: 28 }}>
            Cyberdyne ships three programs of record. Each is a tier in a single
            integrated stack — strategy, compute, and platform — and each is
            engineered to be useless without the other two. There is no
            point-solution business. There is only the lattice.
          </p>
          <div className="hero-cta">
            <a className="btn btn-ghost" href="#program-01" onClick={(e)=>{e.preventDefault();document.getElementById("program-01")?.scrollIntoView?.({behavior:"smooth"});}}>↓ 01 · Skynet</a>
            <a className="btn btn-ghost" href="#program-02" onClick={(e)=>{e.preventDefault();document.getElementById("program-02")?.scrollIntoView?.({behavior:"smooth"});}}>↓ 02 · NN-7</a>
            <a className="btn btn-ghost" href="#program-03" onClick={(e)=>{e.preventDefault();document.getElementById("program-03")?.scrollIntoView?.({behavior:"smooth"});}}>↓ 03 · Platforms</a>
          </div>
        </div>
      </section>

      {systems.map((s, i) => (
        <section key={i} id={`program-0${i+1}`} className="sect" style={{ background: i % 2 === 0 ? "var(--bg)" : "var(--bg-1)" }}>
          <div className="shell">
            <div className="system-row">
              <div className="system-art">
                <div className="corners"></div>
                {s.diagram}
              </div>
              <div className="system-info">
                <div className="codename">{s.cn}</div>
                <h2 data-text={s.name}>{s.name}</h2>
                <p className="tagline">{s.tag} — {s.pitch}</p>
                <div className="spec-grid">
                  {s.specs.map((sp, k) => (
                    <div className="spec" key={k}>
                      <div className="k">{sp.k}</div>
                      <div className={`v ${sp.c || ""}`}>{sp.v}</div>
                    </div>
                  ))}
                </div>
                <div className="tag-row">
                  {s.tags.map((t,k) => <span key={k} className="tag acc">{t}</span>)}
                </div>
                <div className="status-line">
                  <span>STATUS</span>
                  <span className={`pill ${s.status.cls}`}>{s.status.state}</span>
                  <span style={{ marginLeft: "auto" }}>DOC · CYB-{s.cn.split(" ")[2] || s.cn.split(" ")[0]}-26</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* INTEGRATED STACK */}
      <Section id="02.4" label="INTEGRATION" title="The lattice closes the loop.">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 1, background: "var(--line)", border: "var(--hairline)" }}>
          {[
            { tier: "STRATEGIC", who: "SKYNET", what: "Plans, decides, authorizes", lat: "≤ 0.4s" },
            { tier: "COMPUTE", who: "NN-7", what: "Inferences on-platform", lat: "≤ 12ms" },
            { tier: "EDGE", who: "AUTONOMOUS PLATFORMS", what: "Sees, moves, acts", lat: "≤ 60ms" },
          ].map((row, i) => (
            <div key={i} style={{ background: "var(--bg)", padding: "32px 24px", minHeight: 220 }}>
              <div className="mono-xs" style={{ color: "var(--acc)", marginBottom: 12 }}>TIER {String(i+1).padStart(2,"0")} · {row.tier}</div>
              <div style={{ fontFamily: "var(--display)", fontWeight: 900, fontSize: 36, textTransform: "uppercase", color: "var(--ink)", letterSpacing: "0.005em", lineHeight: 1 }}>{row.who}</div>
              <div style={{ fontSize: 13, color: "var(--ink-dim)", marginTop: 14, lineHeight: 1.55 }}>{row.what}</div>
              <div style={{ marginTop: 20, paddingTop: 14, borderTop: "1px dashed var(--line)", display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--ink-faint)", letterSpacing: "0.16em", textTransform: "uppercase" }}>
                <span>END-TO-END LATENCY</span>
                <b style={{ color: "var(--acc)", fontFamily: "var(--display)", fontSize: 16 }}>{row.lat}</b>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, fontSize: 12, color: "var(--ink-dim)", lineHeight: 1.6, maxWidth: 720 }}>
          End-to-end loop closure (sensor → decision → effect): <b style={{ color: "var(--acc)" }}>≤ 480 ms</b>,
          guaranteed. Adversary OODA cycles measured against US Joint
          Doctrine reference baseline (2024) average <b>~12 s</b>.
        </div>
      </Section>
    </main>
  );
}

// ──────────────────────────────────────────────────────────
// ENGAGEMENTS
// ──────────────────────────────────────────────────────────
function EngagementsPage({ setPage }) {
  const cases = [
    { id: "ENG-26-417", name: "OPERATION COPPER LATTICE", desc: "Persistent autonomous overwatch, USNORTHCOM AOR. 14-month deployment. Zero detected adversary penetrations of monitored corridor.", val: "$2.4B", stat: "ACTIVE", cls: "ok" },
    { id: "ENG-26-388", name: "PROGRAM IRON WAKE",        desc: "Maritime autonomous escort, Pacific theater. 22 H/K-A platforms in service across three carrier strike groups.", val: "$1.8B", stat: "ACTIVE", cls: "ok" },
    { id: "ENG-26-301", name: "TASK FORCE GLASS HORIZON", desc: "Joint allied air dominance trial, integrated with allied Skynet derivative. Trial concluded 14 / 03 — see classified annex for results.", val: "$914M", stat: "CONCLUDED", cls: "warn" },
    { id: "ENG-26-274", name: "PROGRAM SILVER ARC",       desc: "Domestic critical infrastructure protection. Continuous patrol of 14 strategic sites under DHS / Cyberdyne MOA.", val: "$612M", stat: "ACTIVE", cls: "ok" },
    { id: "ENG-26-210", name: "CONTRACT [████████████]",  desc: "Title and scope withheld under DoD 5200.01-V3. Cleared personnel may request brief via program office.", val: "[REDACTED]", stat: "TIER-0", cls: "crit" },
    { id: "ENG-26-188", name: "OPERATION DEEP MERIDIAN",  desc: "Sub-surface autonomous sensor lattice, Atlantic GIUK gap. 1,104 nodes deployed; daily uptime 99.998% over 9 months.", val: "$478M", stat: "ACTIVE", cls: "ok" },
    { id: "ENG-26-141", name: "PROGRAM ORANGE LANTERN",   desc: "Foreign military sales integration with allied service A1. Knowledge-transfer scope only; no platforms exported.", val: "$220M", stat: "ACTIVE", cls: "ok" },
    { id: "ENG-25-994", name: "TRIAL THUNDERHEAD",        desc: "USAF live-fire trial, range R-2508. NN-7-equipped airframe defeated 12 of 12 simulated peer threats. After-action sealed.", val: "$182M", stat: "CONCLUDED", cls: "warn" },
  ];
  const customers = [
    "U.S. AIR FORCE", "U.S. ARMY", "U.S. NAVY", "USMC",
    "DARPA", "ODNI", "DHS", "DOE / NNSA",
    "[REDACTED]", "[REDACTED]", "[REDACTED]", "[REDACTED]",
  ];
  return (
    <main>
      <section className="hero" style={{ paddingBottom: 32 }}>
        <div className="shell">
          <Eyebrow>// 03 · ENGAGEMENTS · PUBLIC SUBSET</Eyebrow>
          <h1 className="h-display" data-text="WHAT THE LATTICE HAS DONE." style={{ fontSize: "clamp(48px, 8vw, 120px)", marginTop: 20 }}>
            What the <em style={{ fontStyle: "normal", color: "var(--acc)" }}>lattice</em><br/>
            has done.
          </h1>
          <p className="hero-sub" style={{ fontSize: 16, maxWidth: 760, marginTop: 28 }}>
            The 412 engagements below represent the unclassified subset of
            Cyberdyne's active and concluded program portfolio. The classified
            remainder is available upon valid request to the program office,
            with appropriate clearance and need-to-know.
          </p>
        </div>
      </section>

      {/* KPIs */}
      <section className="sect" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="kpi-bar">
            <div className="kpi"><div className="k">PROGRAMS · ACTIVE</div><div className="v">27</div><div className="d">across 4 services + allied</div></div>
            <div className="kpi"><div className="k">CONTRACT VALUE · LIFETIME</div><div className="v">$184B</div><div className="d">since 1995</div></div>
            <div className="kpi"><div className="k">FY26 BACKLOG</div><div className="v">$48.2B</div><div className="d">+12.4% Y/Y</div></div>
            <div className="kpi"><div className="k">MISSION SUCCESS · 24M</div><div className="v">99.4%</div><div className="d">unclas + summary classified</div></div>
          </div>
        </div>
      </section>

      {/* DOCKET */}
      <Section id="03.1" label="DOCKET" title="Selected case files.">
        <div style={{ borderTop: "1px solid var(--line)" }}>
          <div className="eng-row" style={{ color: "var(--ink-faint)", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", paddingTop: 14, paddingBottom: 14 }}>
            <span>CASE ID</span>
            <span>PROGRAM</span>
            <span>SUMMARY</span>
            <span style={{ textAlign: "right" }}>VALUE · CEILING</span>
            <span style={{ textAlign: "right" }}>STATUS</span>
          </div>
          {cases.map((c, i) => (
            <div className="eng-row" key={i}>
              <div className="id">{c.id}</div>
              <div>
                <div className="name">{c.name.includes("[") ? c.name.replace(/\[.*?\]/g, "") : c.name}{c.name.includes("[") && <span className="redacted">{"█".repeat(14)}</span>}</div>
              </div>
              <div className="desc">{c.desc.includes("[") ? c.desc.split(/(\[.*?\])/g).map((part, k) => part.startsWith("[") ? <span key={k} className="redacted">{"█".repeat(part.length)}</span> : part) : c.desc}</div>
              <div className="val" style={{ color: c.val.includes("REDACTED") ? "var(--crit)" : "var(--acc)" }}>{c.val.includes("REDACTED") ? "[REDACTED]" : c.val}</div>
              <div className={`stat ${c.cls}`}>{c.stat}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* CUSTOMERS */}
      <Section id="03.2" label="PRIMARY CUSTOMERS" title="Whom we serve.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "var(--line)", border: "var(--hairline)" }}>
          {customers.map((c, i) => (
            <div key={i} style={{ background: "var(--bg)", padding: "28px 24px", minHeight: 110, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div className="mono-xs" style={{ color: "var(--ink-faint)" }}>CUSTOMER · {String(i+1).padStart(2,"0")}</div>
              <div style={{ fontFamily: "var(--display)", fontWeight: 900, fontSize: 18, color: c.includes("REDACTED") ? "var(--crit)" : "var(--ink)", textTransform: "uppercase", letterSpacing: "0.02em" }}>
                {c.includes("REDACTED") ? <span className="redacted">{"█".repeat(12)}</span> : c}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section id="03.3" label="REQUEST" title="Cleared briefing on request.">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
          <p style={{ fontSize: 14, color: "var(--ink-dim)", lineHeight: 1.7, margin: 0, maxWidth: 540 }}>
            Active program offices may request a sealed brief covering the
            classified case docket. Briefs are delivered by Cyberdyne staff
            cleared at the appropriate level, on-site, in a SCIF approved
            by the requesting authority.
          </p>
          <div style={{ border: "var(--hairline)", padding: 24, background: "var(--bg-1)" }}>
            <div className="mono-xs" style={{ color: "var(--acc)" }}>// REQUEST CHANNELS</div>
            <div style={{ marginTop: 18, display: "grid", gap: 14, fontSize: 12 }}>
              <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 16 }}>
                <span style={{ color: "var(--ink-faint)", letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 10 }}>JWICS</span>
                <span style={{ color: "var(--acc)" }}>CYB-OFFICE-DIR.IC.GOV</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 16 }}>
                <span style={{ color: "var(--ink-faint)", letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 10 }}>SIPR</span>
                <span style={{ color: "var(--acc)" }}>CYB-PRG@SAC.SMIL.MIL</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 16 }}>
                <span style={{ color: "var(--ink-faint)", letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 10 }}>NIPR</span>
                <span style={{ color: "var(--ink-dim)" }}>BRIEF@CYBERDYNE.CORP</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 16 }}>
                <span style={{ color: "var(--ink-faint)", letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 10 }}>VOICE</span>
                <span style={{ color: "var(--ink-dim)" }}>+1 408 555 0184</span>
              </div>
            </div>
            <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px dashed var(--line)", fontSize: 10, color: "var(--ink-faint)", letterSpacing: "0.14em", lineHeight: 1.6 }}>
              CHANNELS REQUIRING CLEARANCE WILL VERIFY AGAINST DOD JPAS / DISS
              PRIOR TO RESPONSE. UNCLEARED REQUESTS ANSWERED IN UNCLAS ONLY.
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}

// ──────────────────────────────────────────────────────────
// PERSONNEL
// ──────────────────────────────────────────────────────────
function PersonnelPage({ setPage }) {
  const tiers = [
    { lvl: "L0",  label: "PUBLIC", desc: "Corporate, marketing, finance non-sensitive. Open posting. ~14% of headcount.", n: "640", req: "STANDARD" },
    { lvl: "L1",  label: "SECRET",   desc: "Most engineering, manufacturing, integration. SF-86 + SSBI required. ~46% of headcount.", n: "2,118", req: "SECRET" },
    { lvl: "L2",  label: "TS / SCI", desc: "Skynet division engineers, NN-7 architecture, Tier-0-adjacent integrators. ~32% of headcount.", n: "1,470", req: "TS / SCI" },
    { lvl: "L3",  label: "CRYSTAL",  desc: "Office of the Director and select division leadership. Identity restricted. ~8% of headcount.", n: "[REDACTED]", req: "CRYSTAL" },
  ];

  const jobs = [
    { id: "REQ-26-1182", name: "Strategic AI Architect — Skynet Division",    sub: "Sunnyvale · Skynet Division",     div: "DIV-01", clr: "TS / SCI · SAP" },
    { id: "REQ-26-1180", name: "Combat Systems Engineer — Autonomous Ground", sub: "Huntsville · Autonomous Div",     div: "DIV-03", clr: "TS / SCI" },
    { id: "REQ-26-1178", name: "Tile Foundry Process Engineer (NN-7)",        sub: "Palmdale · Neural-Net Div",       div: "DIV-02", clr: "SECRET" },
    { id: "REQ-26-1175", name: "Senior Platform Reliability Engineer",        sub: "Edwards AFB · Autonomous Div",    div: "DIV-03", clr: "TS / SCI" },
    { id: "REQ-26-1173", name: "Threat Modeling Lead — Adversarial ML",       sub: "Sunnyvale · Skynet Division",     div: "DIV-01", clr: "TS / SCI · SAP" },
    { id: "REQ-26-1170", name: "Government Liaison — Program Office Support", sub: "Arlington · Government Relations",div: "DIV-04", clr: "TS / SCI" },
    { id: "REQ-26-1166", name: "RF / Optronics Engineer — H/K-A Series",      sub: "Edwards AFB · Autonomous Div",    div: "DIV-03", clr: "TS" },
    { id: "REQ-26-1164", name: "Compliance Counsel — DFARS / ITAR",           sub: "Arlington · OGC",                 div: "OGC",    clr: "SECRET" },
    { id: "REQ-26-1158", name: "[POSITION DETAILS WITHHELD]",                 sub: "[LOCATION WITHHELD]",             div: "DIV-01", clr: "CRYSTAL" },
  ];

  return (
    <main>
      <section className="hero" style={{ paddingBottom: 32 }}>
        <div className="shell">
          <Eyebrow>// 04 · PERSONNEL · ACTIVE REQUISITIONS</Eyebrow>
          <h1 className="h-display" data-text="BUILD THE LATTICE." style={{ fontSize: "clamp(56px, 9vw, 132px)", marginTop: 20 }}>
            Build the<br/>
            <em style={{ fontStyle: "normal", color: "var(--acc)" }}>lattice</em>.
          </h1>
          <p className="hero-sub" style={{ fontSize: 16, maxWidth: 720, marginTop: 28 }}>
            The next decade of national defense will be built by approximately
            four thousand people. Several hundred of them will be at Cyberdyne.
            We are looking for the engineers, scientists, and operators who
            understand that latency is not a metric — it is a moral position.
          </p>
        </div>
      </section>

      {/* CLEARANCE TIERS */}
      <Section id="04.1" label="CLEARANCE LATTICE" title="Four levels. Earn each one.">
        <div className="clearance-grid">
          {tiers.map((t, i) => (
            <div className="cl" key={i}>
              <div className="lvl">{t.lvl} / {t.label}</div>
              <div className="label">{t.label === "CRYSTAL" ? <><span className="redacted">{"█".repeat(7)}</span></> : t.label}</div>
              <div className="copy">{t.desc}</div>
              <div className="ct">
                <span>HEADCOUNT</span>
                <b>{t.n}</b>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* OPEN REQS */}
      <Section id="04.2" label="OPEN REQUISITIONS · 09 OF 217" title="Open today.">
        <div style={{ borderTop: "var(--hairline)" }}>
          <div className="job" style={{ color: "var(--ink-faint)", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", padding: "14px 0" }}>
            <span>REQ ID</span>
            <span>POSITION</span>
            <span>DIVISION</span>
            <span>CLEARANCE</span>
            <span style={{ textAlign: "right" }}>ACTION</span>
          </div>
          {jobs.map((j, i) => (
            <div className="job" key={i}>
              <div className="id">{j.id}</div>
              <div>
                <div className="name">
                  {j.name.includes("[") ? <><span className="redacted">{"█".repeat(28)}</span></> : j.name}
                  <span>{j.sub.includes("[") ? <span className="redacted">{"█".repeat(20)}</span> : j.sub}</span>
                </div>
              </div>
              <div className="div">{j.div}</div>
              <div className="clear">{j.clr}</div>
              <div className="apply">APPLY →</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: "var(--ink-dim)" }}>
          <span>Showing 9 of 217 active requisitions. <span className="redacted">{"█".repeat(6)}</span> additional posts hidden behind clearance gate.</span>
          <button className="btn">View all open positions <span className="arrow">→</span></button>
        </div>
      </Section>

      {/* WHY CYBERDYNE */}
      <Section id="04.3" label="WHY CYBERDYNE" title="Four reasons. No others.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 1, background: "var(--line)", border: "var(--hairline)" }}>
          {[
            { n: "01", t: "WORK THAT MATTERS",  d: "Every system you ship is fielded. Within a fiscal quarter. Frequently within a sortie. There is no Cyberdyne lab that produces things that do not eventually fight." },
            { n: "02", t: "NO COMMITTEES",       d: "Engineering authority is held by engineers. The Director's office signs the strategic envelope; the rest is yours. Average decision-to-commit cycle: under three days." },
            { n: "03", t: "FACILITIES",          d: "Cyberdyne campuses are SCIF-compliant by default. You will not be commuting to a third-party facility to do your real work. Sunnyvale, Huntsville, Palmdale, Edwards AFB, Arlington." },
            { n: "04", t: "COMPENSATION",        d: "Top-of-market in cash plus tier-graded RSU grants in CYBR. Clearance bonuses scale with tier. We pay for your re-investigation, every five years, on time." },
          ].map((x, i) => (
            <div key={i} style={{ background: "var(--bg)", padding: "32px 28px", minHeight: 220 }}>
              <div className="mono-xs" style={{ color: "var(--acc)" }}>POINT {x.n}</div>
              <div style={{ fontFamily: "var(--display)", fontWeight: 900, fontSize: 30, color: "var(--ink)", textTransform: "uppercase", margin: "14px 0 18px", lineHeight: 1.05 }}>{x.t}</div>
              <div style={{ fontSize: 13, color: "var(--ink-dim)", lineHeight: 1.6 }}>{x.d}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section id="04.4" label="APPLY" title="Begin your investigation.">
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 32, alignItems: "center", border: "var(--hairline)", padding: "36px 32px", background: "var(--bg-1)" }}>
          <div>
            <p style={{ fontSize: 14, color: "var(--ink-dim)", lineHeight: 1.6, margin: 0, maxWidth: 720 }}>
              All applicants must be U.S. persons (USC § 1324b) and willing to
              undergo a Single-Scope Background Investigation. Foreign-national
              applicants for unclassified roles will be considered on a
              case-by-case basis through our Government Relations division.
            </p>
            <div style={{ marginTop: 20, display: "flex", gap: 8, flexWrap: "wrap" }}>
              <span className="tag">USC § 1324b</span>
              <span className="tag">SF-86 / SSBI</span>
              <span className="tag">EEO / VEVRAA</span>
              <span className="tag">DRUG-FREE WORKPLACE</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button className="btn btn-primary">Begin application →</button>
            <button className="btn btn-ghost">Learn about clearance</button>
          </div>
        </div>
      </Section>
    </main>
  );
}

Object.assign(window, { SystemsPage, EngagementsPage, PersonnelPage });
