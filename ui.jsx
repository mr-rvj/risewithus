/* ============================================================
   UI primitives — shared across sections.
   Exposed on window at the end of file.
   ============================================================ */
const { useState, useEffect, useRef, useCallback } = React;

/* ------------------------------------------------------------
   Frozen-clock detector.
   In normal visible tabs, rAF ticks → motion runs as designed.
   In throttled/offscreen/backgrounded contexts the animation
   clock is paused (rAF, transitions AND CSS animations all freeze).
   We detect that and let components snap straight to final state,
   so content is NEVER stuck hidden. setTimeout still fires here.
   ------------------------------------------------------------ */
let _frozen = null;            // null = unknown, true/false once decided
const _frozenSubs = [];
(function detectClock() {
  let ticked = false;
  try {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      ticked = true;
      if (_frozen === null) { _frozen = false; _frozenSubs.forEach((f) => f(false)); }
    }));
  } catch (e) { /* no rAF */ }
  setTimeout(() => {
    if (!ticked && _frozen === null) { _frozen = true; _frozenSubs.forEach((f) => f(true)); }
  }, 300);
})();
function useFrozen() {
  const [frozen, setFrozen] = useState(_frozen === true);
  useEffect(() => {
    if (_frozen !== null) { setFrozen(_frozen); return; }
    const cb = (v) => setFrozen(v);
    _frozenSubs.push(cb);
    return () => { const i = _frozenSubs.indexOf(cb); if (i >= 0) _frozenSubs.splice(i, 1); };
  }, []);
  return frozen;
}

/* useInView — fire once when element scrolls into view.
   Uses a scroll/rect check (reliable across all embed contexts). */
function useInView(opts = { threshold: 0.3 }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const check = () => {
      if (done || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // trigger when the element's top crosses ~88% of the viewport,
      // or whenever any part of a tall element is already on screen
      if (r.top < vh * 0.88 && r.bottom > 0) {
        done = true;
        setSeen(true);
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    // initial checks (layout may settle a frame late)
    check();
    const t1 = setTimeout(check, 60);
    const t2 = setTimeout(check, 250);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      clearTimeout(t1); clearTimeout(t2);
    };
  }, []);
  return [ref, seen];
}

/* Reveal — translate/fade children in when scrolled into view.
   Robust against frozen animation clocks: once the element should be
   visible, a timer applies `transition:none` after the animation window,
   which forces the resting (visible) state even if a frozen transition
   left it stuck at opacity 0. */
function Reveal({ children, delay = 0, as = "div", className = "", style = {}, ...rest }) {
  const [ref, seen] = useInView({ threshold: 0.15 });
  const frozen = useFrozen();
  const [snapped, setSnapped] = useState(false);
  const visible = seen || frozen;
  useEffect(() => {
    if (!visible) return;
    const id = setTimeout(() => setSnapped(true), 820 + delay);
    return () => clearTimeout(id);
  }, [visible, delay]);
  const Tag = as;
  const hidden = !visible;
  const noTrans = frozen || snapped;
  return (
    <Tag
      ref={ref}
      className={`reveal ${hidden ? "pre" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...(noTrans ? { transition: "none" } : {}), ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* AnimatedNumber — count up to a value when in view */
function AnimatedNumber({ value, prefix = "", suffix = "", decimals = 0, duration = 1400 }) {
  const [ref, seen] = useInView({ threshold: 0.5 });
  const frozen = useFrozen();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (frozen) { setN(value); return; }
    if (!seen) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(value); return;
    }
    let raf, start;
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const tick = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setN(value * ease(p));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setN(value);
    };
    raf = requestAnimationFrame(tick);
    // Safety net: if rAF is throttled/frozen, snap to final value anyway.
    const fallback = setTimeout(() => setN(value), duration + 400);
    return () => { cancelAnimationFrame(raf); clearTimeout(fallback); };
  }, [seen, value, frozen]);
  const display = n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref} className="num">
      {prefix}{display}{suffix}
    </span>
  );
}

/* MiniBars — small animated bar chart used inside case cards */
function MiniBars({ data, active, accent }) {
  const max = Math.max(...data);
  const frozen = useFrozen();
  const on = active || frozen;
  return (
    <div className="minibars" aria-hidden="true">
      {data.map((d, i) => (
        <span
          key={i}
          className="minibar"
          style={{
            height: on ? `${(d / max) * 100}%` : "4%",
            background: i === data.length - 1
              ? (accent ? "var(--accent)" : "var(--text)")
              : "var(--line-2)",
            transitionDelay: `${i * 80}ms`,
            ...(frozen ? { transition: "none" } : {}),
          }}
        />
      ))}
    </div>
  );
}

/* GrowthCurve — animated SVG line, used in proof band */
function GrowthCurve() {
  const [ref, seen] = useInView({ threshold: 0.4 });
  const frozen = useFrozen();
  const pathRef = useRef(null);
  const [len, setLen] = useState(0);
  useEffect(() => {
    if (pathRef.current) setLen(pathRef.current.getTotalLength());
  }, []);
  const drawn = seen || frozen;
  const pts = [
    [0, 150], [70, 138], [140, 132], [210, 118],
    [280, 104], [350, 84], [420, 70], [490, 46], [560, 30], [620, 14],
  ];
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
  const area = `${d} L 620 160 L 0 160 Z`;
  return (
    <svg ref={ref} className="growth-svg" viewBox="0 0 620 160" preserveAspectRatio="none">
      <defs>
        <linearGradient id="gc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#gc-fill)" style={{ opacity: drawn ? 1 : 0, transition: frozen ? "none" : "opacity 1.2s ease .4s" }} />
      <path
        ref={pathRef}
        d={d}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: len,
          strokeDashoffset: drawn ? 0 : len,
          transition: frozen ? "none" : "stroke-dashoffset 1.6s cubic-bezier(.4,0,.2,1)",
        }}
      />
      {drawn && (
        <circle cx="620" cy="14" r="4.5" fill="var(--accent)">
          <animate attributeName="r" values="4.5;7;4.5" dur="2s" repeatCount="indefinite" begin="1.4s" />
        </circle>
      )}
    </svg>
  );
}

Object.assign(window, { useInView, useFrozen, Reveal, AnimatedNumber, MiniBars, GrowthCurve });
