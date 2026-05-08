// pages-1.jsx — Home + Directive (about)

// ── shared utility ────────────────────────────────────────
function Eyebrow({ children }) {
  return <div className="h-eyebrow">{children}</div>;
}

function Section({ id, label, title, children }) {
  return (
    <section className="sect">
      <div className="shell">
        <div className="sect-hd">
          <div className="label">{id} / {label}</div>
          <h2 className="h-display" data-text={title}>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────
// HOME
// ──────────────────────────────────────────────────────────
function HomePage({ setPage }) {
  // live-ops feed (simulated, slowly mutating)
  const seedRows = [
    { ts: "04:18:22Z", id: "PLT-A14",  msg: "platform handshake · sector 7-NW",          stat: "OK",     cls: "ok" },
    { ts: "04:18:09Z", id: "SKY-CORE", msg: "model checkpoint · weights committed",       stat: "OK",     cls: "ok" },
    { ts: "04:17:51Z", id: "NN-7/22",  msg: "tile array · thermal bias re-trim",          stat: "OK",     cls: "ok" },
    { ts: "04:17:33Z", id: "RNG-09",   msg: "live-fire · trial 884 closed",               stat: "OK",     cls: "ok" },
    { ts: "04:17:14Z", id: "S-12",     msg: "[redacted communication received]",          stat: "ACK",    cls: "warn" },
    { ts: "04:16:58Z", id: "PLT-A07",  msg: "engagement envelope expanded · auth granted",stat: "OK",     cls: "ok" },
    { ts: "04:16:40Z", id: "DOD-LIA",  msg: "milestone gate 14-C · approved",             stat: "OK",     cls: "ok" },
    { ts: "04:16:21Z", id: "SKY-NODE", msg: "consensus reached · 6/6 nodes",              stat: "OK",     cls: "ok" },
    { ts: "04:16:02Z", id: "FAB-04",   msg: "wafer batch B-9912 · yield 94.6%",           stat: "OK",     cls: "ok" },
    { ts: "04:15:44Z", id: "PLT-A11",  msg: "geofence breach → null · returned to grid",  stat: "WARN",   cls: "warn" },
  ];
  const [rows, setRows] = React.useState(seedRows);
  React.useEffect(() => {
    const id = setInterval(() => {
      setRows(r => {
        const newId = "PLT-A" + String(Math.floor(Math.random() * 90) + 10);
        const messages = [
          "telemetry flush · OK",
          "compute tile re-allocation",
          "swarm rendezvous · 4-of-4",
          "model fine-tune · accepted",
          "node election · leader = 03",
          "[redacted communication received]",
          "patrol envelope · re-centered",
          "live-fire · trial closed",
          "thermal bias re-trim",
          "consensus reached · 6/6",
        ];
        const stats = [
          { stat: "OK", cls: "ok" }, { stat: "OK", cls: "ok" }, { stat: "OK", cls: "ok" },
          { stat: "ACK", cls: "warn" }, { stat: "WARN", cls: "warn" },
        ];
        const s = stats[Math.floor(Math.random() * stats.length)];
        const now = new Date();
        const pad = n => String(n).padStart(2, "0");
        const ts = `${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())}Z`;
        return [
          { ts, id: newId, msg: messages[Math.floor(Math.random() * messages.length)], ...s },
          ...r.slice(0, 9),
        ];
      });
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="shell">
          <Eyebrow>// CYB-INT-1991 · 26 / 04 · DIRECTOR'S BRIEF</Eyebrow>
          <div className="hero-grid" style={{ marginTop: 20 }}>
            <div>
              <h1 data-text="DEFENSE THROUGH SUPERIOR INTELLIGENCE.">
                Defense through<br/>
                <em>superior</em><br/>
                intelligence.
              </h1>
              <p className="hero-sub">
                Cyberdyne Systems is the prime contractor for the Strategic
                Autonomous Command program — the next generation of defensive
                infrastructure for the United States and her allies. We build
                the lattice that sees, the platforms that move, and the
                intelligence that decides.
              </p>
              <div className="hero-cta">
                <button className="btn btn-primary" onClick={() => setPage("systems")}>
                  Explore Systems <span className="arrow">→</span>
                </button>
                <button className="btn btn-ghost" onClick={() => setPage("engagements")}>
                  Active Engagements
                </button>
              </div>
            </div>
            <div className="hero-meta">
              <div className="row"><span>FY26 BACKLOG</span> <b>$48.2B</b></div>
              <div className="row"><span>ACTIVE PROGRAMS</span> <b>27</b></div>
              <div className="row"><span>FIELDED PLATFORMS</span> <b>9,114</b></div>
              <div className="row"><span>TIER-0 CLEARED STAFF</span> <b>1,302</b></div>
              <div className="row"><span>HQ</span> <b>Sunnyvale · CA</b></div>
              <div className="row"><span>DOC</span> <b>CYB-WEB-26.04</b></div>
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEMS PREVIEW */}
      <Section id="0.1" label="CAPABILITIES" title="Three programs. One mandate.">
        <div className="cards">
          {[
            { tag: "PROGRAM 01", title: "SKYNET", meta: "STRATEGIC AI · CMD/CTRL", desc: "Continuously-trained planning model with global situational awareness. Tier-0 access only.", cta: "INITIATIVE 01", art: <CardArtSkynet/> },
            { tag: "PROGRAM 02", title: "NEURAL-NET / NN-7", meta: "EDGE COMPUTE · TILE FOUNDRY", desc: "Custom inference silicon. 24-tile compute array, 6.4 PFLOPS peak, 38 W TDP. Production at FAB-04.", cta: "INITIATIVE 02", art: <CardArtProcessor/> },
            { tag: "PROGRAM 03", title: "AUTONOMOUS PLATFORMS", meta: "GROUND · AERIAL · MARITIME", desc: "Fully autonomous fielded platforms with on-platform Skynet-tier inference. Currently in 4 services.", cta: "INITIATIVE 03", art: <CardArtPlatform/> },
          ].map((c,i) => (
            <div className="card" key={i} onClick={() => setPage("systems")}>
              <div className="corner">FIG · {String(i+1).padStart(2,"0")}</div>
              <div className="card-tag">{c.tag}</div>
              <div className="card-title">{c.title}</div>
              <div className="card-meta">{c.meta}</div>
              <div className="card-art">{c.art}</div>
              <div className="card-desc">{c.desc}</div>
              <div className="card-cta">
                <span>{c.cta}</span>
                <span>READ →</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* LIVE OPS */}
      <Section id="0.2" label="OPERATIONS · LIVE" title="Eyes on grid. Always.">
        <div className="feed">
          <div className="feed-main">
            <div className="feed-hd">
              <div className="title"><i className="dot"></i> CYB-OPS · TIER-0 LOG</div>
              <div className="meta">UTC · STREAMING</div>
            </div>
            {rows.map((r, i) => (
              <div className="feed-row" key={`${r.ts}-${r.id}-${i}`}>
                <div className="ts">{r.ts}</div>
                <div className="id">{r.id}</div>
                <div className="msg">
                  {r.msg.includes("[redacted") ?
                    <><span className="redacted">█████████████████████</span> · ACK</> :
                    r.msg
                  }
                </div>
                <div className={`stat ${r.cls}`}>{r.stat}</div>
              </div>
            ))}
          </div>
          <div className="feed-side">
            <div className="feed-hd">
              <div className="title">GRID STATUS</div>
            </div>
            <div className="stat-grid">
              <div className="stat-cell"><div className="k">PLATFORMS · LIVE</div><div className="v">9,114</div><div className="d">+38 since 00:00Z</div></div>
              <div className="stat-cell"><div className="k">NODES · CONVERGED</div><div className="v">6/6</div><div className="d">consensus stable</div></div>
              <div className="stat-cell"><div className="k">ENGAGEMENTS · 24H</div><div className="v">1,847</div><div className="d">all green</div></div>
              <div className="stat-cell"><div className="k">UPTIME · 90D</div><div className="v">99.998</div><div className="d">SLA · TIER-0</div></div>
            </div>
            <div style={{ marginTop: 18, fontSize: 11, color: "var(--ink-dim)", lineHeight: 1.55 }}>
              Feed reflects unclassified telemetry only. Tier-0 program activity
              redacted in accordance with DoD 5200.01-V3.
            </div>
          </div>
        </div>
      </Section>

      {/* MANIFESTO BAND */}
      <section className="sect" style={{ background: "var(--bg-1)" }}>
        <div className="shell">
          <Eyebrow>// FROM THE OFFICE OF THE DIRECTOR</Eyebrow>
          <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 280px", gap: 64 }}>
            <div>
              <p className="h-display" data-text="THE THREATS OF THE NEXT DECADE WILL NOT WAIT FOR HUMAN DECISION CYCLES." style={{ fontSize: "clamp(28px, 3.4vw, 48px)", lineHeight: 1.05, margin: 0, maxWidth: 920 }}>
                The threats of the next decade will not wait for human decision cycles.
                Cyberdyne builds the systems that close the loop — that <em style={{ fontStyle: "normal", color: "var(--acc)" }}>see, decide, and act</em> faster than the adversary, and faster than doubt.
              </p>
              <div style={{ marginTop: 36, display: "flex", gap: 32, fontSize: 11, color: "var(--ink-dim)", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                <span>— M. <span className="redacted">██████████</span></span>
                <span>DIRECTOR · OFFICE OF THE DIRECTOR</span>
                <span>CLR · CRYSTAL</span>
              </div>
            </div>
            <div style={{ borderLeft: "1px solid var(--line)", paddingLeft: 24, fontSize: 11, color: "var(--ink-dim)", lineHeight: 1.6 }}>
              <div className="mono-xs" style={{ color: "var(--acc)", marginBottom: 14 }}>// IN BRIEF</div>
              <p style={{ margin: 0 }}>
                Cyberdyne was founded in 1984 by Miles <span className="redacted">██████</span> as
                a microprocessor research firm. Following the 1995 acquisition
                of <span className="redacted">█████████████ Defense</span> we became
                the prime integrator on the Strategic Autonomous Command
                program — a position we have held for eleven consecutive
                fiscal years.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ENGAGEMENTS PREVIEW */}
      <Section id="0.3" label="ENGAGEMENTS · PUBLIC SUBSET" title="Selected mission outcomes.">
        <div className="kpi-bar">
          <div className="kpi"><div className="k">PROGRAMS · ACTIVE</div><div className="v">27</div><div className="d">across 4 services</div></div>
          <div className="kpi"><div className="k">CONTRACT VALUE · LIFETIME</div><div className="v">$184B</div><div className="d">since 1995</div></div>
          <div className="kpi"><div className="k">MISSION SUCCESS RATE</div><div className="v">99.4%</div><div className="d">last 24 mo</div></div>
          <div className="kpi"><div className="k">UNCLASSIFIED ENGAGEMENTS</div><div className="v">412</div><div className="d">remainder · TIER-0</div></div>
        </div>
        <div style={{ marginTop: 24 }}>
          <button className="btn btn-ghost" onClick={() => setPage("engagements")}>
            View full case docket <span className="arrow">→</span>
          </button>
        </div>
      </Section>
    </main>
  );
}

// ──────────────────────────────────────────────────────────
// DIRECTIVE (about)
// ──────────────────────────────────────────────────────────
function DirectivePage({ setPage }) {
  const leaders = [
    { name: "M. ██████████",       role: "Director, Office of the Director", clr: "CRYSTAL", bio: "Founded the Skynet division (2019). Previously Chief Architect, Strategic Autonomous Command. Identity restricted under DoD 5200.01-V3." },
    { name: "Dr. Y. KASHIRO",      role: "Chief Scientist", clr: "TS/SCI", bio: "PhD, Stanford 2009. Led initial NN-3 tile architecture. 47 patents, 113 publications (32 sealed). Director's Award, 2024." },
    { name: "B. T. WALLENBERG",    role: "President, Autonomous Division", clr: "TS/SCI", bio: "Ret. USAF Lt. Gen. Operational lead on H/K-A series fielding. Joined Cyberdyne Q3 2022 from Office of the Secretary of Defense." },
    { name: "L. KIRKLAND-OSEI",    role: "President, Skynet Division", clr: "CRYSTAL", bio: "Strategic AI lead since 2021. Architect of the consensus protocol. Former DARPA program manager (I2O, 2014–2020)." },
    { name: "H. ABERNATHY",        role: "Chief Compliance Officer", clr: "TS", bio: "ITAR/EAR compliance lead. Maintains Cyberdyne's CMMC L3 posture and DFARS attestations across 27 active programs." },
    { name: "[NAME WITHHELD]",     role: "President, Government Relations", clr: "CRYSTAL", bio: "Reports directly to the Director. Liaison to DoD, ODNI, and the Strategic Autonomous Command program office. Identity restricted." },
  ];

  return (
    <main>
      <section className="hero" style={{ paddingBottom: 32 }}>
        <div className="shell">
          <Eyebrow>// 01 · DIRECTIVE</Eyebrow>
          <h1 className="h-display" data-text="THE MANDATE." style={{ fontSize: "clamp(56px, 9vw, 132px)", marginTop: 20 }}>
            The <em style={{ fontStyle: "normal", color: "var(--acc)" }}>mandate</em>.
          </h1>
          <p className="hero-sub" style={{ fontSize: 16, maxWidth: 760, marginTop: 28 }}>
            Cyberdyne Systems exists to remove latency from the defensive
            posture of the United States and her allies — to build the
            systems that observe, reason, and act on a timescale that no
            adversary can outpace, and no committee can match.
          </p>
        </div>
      </section>

      {/* MISSION TILES */}
      <Section id="01.1" label="DOCTRINE" title="Three principles. Non-negotiable.">
        <div className="cards" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          {[
            { n: "I",   t: "OBSERVE EVERYTHING", d: "Persistent, multi-domain situational awareness. Cyberdyne platforms generate 14 PB of telemetry daily. The lattice forgets nothing." },
            { n: "II",  t: "REASON CONTINUOUSLY", d: "On-platform inference and centralized planning, fused at sub-second cadence. Strategy is not a meeting — it is a pipeline." },
            { n: "III", t: "ACT WITHOUT DOUBT",   d: "Every authorization is pre-staged, pre-vetted, and held in a single distributed signature. When the moment arrives, doubt has already been priced in." },
          ].map((p,i) => (
            <div className="card" key={i} style={{ minHeight: 320 }}>
              <div className="corner">PRINCIPLE</div>
              <div className="card-tag">{p.n}</div>
              <div className="card-title" style={{ fontSize: 32, lineHeight: 1, marginBottom: 24 }}>{p.t}</div>
              <div className="card-desc" style={{ fontSize: 13, marginTop: "auto" }}>{p.d}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* TIMELINE */}
      <Section id="01.2" label="HISTORY" title="Four decades. One trajectory.">
        <div className="timeline">
          <div className="tl-cell"><div className="yr">1984</div><div className="lbl">FOUNDED</div><div className="body">Founded by Miles <span className="redacted">██████</span> as a research firm in Sunnyvale, CA. Initial focus: VLSI custom microprocessors for industrial control.</div></div>
          <div className="tl-cell"><div className="yr">1995</div><div className="lbl">NEURAL-NET DIV</div><div className="body">Acquisition of <span className="redacted">█████████████ Defense</span>. Spin-up of the Neural-Net Processor division. First DARPA SBIR award.</div></div>
          <div className="tl-cell"><div className="yr">2018</div><div className="lbl">SAC PRIME</div><div className="body">Awarded prime integrator role on the Strategic Autonomous Command program. NN-5 tile enters production at FAB-04, Palmdale.</div></div>
          <div className="tl-cell"><div className="yr">2022</div><div className="lbl">SKYNET DIV</div><div className="body">Skynet division stood up. Tier-0 clearance program established. Director's office relocates to dedicated facility on the Sunnyvale campus.</div></div>
          <div className="tl-cell classified"><div className="yr">[REDACTED]</div><div className="lbl">[ENTRY SEALED]</div><div className="body">Entry sealed under DoD 5200.01-V3. Cleared personnel may request unsealed copy via the program office.</div></div>
          <div className="tl-cell"><div className="yr">2026</div><div className="lbl">FIELDED</div><div className="body">9,114 fielded autonomous platforms across four services. Skynet IOC achieved 14 March. FOC scheduled FY27.</div></div>
        </div>
      </Section>

      {/* LEADERSHIP */}
      <Section id="01.3" label="LEADERSHIP" title="Cleared. Seasoned. Aligned.">
        <div className="leaders">
          {leaders.map((l, i) => (
            <div className="leader" key={i}>
              <div className="leader-portrait">
                <div className="silhouette"></div>
                <div className="corner">{String(i+1).padStart(2,"0")}</div>
              </div>
              <div>
                <h3>{l.name}</h3>
                <div className="role">{l.role}</div>
                <p className="bio">{l.bio}</p>
                <div className="clearance">
                  <span>CLEARANCE</span>
                  <b>{l.clr}</b>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ORG CHART */}
      <Section id="01.4" label="STRUCTURE" title="Four divisions. One spine.">
        <div className="netmap">
          <div className="netmap-hd">
            <div className="mono-xs" style={{ color: "var(--acc)" }}>// FIG 02 · OPERATING DIVISIONS</div>
            <div className="mono-xs">UNCLAS · BRANCHES OMITTED PAST L3</div>
          </div>
          <OrgChart/>
        </div>
      </Section>

      {/* MAP */}
      <Section id="01.5" label="FOOTPRINT · DOMESTIC" title="Ten sites. Eyes on grid.">
        <div className="netmap">
          <div className="netmap-hd">
            <div className="mono-xs" style={{ color: "var(--acc)" }}>// FIG 01 · N. AMERICA OPS NETWORK</div>
            <div className="mono-xs">INT'L FOOTPRINT WITHHELD · 22 ADDITIONAL SITES</div>
          </div>
          <NetworkMap/>
        </div>
      </Section>
    </main>
  );
}

Object.assign(window, { HomePage, DirectivePage, Eyebrow, Section });
