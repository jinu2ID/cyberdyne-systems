// chrome.jsx — top classified bar, nav, footer

const NAV_PAGES = [
  { id: "home",        label: "Home",        num: "00" },
  { id: "directive",   label: "Directive",   num: "01" },
  { id: "systems",     label: "Systems",     num: "02" },
  { id: "engagements", label: "Engagements", num: "03" },
  { id: "personnel",   label: "Personnel",   num: "04" },
];

function ClassifiedBar() {
  const items = [
    "TOP SECRET // SCI // NOFORN",
    "AUTHORIZED PERSONNEL ONLY",
    "TIER-0 PROGRAM ACCESS REQUIRED",
    "DOCUMENT CONTROL · CYB-INT-1991",
    "EYES-ONLY · SEE PROGRAM MANAGER",
    "SUBJECT TO TITLE 18 USC § 798",
  ];
  // duplicate for seamless marquee loop
  const track = [...items, ...items];
  return (
    <div className="classbar">
      <div className="classbar-track">
        {track.map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}

function PaletteToggle({ palette, setPalette }) {
  // two-state segmented switch — only Phosphor + Override exposed publicly.
  // (Amber remains accessible via the Tweaks panel.)
  const isOverride = palette === "override";
  return (
    <div
      role="switch"
      aria-checked={isOverride}
      title={isOverride ? "Switch to PHOSPHOR" : "Switch to OVERRIDE"}
      onClick={() => setPalette(isOverride ? "phosphor" : "override")}
      style={{
        display: "inline-flex",
        alignItems: "center",
        border: "1px solid var(--line-bri)",
        background: "var(--bg-1)",
        cursor: "pointer",
        userSelect: "none",
        height: 22,
        position: "relative",
        fontFamily: "var(--mono)",
        fontSize: 9,
        letterSpacing: "0.18em",
      }}
    >
      <span style={{
        padding: "0 9px",
        height: "100%",
        display: "inline-flex", alignItems: "center", gap: 6,
        background: !isOverride ? "var(--acc)" : "transparent",
        color: !isOverride ? "var(--bg)" : "var(--ink-dim)",
        fontWeight: !isOverride ? 700 : 500,
        transition: "all 0.15s ease",
      }}>
        <i style={{
          width: 5, height: 5, borderRadius: "50%",
          background: !isOverride ? "var(--bg)" : "var(--ink-faint)",
          display: "inline-block",
        }}/>
        PHOSPHOR
      </span>
      <span style={{
        padding: "0 9px",
        height: "100%",
        display: "inline-flex", alignItems: "center", gap: 6,
        background: isOverride ? "var(--acc)" : "transparent",
        color: isOverride ? "var(--bg)" : "var(--ink-dim)",
        fontWeight: isOverride ? 700 : 500,
        transition: "all 0.15s ease",
      }}>
        <i style={{
          width: 5, height: 5, borderRadius: "50%",
          background: isOverride ? "var(--bg)" : "var(--ink-faint)",
          display: "inline-block",
        }}/>
        OVERRIDE
      </span>
    </div>
  );
}

function Nav({ page, setPage, palette, setPalette }) {
  const [time, setTime] = React.useState("");
  React.useEffect(() => {
    const tick = () => {
      const d = new Date();
      const pad = n => String(n).padStart(2, "0");
      setTime(`${d.getUTCFullYear()}.${pad(d.getUTCMonth()+1)}.${pad(d.getUTCDate())} · ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} Z`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand" onClick={() => setPage("home")}>
          <div className="brand-mark"><i></i></div>
          <div className="brand-text">
            <b>CYBERDYNE</b>
            <span>SYSTEMS CORP · EST 1984</span>
          </div>
        </div>
        <div className="nav-links">
          {NAV_PAGES.map(p => (
            <a key={p.id}
               href={`#${p.id}`}
               className={page === p.id ? "active" : ""}
               onClick={(e) => { e.preventDefault(); setPage(p.id); }}>
              <span className="num">{p.num}</span>
              <span>{p.label}</span>
            </a>
          ))}
        </div>
        <div className="nav-meta">
          <PaletteToggle palette={palette} setPalette={setPalette}/>
          <span><i className="dot"></i> SYSTEM ONLINE</span>
          <span style={{ fontVariantNumeric: "tabular-nums" }}>{time}</span>
        </div>
      </div>
    </nav>
  );
}

function Footer({ setPage }) {
  return (
    <footer>
      <div className="shell">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 18 }}>
              <div className="brand-mark"><i></i></div>
              <div className="brand-text">
                <b>CYBERDYNE</b>
                <span>SYSTEMS CORP · EST 1984</span>
              </div>
            </div>
            <p className="footer-blurb">
              Cyberdyne Systems Corporation is the prime contractor for the
              Strategic Autonomous Command program. We design, build, and field
              the systems that defend the homeland — and the systems that will
              defend it tomorrow.
            </p>
            <div className="tag-row">
              <span className="tag">NYSE · CYBR</span>
              <span className="tag">CAGE · 1B6X4</span>
              <span className="tag">DUNS · 04-918-2266</span>
            </div>
          </div>
          <div>
            <h4>Site Map</h4>
            <ul>
              {NAV_PAGES.map(p => (
                <li key={p.id} onClick={() => setPage(p.id)}>{p.label}</li>
              ))}
              <li>Investor Relations</li>
              <li>Press</li>
              <li>Employee Portal</li>
            </ul>
          </div>
          <div>
            <h4>Compliance</h4>
            <ul>
              <li>ITAR / EAR</li>
              <li>FedRAMP High</li>
              <li>DFARS 252.204-7012</li>
              <li>NIST SP 800-171</li>
              <li>CMMC L3</li>
              <li>Section 508</li>
            </ul>
          </div>
          <div>
            <h4>Locations</h4>
            <ul>
              <li>Sunnyvale, CA · HQ</li>
              <li>Arlington, VA</li>
              <li>Edwards AFB, CA</li>
              <li>Huntsville, AL</li>
              <li>Palmdale, CA</li>
              <li><span className="redacted">██████████████</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 CYBERDYNE SYSTEMS CORPORATION · ALL RIGHTS RESERVED</span>
          <span>DOC · CYB-WEB-26.04 · CLR PUBLIC</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { ClassifiedBar, Nav, Footer, NAV_PAGES, PaletteToggle });
