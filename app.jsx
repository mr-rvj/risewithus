/* ============================================================
   App — Risé Networks. Assembles sections + Tweaks
   (brand color / hero layout).
   ============================================================ */

/* ---- Theme palettes ---- */
const DARK_BASE = {
  "--bg": "#0a0b0f", "--bg-1": "#0e1015", "--bg-2": "#14171f", "--bg-3": "#1b1f29",
  "--line": "rgba(255,255,255,0.08)", "--line-2": "rgba(255,255,255,0.14)",
  "--text": "#eef0f6", "--text-dim": "#9a9fb0", "--text-faint": "#64697a",
  "--grid-line": "rgba(255,255,255,0.022)",
};
const THEMES = {
  indigo: { name: "Risé Indigo", swatch: "#1612d3", vars: { ...DARK_BASE,
    "--accent": "#7d76ff", "--accent-deep": "#1612d3", "--accent-soft": "rgba(125,118,255,0.14)", "--accent-line": "rgba(125,118,255,0.34)",
    "--accent-glow": "rgba(86,80,230,0.20)", "--nav-bg": "rgba(10,11,15,0.74)", "--sel-text": "#05031f" } },
  blue:   { name: "Electric Blue", swatch: "#5b9dff", vars: { ...DARK_BASE,
    "--accent": "#5b9dff", "--accent-deep": "#2f6fd8", "--accent-soft": "rgba(91,157,255,0.14)", "--accent-line": "rgba(91,157,255,0.34)",
    "--accent-glow": "rgba(91,157,255,0.18)", "--nav-bg": "rgba(10,11,15,0.74)", "--sel-text": "#021024" } },
  violet: { name: "Ultraviolet", swatch: "#b39bff", vars: { ...DARK_BASE,
    "--accent": "#b39bff", "--accent-deep": "#7c5cf0", "--accent-soft": "rgba(179,155,255,0.14)", "--accent-line": "rgba(179,155,255,0.34)",
    "--accent-glow": "rgba(179,155,255,0.18)", "--nav-bg": "rgba(10,11,15,0.74)", "--sel-text": "#0f0626" } },
  light:  { name: "Daylight", swatch: "#3530c4", vars: {
    "--bg": "#f2f2f6", "--bg-1": "#ffffff", "--bg-2": "#f5f5f9", "--bg-3": "#eaeaf1",
    "--line": "rgba(10,10,20,0.10)", "--line-2": "rgba(10,10,20,0.17)",
    "--text": "#11121a", "--text-dim": "#565a68", "--text-faint": "#888ca0",
    "--grid-line": "rgba(10,10,20,0.035)",
    "--accent": "#3530c4", "--accent-deep": "#1612d3", "--accent-soft": "rgba(53,48,196,0.10)", "--accent-line": "rgba(53,48,196,0.30)",
    "--accent-glow": "rgba(53,48,196,0.12)", "--nav-bg": "rgba(242,242,246,0.80)", "--sel-text": "#ffffff" } },
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "indigo",
  "heroLayout": "split"
}/*EDITMODE-END*/;

function applyTheme(key) {
  const t = THEMES[key] || THEMES.indigo;
  const root = document.documentElement;
  Object.entries(t.vars).forEach(([k, v]) => root.style.setProperty(k, v));
}

/* ---- Compact color-dot picker ---- */
function ColorDots({ value, onChange }) {
  return (
    <div className="tw-dots">
      {Object.entries(THEMES).map(([key, t]) => (
        <button
          key={key}
          type="button"
          className={`tw-dot ${value === key ? "is-on" : ""}`}
          onClick={() => onChange(key)}
          title={t.name}
          aria-label={t.name}
          style={{ "--c": t.swatch }}
        >
          <span className="tw-dot__fill" style={{ background: t.swatch }} />
        </button>
      ))}
    </div>
  );
}

/* ---- Layout icon picker ---- */
const LAYOUT_ICONS = {
  split: (
    <svg viewBox="0 0 40 28" fill="none">
      <rect x="3" y="6" width="14" height="2.4" rx="1.2" fill="currentColor" />
      <rect x="3" y="11" width="18" height="2.4" rx="1.2" fill="currentColor" />
      <rect x="3" y="16" width="11" height="2.4" rx="1.2" fill="currentColor" />
      <rect x="25" y="6" width="12" height="16" rx="2" fill="currentColor" opacity="0.55" />
    </svg>
  ),
  centered: (
    <svg viewBox="0 0 40 28" fill="none">
      <rect x="9" y="7" width="22" height="2.6" rx="1.3" fill="currentColor" />
      <rect x="13" y="12" width="14" height="2.6" rx="1.3" fill="currentColor" />
      <rect x="15" y="18.5" width="10" height="3.4" rx="1.7" fill="currentColor" opacity="0.55" />
    </svg>
  ),
};
const LAYOUTS = [
  { value: "split", label: "Split" },
  { value: "centered", label: "Centered" },
];
function LayoutPicker({ value, onChange }) {
  return (
    <div className="tw-layouts">
      {LAYOUTS.map((l) => (
        <button
          key={l.value}
          type="button"
          className={`tw-layout ${value === l.value ? "is-on" : ""}`}
          onClick={() => onChange(l.value)}
          title={l.label}
        >
          <span className="tw-layout__ico">{LAYOUT_ICONS[l.value]}</span>
          <span className="tw-layout__lbl">{l.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ---- Floating WhatsApp button (hover to expand) ---- */
function WhatsAppFab() {
  const num = DATA.identity.whatsapp;
  const msg = encodeURIComponent("Hi Risé Networks, I'd like to talk about growing my brand.");
  return (
    <a className="wa-fab" href={`https://wa.me/${num}?text=${msg}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <span className="wa-fab__icon" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="currentColor">
          <path d="M16.04 3.2c-7.1 0-12.86 5.76-12.86 12.86 0 2.27.6 4.49 1.73 6.44L3.2 28.8l6.47-1.7a12.83 12.83 0 0 0 6.37 1.62h.01c7.1 0 12.86-5.76 12.86-12.86S23.14 3.2 16.04 3.2Zm0 23.3h-.01a10.66 10.66 0 0 1-5.43-1.49l-.39-.23-3.84 1.01 1.03-3.74-.25-.39a10.62 10.62 0 0 1-1.63-5.66c0-5.9 4.8-10.7 10.71-10.7 2.86 0 5.55 1.12 7.57 3.14a10.63 10.63 0 0 1 3.13 7.57c0 5.9-4.8 10.7-10.71 10.7Zm5.88-8.02c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.26-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.91-1.79-2.23-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.55-.73-.56l-.62-.01c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.69 0 1.59 1.16 3.12 1.32 3.34.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.48.21 2.03.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </span>
      <span className="wa-fab__label">Chat on WhatsApp</span>
    </a>
  );
}

/* ---- Self-contained customizer (own toggle button, works on deploy) ---- */
function SlidersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="4" y1="8.5" x2="20" y2="8.5" />
      <line x1="4" y1="15.5" x2="20" y2="15.5" />
      <circle cx="9" cy="8.5" r="2.6" fill="var(--bg-2)" />
      <circle cx="15" cy="15.5" r="2.6" fill="var(--bg-2)" />
    </svg>
  );
}

function Customizer({ t, setTweak }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="cz">
      {open && (
        <div className="cz-panel" role="dialog" aria-label="Customize appearance">
          <div className="cz-head">
            <span className="cz-title">Customize</span>
            <button className="cz-x" onClick={() => setOpen(false)} aria-label="Close">✕</button>
          </div>
          <div className="cz-sect">Brand color</div>
          <ColorDots value={t.theme} onChange={(v) => setTweak("theme", v)} />
          <div className="cz-sect">Hero layout</div>
          <LayoutPicker value={t.heroLayout} onChange={(v) => setTweak("heroLayout", v)} />
        </div>
      )}
      <button
        className={`cz-fab ${open ? "is-open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close customizer" : "Customize appearance"}
        title="Customize appearance"
      >
        <span className="cz-fab__ico">{open ? "✕" : <SlidersIcon />}</span>
      </button>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => { applyTheme(t.theme); }, [t.theme]);

  return (
    <React.Fragment>
      <Nav />
      <main>
        <Hero layout={t.heroLayout} />
        <Proof />
        <Services />
        <BothSides />
        <HowItWorks />
        <Cases />
        <Automation />
        <Process />
        <Industries />
        <FreeAudit />
        <Skills />
        <Certs />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />

      <WhatsAppFab />
      <Customizer t={t} setTweak={setTweak} />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
