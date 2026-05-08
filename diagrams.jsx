// diagrams.jsx — abstract technical schematics drawn in CSS+SVG
// Original CYBERDYNE SYSTEMS engineering wireframes. No film assets.

const stroke = "currentColor";

// ── Skynet — distributed command/control schematic ──────────
function SkynetDiagram({ size = 360 }) {
  return (
    <svg viewBox="0 0 360 240" width={size} height={size * 240 / 360}
         style={{ color: "var(--acc)", display: "block" }}>
      <defs>
        <pattern id="grid-sky" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--ink-ghost)" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="360" height="240" fill="url(#grid-sky)"/>
      {/* corner ticks */}
      {[[8,8],[352,8],[8,232],[352,232]].map(([x,y],i)=>(
        <g key={i} stroke="var(--ink-faint)" strokeWidth="0.75">
          <line x1={x-5} y1={y} x2={x+5} y2={y}/>
          <line x1={x} y1={y-5} x2={x} y2={y+5}/>
        </g>
      ))}
      {/* central core */}
      <g transform="translate(180 120)">
        <circle r="38" fill="none" stroke={stroke} strokeWidth="1"/>
        <circle r="26" fill="none" stroke={stroke} strokeWidth="0.6" strokeDasharray="2 3"/>
        <circle r="14" fill="var(--acc-tint)" stroke={stroke} strokeWidth="0.75"/>
        <text textAnchor="middle" y="3" fontSize="9" fill="var(--acc)" fontFamily="var(--mono)" letterSpacing="0.2em">SKYNET</text>
        <text textAnchor="middle" y="56" fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)" letterSpacing="0.2em">CORE / TIER-0</text>
      </g>
      {/* nodes around */}
      {[
        [60, 60, "N-01"], [300, 60, "N-02"], [60, 180, "N-03"],
        [300, 180, "N-04"], [180, 30, "N-05"], [180, 210, "N-06"],
      ].map(([x,y,id],i)=>(
        <g key={i}>
          <line x1={180} y1={120} x2={x} y2={y} stroke={stroke} strokeWidth="0.6" strokeDasharray="1 2" opacity="0.7"/>
          <rect x={x-16} y={y-7} width="32" height="14" fill="var(--bg)" stroke={stroke} strokeWidth="0.6"/>
          <text x={x} y={y+3} textAnchor="middle" fontSize="7" fill="var(--ink)" fontFamily="var(--mono)" letterSpacing="0.1em">{id}</text>
        </g>
      ))}
      {/* outer ring labels */}
      <text x="14" y="22" fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)" letterSpacing="0.2em">FIG 04 — STRATEGIC AI MESH</text>
      <text x="346" y="232" textAnchor="end" fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)" letterSpacing="0.18em">CYB-TS-1991</text>
    </svg>
  );
}

// ── Neural-net processor die ───────────────────────────────
function ProcessorDiagram({ size = 360 }) {
  return (
    <svg viewBox="0 0 360 240" width={size} height={size * 240 / 360}
         style={{ color: "var(--acc)", display: "block" }}>
      <defs>
        <pattern id="grid-cpu" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="var(--ink-ghost)" strokeWidth="0.4"/>
        </pattern>
      </defs>
      <rect width="360" height="240" fill="url(#grid-cpu)"/>
      {/* die */}
      <g transform="translate(180 120)">
        <rect x="-72" y="-58" width="144" height="116" fill="var(--bg-1)" stroke={stroke} strokeWidth="1"/>
        {/* cores grid */}
        {Array.from({length: 4}).map((_,r)=>
          Array.from({length: 6}).map((_,c)=>(
            <rect key={`${r}-${c}`}
              x={-66 + c*22} y={-50 + r*26}
              width="18" height="20"
              fill={(r+c)%3===0 ? "var(--acc-tint)" : "var(--bg)"}
              stroke={stroke} strokeWidth="0.5" opacity="0.85"/>
          ))
        )}
        {/* central interconnect */}
        <line x1={-66} y1={6} x2={66} y2={6} stroke={stroke} strokeWidth="0.6" opacity="0.6"/>
        <line x1={0} y1={-50} x2={0} y2={56} stroke={stroke} strokeWidth="0.6" opacity="0.6"/>
        {/* pins */}
        {Array.from({length: 12}).map((_,i)=>(
          <g key={i}>
            <line x1={-72 + i*13} y1={-58} x2={-72 + i*13} y2={-66} stroke={stroke} strokeWidth="0.6"/>
            <line x1={-72 + i*13} y1={58} x2={-72 + i*13} y2={66} stroke={stroke} strokeWidth="0.6"/>
          </g>
        ))}
        {Array.from({length: 8}).map((_,i)=>(
          <g key={`s-${i}`}>
            <line x1={-72} y1={-58 + i*16.5} x2={-80} y2={-58 + i*16.5} stroke={stroke} strokeWidth="0.6"/>
            <line x1={72} y1={-58 + i*16.5} x2={80} y2={-58 + i*16.5} stroke={stroke} strokeWidth="0.6"/>
          </g>
        ))}
      </g>
      {/* dimension lines */}
      <g stroke="var(--ink-faint)" strokeWidth="0.5" fill="none">
        <line x1="100" y1="50" x2="260" y2="50"/>
        <line x1="100" y1="46" x2="100" y2="54"/>
        <line x1="260" y1="46" x2="260" y2="54"/>
        <text x="180" y="42" textAnchor="middle" fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)">14.4mm</text>
      </g>
      <text x="14" y="22" fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)" letterSpacing="0.2em">FIG 11 — NN-7 DIE / 24× COMPUTE TILE</text>
      <text x="346" y="232" textAnchor="end" fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)" letterSpacing="0.18em">REV C / 2026.04</text>
    </svg>
  );
}

// ── Autonomous platform — aerial H/K (top + side view) ─────
function PlatformDiagram({ size = 360 }) {
  return (
    <svg viewBox="0 0 360 240" width={size} height={size * 240 / 360}
         style={{ color: "var(--acc)", display: "block" }}>
      <defs>
        <pattern id="grid-plt" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--ink-ghost)" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="360" height="240" fill="url(#grid-plt)"/>

      {/* TOP VIEW (upper half) — flying-wing planform */}
      <g transform="translate(180 88)" stroke={stroke} strokeWidth="1" fill="none">
        {/* fuselage spine */}
        <line x1="0" y1="-44" x2="0" y2="44" strokeDasharray="2 3" stroke="var(--ink-faint)" strokeWidth="0.5"/>
        {/* wing — diamond planform */}
        <path d="M 0 -44 L 130 22 L 70 36 L 0 30 L -70 36 L -130 22 Z" fill="var(--bg-1)"/>
        {/* inner wing line */}
        <path d="M 0 -22 L 96 18 L 56 28 L 0 24 L -56 28 L -96 18 Z" stroke={stroke} strokeWidth="0.5" opacity="0.6"/>
        {/* sensor nose */}
        <circle cx="0" cy="-44" r="3" fill="var(--acc)" stroke="none"/>
        {/* engine intakes */}
        <rect x="-10" y="-4" width="20" height="16" fill="var(--bg-1)" stroke={stroke} strokeWidth="0.6"/>
        <line x1="-6" y1="4" x2="6" y2="4" strokeWidth="0.4" opacity="0.6"/>
        {/* hardpoints — top-down ovals */}
        <ellipse cx="-44" cy="4" rx="7" ry="3" fill="var(--bg)"/>
        <ellipse cx="-72" cy="12" rx="6" ry="3" fill="var(--bg)"/>
        <ellipse cx="44" cy="4" rx="7" ry="3" fill="var(--bg)"/>
        <ellipse cx="72" cy="12" rx="6" ry="3" fill="var(--bg)"/>
      </g>

      {/* dimension over top view */}
      <g stroke="var(--ink-faint)" strokeWidth="0.5" fill="none">
        <line x1="50" y1="42" x2="310" y2="42"/>
        <line x1="50" y1="38" x2="50" y2="46"/>
        <line x1="310" y1="38" x2="310" y2="46"/>
        <text x="180" y="36" textAnchor="middle" fontSize="7" fill="var(--ink-dim)" fontFamily="var(--mono)" letterSpacing="0.1em">SPAN · 14.8 m</text>
      </g>

      {/* divider */}
      <line x1="40" y1="152" x2="320" y2="152" stroke="var(--line-bri)" strokeWidth="0.5" strokeDasharray="4 4"/>
      <text x="42" y="148" fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)" letterSpacing="0.18em">PLAN · 1:64</text>
      <text x="318" y="148" textAnchor="end" fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)" letterSpacing="0.18em">PROFILE · 1:64</text>

      {/* SIDE VIEW (lower half) */}
      <g transform="translate(180 192)" stroke={stroke} strokeWidth="1" fill="none">
        {/* baseline */}
        <line x1="-140" y1="6" x2="140" y2="6" stroke="var(--ink-faint)" strokeWidth="0.4" strokeDasharray="1 3"/>
        {/* fuselage profile */}
        <path d="M -130 -2 Q -120 -10 -90 -12 L 90 -12 Q 124 -12 132 -4 L 130 0 L -120 0 Z" fill="var(--bg-1)"/>
        {/* canopy bulge */}
        <path d="M -30 -12 Q -10 -22 30 -22 Q 60 -22 70 -12" stroke={stroke} strokeWidth="0.6"/>
        {/* sensor / nose dot */}
        <circle cx="-130" cy="-2" r="2.5" fill="var(--acc)" stroke="none"/>
        {/* engine exhaust */}
        <rect x="122" y="-8" width="10" height="10" fill="var(--bg)" stroke={stroke} strokeWidth="0.6"/>
        {/* wing edge (foreshortened) */}
        <line x1="-10" y1="-2" x2="-10" y2="-6" strokeWidth="0.4" opacity="0.7"/>
        <line x1="10" y1="-2" x2="10" y2="-6" strokeWidth="0.4" opacity="0.7"/>
        {/* underwing hardpoint hangers */}
        <line x1="-44" y1="0" x2="-44" y2="6"/>
        <rect x="-52" y="6" width="16" height="4" fill="var(--bg)"/>
        <line x1="-72" y1="0" x2="-72" y2="4"/>
        <ellipse cx="-72" cy="6" rx="6" ry="2" fill="var(--bg)"/>
        <line x1="44" y1="0" x2="44" y2="6"/>
        <rect x="36" y="6" width="16" height="4" fill="var(--bg)"/>
        <line x1="72" y1="0" x2="72" y2="4"/>
        <ellipse cx="72" cy="6" rx="6" ry="2" fill="var(--bg)"/>
      </g>

      {/* callouts — side view */}
      <g stroke="var(--ink-dim)" strokeWidth="0.5" fill="var(--ink-dim)" fontFamily="var(--mono)" fontSize="7" letterSpacing="0.14em">
        <line x1="50" y1="190" x2="50" y2="218" stroke="var(--ink-dim)"/>
        <text x="50" y="228" textAnchor="middle">[A] OPTRONICS</text>
        <line x1="180" y1="172" x2="180" y2="160"/>
        <text x="180" y="156" textAnchor="middle">[B] CANOPY · NN-7 BAY</text>
        <line x1="310" y1="190" x2="310" y2="218" stroke="var(--ink-dim)"/>
        <text x="310" y="228" textAnchor="middle">[C] EXHAUST</text>
      </g>

      <text x="14" y="22" fontSize="7" fill="var(--ink-dim)" fontFamily="var(--mono)" letterSpacing="0.18em">FIG 22 — H/K-A SERIES / AERIAL</text>
      <text x="346" y="232" textAnchor="end" fontSize="7" fill="var(--ink-dim)" fontFamily="var(--mono)" letterSpacing="0.16em">DOC · CYB-PLT-26</text>
    </svg>
  );
}

// ── Compact card-art versions ──────────────────────────────
function CardArtSkynet() {
  return (
    <svg viewBox="0 0 220 140" width="100%" style={{ color: "var(--acc)", maxWidth: 260 }}>
      <g transform="translate(110 70)">
        <circle r="50" fill="none" stroke={stroke} strokeWidth="0.5" strokeDasharray="2 3" opacity="0.5"/>
        <circle r="34" fill="none" stroke={stroke} strokeWidth="0.6"/>
        <circle r="18" fill="var(--acc-tint)" stroke={stroke} strokeWidth="1"/>
        <circle r="3" fill="var(--acc)" />
      </g>
      {/* nodes */}
      {[[40,40],[180,40],[40,100],[180,100],[110,18],[110,122]].map(([x,y],i)=>(
        <g key={i}>
          <line x1="110" y1="70" x2={x} y2={y} stroke={stroke} strokeWidth="0.4" opacity="0.5"/>
          <circle cx={x} cy={y} r="3" fill="var(--bg)" stroke={stroke} strokeWidth="0.8"/>
        </g>
      ))}
    </svg>
  );
}

function CardArtProcessor() {
  return (
    <svg viewBox="0 0 220 140" width="100%" style={{ color: "var(--acc)", maxWidth: 260 }}>
      <rect x="50" y="32" width="120" height="76" fill="var(--bg-1)" stroke={stroke} strokeWidth="0.8"/>
      {Array.from({length: 3}).map((_,r)=>
        Array.from({length: 5}).map((_,c)=>(
          <rect key={`${r}-${c}`}
            x={56 + c*22} y={38 + r*22}
            width="18" height="18"
            fill={(r+c)%3===0?"var(--acc-tint)":"var(--bg)"}
            stroke={stroke} strokeWidth="0.4"/>
        ))
      )}
      {Array.from({length: 10}).map((_,i)=>(
        <g key={i}>
          <line x1={54 + i*12} y1="32" x2={54 + i*12} y2="26" stroke={stroke} strokeWidth="0.5"/>
          <line x1={54 + i*12} y1="108" x2={54 + i*12} y2="114" stroke={stroke} strokeWidth="0.5"/>
        </g>
      ))}
    </svg>
  );
}

function CardArtPlatform() {
  return (
    <svg viewBox="0 0 220 140" width="100%" style={{ color: "var(--acc)", maxWidth: 260 }}>
      {/* top-down flying-wing */}
      <g transform="translate(110 70)" stroke={stroke} strokeWidth="0.8" fill="none">
        <path d="M 0 -44 L 84 22 L 44 32 L 0 28 L -44 32 L -84 22 Z" fill="var(--bg-1)"/>
        <path d="M 0 -22 L 60 16 L 32 24 L 0 22 L -32 24 L -60 16 Z" stroke={stroke} strokeWidth="0.5" opacity="0.6"/>
        <circle cx="0" cy="-44" r="2.5" fill="var(--acc)" stroke="none"/>
        <rect x="-7" y="-3" width="14" height="12" fill="var(--bg-1)" stroke={stroke} strokeWidth="0.4"/>
        <ellipse cx="-30" cy="4" rx="5" ry="2" fill="var(--bg)"/>
        <ellipse cx="-50" cy="10" rx="4" ry="2" fill="var(--bg)"/>
        <ellipse cx="30" cy="4" rx="5" ry="2" fill="var(--bg)"/>
        <ellipse cx="50" cy="10" rx="4" ry="2" fill="var(--bg)"/>
      </g>
      <line x1="22" y1="122" x2="198" y2="122" stroke="var(--ink-faint)" strokeWidth="0.4" strokeDasharray="2 3" opacity="0.6"/>
    </svg>
  );
}

// ── Network/locations diagram (about page) ─────────────────
function NetworkMap() {
  const sites = [
    { x: 150, y: 90,  name: "SUNNYVALE / HQ",       cls: "TS/SCI" },
    { x: 220, y: 110, name: "COLORADO / NORAD-ADJ",  cls: "TS/SCI" },
    { x: 320, y: 130, name: "ARLINGTON / DOD-LIAISON",cls: "TS"    },
    { x: 420, y: 120, name: "EDWARDS / TEST RANGE",  cls: "TS/SCI" },
    { x: 540, y: 100, name: "GROOM LAKE / S-12",     cls: "[REDACTED]" },
    { x: 620, y: 130, name: "WHITE SANDS / MUNITIONS",cls: "TS"    },
    { x: 720, y: 150, name: "FORT MEADE / NSA-LINK", cls: "TS/SCI" },
    { x: 100, y: 170, name: "PALMDALE / MFG-04",     cls: "S"     },
    { x: 380, y: 200, name: "HUNTSVILLE / MFG-07",   cls: "S"     },
    { x: 600, y: 220, name: "ALAMOGORDO / RANGE-9",  cls: "TS"    },
  ];
  return (
    <svg viewBox="0 0 800 280" width="100%" style={{ color: "var(--acc)", display: "block" }}>
      <defs>
        <pattern id="grid-net" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--ink-ghost)" strokeWidth="0.4"/>
        </pattern>
      </defs>
      <rect width="800" height="280" fill="url(#grid-net)"/>
      {/* abstract continent silhouette */}
      <path d="M 60 80 Q 120 50 200 70 T 360 80 Q 440 60 540 90 T 720 110 L 740 240 Q 600 260 460 250 T 240 240 Q 120 250 70 220 Z"
        fill="var(--bg-1)" stroke="var(--ink-faint)" strokeWidth="0.6" opacity="0.7"/>
      {/* connections to HQ */}
      {sites.slice(1).map((s,i)=>(
        <line key={i} x1={150} y1={90} x2={s.x} y2={s.y}
              stroke={stroke} strokeWidth="0.4" strokeDasharray="1 2" opacity="0.6"/>
      ))}
      {sites.map((s,i)=>(
        <g key={i}>
          <circle cx={s.x} cy={s.y} r={i===0?5:3.5} fill={i===0?"var(--acc)":"var(--bg)"} stroke={stroke} strokeWidth="0.8"/>
          {i===0 && <circle cx={s.x} cy={s.y} r="9" fill="none" stroke={stroke} strokeWidth="0.5" opacity="0.5"/>}
          <text x={s.x + 8} y={s.y - 6} fontSize="7.5" fill="var(--ink)" fontFamily="var(--mono)" letterSpacing="0.1em">{s.name}</text>
          <text x={s.x + 8} y={s.y + 5} fontSize="6.5" fill={s.cls.includes("REDACTED") ? "var(--crit)" : "var(--ink-faint)"} fontFamily="var(--mono)" letterSpacing="0.14em">CLR · {s.cls}</text>
        </g>
      ))}
      {/* legend */}
      <g transform="translate(20 250)">
        <text fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)" letterSpacing="0.16em">FIG 01 — N. AMERICA OPS NETWORK / 10 ACTIVE SITES</text>
      </g>
      <text x="780" y="262" textAnchor="end" fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)" letterSpacing="0.16em">DOMESTIC ONLY · INT'L OMITTED</text>
    </svg>
  );
}

// ── Org chart wireframe (about) ────────────────────────────
function OrgChart() {
  const Box = ({x,y,w,h,t1,t2,acc}) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={acc?"var(--acc-tint)":"var(--bg)"}
            stroke={acc?"var(--acc)":"var(--line-bri)"} strokeWidth="0.8"/>
      <text x={x+w/2} y={y+14} textAnchor="middle" fontSize="8" fill="var(--ink)" fontFamily="var(--display)" fontWeight="900" letterSpacing="0.06em">{t1}</text>
      {t2 && <text x={x+w/2} y={y+26} textAnchor="middle" fontSize="6.5" fill={acc?"var(--acc)":"var(--ink-faint)"} fontFamily="var(--mono)" letterSpacing="0.14em">{t2}</text>}
    </g>
  );
  const ln = (x1,y1,x2,y2) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--line-bri)" strokeWidth="0.5"/>;
  return (
    <svg viewBox="0 0 800 240" width="100%" style={{ color: "var(--acc)", display: "block" }}>
      <Box x="320" y="20" w="160" h="36" t1="OFFICE OF THE DIRECTOR" t2="CLR · CRYSTAL" acc/>
      {ln(400,56,400,80)}
      {ln(120,80,680,80)}
      {[120,280,440,600].map(x=>ln(x+60,80,x+60,100))}
      <Box x={120} y={100} w={120} h={32} t1="SKYNET DIV" t2="DIV-01"/>
      <Box x={280} y={100} w={120} h={32} t1="NEURAL-NET DIV" t2="DIV-02"/>
      <Box x={440} y={100} w={120} h={32} t1="AUTONOMOUS DIV" t2="DIV-03"/>
      <Box x={600} y={100} w={120} h={32} t1="GOV'T RELATIONS" t2="DIV-04"/>
      {[180,340,500,660].map(x=>ln(x,132,x,156))}
      <Box x={130} y={156} w={100} h={26} t1="STRATEGIC AI"/>
      <Box x={290} y={156} w={100} h={26} t1="TILE FOUNDRY"/>
      <Box x={450} y={156} w={100} h={26} t1="GROUND PLATFORM"/>
      <Box x={610} y={156} w={100} h={26} t1="CONTRACTS"/>
      <Box x={130} y={192} w={100} h={26} t1="CMD/CTRL"/>
      <Box x={290} y={192} w={100} h={26} t1="ARCHITECTURE"/>
      <Box x={450} y={192} w={100} h={26} t1="AERIAL PLATFORM"/>
      <Box x={610} y={192} w={100} h={26} t1="LIAISON"/>
      {[180,340,500,660].map(x=>ln(x,182,x,192))}
      <text x="14" y="14" fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)" letterSpacing="0.18em">FIG 02 — OPERATING DIVISIONS · UNCLAS</text>
    </svg>
  );
}

// ── Hero side schematic — abstract neural lattice ──────────
function HeroSchematic() {
  const nodes = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 8; c++) {
      nodes.push({ x: 30 + c * 35, y: 30 + r * 35 });
    }
  }
  return (
    <svg viewBox="0 0 320 240" width="100%" style={{ color: "var(--acc)", display: "block" }}>
      <defs>
        <pattern id="grid-h" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--ink-ghost)" strokeWidth="0.4"/>
        </pattern>
      </defs>
      <rect width="320" height="240" fill="url(#grid-h)"/>
      {/* connections (sparse) */}
      {nodes.map((n,i) => nodes.slice(i+1).map((m,j)=>{
        const d = Math.hypot(n.x-m.x, n.y-m.y);
        if (d > 50) return null;
        return <line key={`${i}-${j}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y}
                     stroke="var(--acc)" strokeWidth="0.3" opacity={d < 38 ? 0.45 : 0.18}/>;
      }))}
      {nodes.map((n,i) => (
        <circle key={i} cx={n.x} cy={n.y} r="1.6"
          fill={i % 9 === 0 ? "var(--acc)" : "var(--ink-faint)"}/>
      ))}
      {/* highlight one cluster */}
      <circle cx="135" cy="100" r="22" fill="none" stroke="var(--acc)" strokeWidth="0.6" strokeDasharray="2 3"/>
      <text x="160" y="80" fontSize="7" fill="var(--acc)" fontFamily="var(--mono)" letterSpacing="0.14em">CLUSTER 7-A</text>
      <text x="14" y="18" fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)" letterSpacing="0.16em">LATTICE / 48 × COMPUTE NODE</text>
      <text x="306" y="232" textAnchor="end" fontSize="7" fill="var(--ink-faint)" fontFamily="var(--mono)" letterSpacing="0.14em">REF · FIG 00</text>
    </svg>
  );
}

Object.assign(window, {
  SkynetDiagram, ProcessorDiagram, PlatformDiagram,
  CardArtSkynet, CardArtProcessor, CardArtPlatform,
  NetworkMap, OrgChart, HeroSchematic,
});
