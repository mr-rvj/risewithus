/* ============================================================
   Sections — part 3: BothSides (the network), HowItWorks,
   Industries, FreeAudit, FAQ
   ============================================================ */

const SIDE_ICONS = {
  business: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="8" width="18" height="12" rx="1.5" />
      <path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
    </svg>
  ),
  freelancer: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="3.4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  ),
};

function BothSides() {
  const b = DATA.bothSides;
  return (
    <section className="section both" id="model">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="span" className="eyebrow">The network</Reveal>
          <Reveal as="h2" delay={60}>A network built so both sides actually win.</Reveal>
          <Reveal as="p" delay={120}>{b.intro}</Reveal>
        </div>
        <div className="both-grid">
          {b.sides.map((s, i) => (
            <Reveal className={`side side--${s.key}`} key={s.key} delay={i * 90}>
              <div className="side__head">
                <span className="side__ico">{SIDE_ICONS[s.key]}</span>
                <span className="side__label">{s.label}</span>
              </div>
              <h3 className="side__head-line">{s.head}</h3>
              <ul className="side__pts">
                {s.points.map((pt) => (
                  <li key={pt}>
                    <span className="side__tick"><Icon name="check" /></span>
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
          <div className="both-amp" aria-hidden="true"><span>&amp;</span></div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const h = DATA.howItWorks;
  return (
    <section className="section hiw" id="how">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="span" className="eyebrow">Getting started</Reveal>
          <Reveal as="h2" delay={60}>One brief. One point of contact. Real work moving.</Reveal>
          <Reveal as="p" delay={120}>{h.intro}</Reveal>
        </div>
        <div className="hiw-flow">
          {h.steps.map((s, i) => (
            <Reveal className="hiw-step" key={s.n} delay={i * 80}>
              <div className="hiw-step__top">
                <span className="hiw-step__n">{s.n}</span>
                {i < h.steps.length - 1 && <span className="hiw-step__arrow"><Icon name="arrow" /></span>}
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const ind = DATA.industries;
  return (
    <section className="section" id="industries">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="span" className="eyebrow">Where we work</Reveal>
          <Reveal as="h2" delay={60}>Industries we know how to grow.</Reveal>
          <Reveal as="p" delay={120}>{ind.intro}</Reveal>
        </div>
        <div className="ind-grid">
          {ind.items.map((it, i) => (
            <Reveal className="ind" key={it.title} delay={i * 60}>
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
              <div className="tag-row">
                {it.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FreeAudit() {
  const f = DATA.freeAudit;
  const id = DATA.identity;
  const subject = encodeURIComponent("Free growth audit request");
  const body = encodeURIComponent("Hi Risé Networks, I'd like a free growth audit. Here's my website / ad account: ");
  return (
    <section className="section audit-sec" id="audit">
      <div className="wrap">
        <Reveal className="audit">
          <div className="audit__glow" aria-hidden="true" />
          <div className="audit__main">
            <span className="eyebrow audit__eyebrow">{f.eyebrow}</span>
            <h2 className="audit__title">{f.title}</h2>
            <p className="audit__desc">{f.desc}</p>
            <a className="btn btn--primary audit__cta" href={`mailto:${id.email}?subject=${subject}&body=${body}`}>
              {f.cta} <span className="arrow"><Icon name="arrow" /></span>
            </a>
          </div>
          <div className="audit__gets">
            <span className="audit__gets-h">What you get</span>
            <ul>
              {f.gets.map((g) => (
                <li key={g}>
                  <span className="audit__tick"><Icon name="check" /></span>
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FaqItem({ item, idx }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal className={`faq ${open ? "open" : ""}`} delay={idx * 50}>
      <button className="faq__q" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="faq__ix">{String(idx + 1).padStart(2, "0")}</span>
        <span className="faq__qtext">{item.q}</span>
        <span className="faq__plus" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" className="faq__bar-v" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
      </button>
      <div className="faq__a">
        <p>{item.a}</p>
      </div>
    </Reveal>
  );
}

function Faq() {
  const id = DATA.identity;
  return (
    <section className="section faq-sec" id="faq">
      <div className="wrap faq-sec__grid">
        <div className="faq-sec__head">
          <Reveal as="span" className="eyebrow">Good to know</Reveal>
          <Reveal as="h2" delay={60} className="faq-sec__h">Questions clients & freelancers ask.</Reveal>
          <Reveal as="p" delay={120} className="faq-sec__sub">
            Didn't find yours? Ask directly — we reply fast.
          </Reveal>
          <Reveal delay={180}>
            <a className="btn btn--ghost faq-sec__btn" href={`mailto:${id.email}`}>
              Ask a question <span className="arrow"><Icon name="arrow" /></span>
            </a>
          </Reveal>
        </div>
        <div className="faq-list">
          {DATA.faq.map((item, i) => (
            <FaqItem item={item} idx={i} key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { BothSides, HowItWorks, Industries, FreeAudit, Faq, FaqItem });
