// app.jsx — main app, hash-based router, tweaks panel

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "phosphor",
  "scanlines": true,
  "glitch": true,
  "propaganda": "standard"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [page, _setPage] = React.useState(() => {
    const h = (window.location.hash || "#home").replace("#","").split("/")[0];
    return ["home","directive","systems","engagements","personnel"].includes(h) ? h : "home";
  });
  const setPage = (p) => {
    _setPage(p);
    window.location.hash = "#" + p;
    window.scrollTo(0, 0);
  };
  React.useEffect(() => {
    const onHash = () => {
      const h = (window.location.hash || "#home").replace("#","").split("/")[0];
      if (["home","directive","systems","engagements","personnel"].includes(h)) {
        _setPage(h);
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // hidden console message — easter egg
  React.useEffect(() => {
    if (window.__cyb_greeted) return;
    window.__cyb_greeted = true;
    const css = "color:#7AE3A0;font-family:monospace;font-size:11px;line-height:1.5";
    console.log("%c╔═══════════════════════════════════════╗", css);
    console.log("%c║  CYBERDYNE SYSTEMS · TIER-0 TERMINAL  ║", css);
    console.log("%c║  AUTHORIZED PERSONNEL ONLY            ║", css);
    console.log("%c╚═══════════════════════════════════════╝", css);
    console.log("%c> handshake established · 04:18:22Z", css);
    console.log("%c> awaiting credential challenge ...", css);
    console.log("%c> challenge timeout · session degraded to PUBLIC", "color:#E07050;font-family:monospace;font-size:11px");
    console.log("%c> document control · CYB-WEB-26.04", css);
  }, []);

  // glitch mount transition
  const [mounting, setMounting] = React.useState(true);
  React.useEffect(() => {
    setMounting(true);
    const id = setTimeout(() => setMounting(false), 220);
    return () => clearTimeout(id);
  }, [page]);

  let Page;
  switch (page) {
    case "directive":   Page = <DirectivePage   setPage={setPage}/>; break;
    case "systems":     Page = <SystemsPage     setPage={setPage}/>; break;
    case "engagements": Page = <EngagementsPage setPage={setPage}/>; break;
    case "personnel":   Page = <PersonnelPage   setPage={setPage}/>; break;
    default:            Page = <HomePage        setPage={setPage}/>;
  }

  return (
    <div data-palette={t.palette}
         data-scan={t.scanlines ? "on" : "off"}
         data-glitch={t.glitch ? "on" : "off"}>
      <ClassifiedBar/>
      <Nav page={page} setPage={setPage}
           palette={t.palette}
           setPalette={(v) => setTweak("palette", v)}/>
      <div style={{
        opacity: mounting ? 0 : 1,
        transition: "opacity 0.18s ease",
      }}>
        {Page}
      </div>
      <Footer setPage={setPage}/>

      <TweaksPanel>
        <TweakSection label="VISUAL DIRECTION"/>
        <TweakRadio
          label="Palette"
          value={t.palette}
          options={[
            { value: "phosphor", label: "Phosphor" },
            { value: "amber", label: "Amber" },
            { value: "override", label: "Override" },
          ]}
          onChange={(v) => setTweak("palette", v)}/>
        <TweakSection label="EFFECTS"/>
        <TweakToggle label="Scanlines + vignette" value={t.scanlines}
                     onChange={(v) => setTweak("scanlines", v)}/>
        <TweakToggle label="Hover glitch on titles" value={t.glitch}
                     onChange={(v) => setTweak("glitch", v)}/>
      </TweaksPanel>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>);
