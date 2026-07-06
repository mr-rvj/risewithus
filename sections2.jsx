/* ============================================================
   Sections — part 2: Cases, Automation/AI, Process, Skills,
   Certs, Testimonials, Contact, Footer
   ============================================================ */

function CaseCard({ c, wide }) {
  const [open, setOpen] = useState(false);
  const [ref, seen] = useInView({ threshold: 0.35 });
  return (
    <Reveal
      className={`case ${c.accent ? "case--accent" : ""} ${wide ? "case--wide" : ""} ${open ? "open" : ""}`}
      onClick={() => setOpen((o) => !o)}
    >
      <div ref={ref}>
        <div className="case__top">
          <div>
            <div className="case__client">{c.client}</div>
            <div className="case__sector">{c.sector}</div>
          </div>
          <span className="case__channel">{c.channel}</span>
        </div>

        <div className="case__hero">
          <span className="num">
            <AnimatedNumber value={c.hero.value} prefix={c.hero.prefix || ""} suffix={c.hero.suffix || ""} decimals={Number.isInteger(c.hero.value) ? 0 : 1} />
          </span>
          <span className="hlabel">{c.hero.label}</span>
        </div>

        <p className="case__tagline">{c.tagline}</p>

        <div className="case__bars">
          <MiniBars data={c.bars} active={seen} accent={c.accent} />
        </div>

        <div className="case__expand">
          <div className="case__divider" />
          <div className="case__block-h">The challenge</div>
          <p className="case__challenge">{c.challenge}</p>
          <div className="case__block-h">What we did</div>
          <ul className="case__did">
            {c.did.map((d, i) => <li key={i}>{d}</li>)}
          </ul>
          <div className="case__statline">
            {c.stats.map((s) => (
              <div key={s.k}><div className="k">{s.k}</div><div className="v">{s.v}</div></div>
            ))}
          </div>
          <div className="tag-row">
            {c.tools.map((t) => <span className="tag" key={t}>{t}</span>)}
          </div>
        </div>

        <div className="case__foot">
          <span className="case__toggle">
            {open ? "Close case" : "Read the case"}
            <span className="chev"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg></span>
          </span>
        </div>
      </div>
    </Reveal>
  );
}

function MoreWork() {
  const m = DATA.moreWork;
  const row = (arr) => [...arr, ...arr];
  const half = Math.ceil(m.clients.length / 2);
  const rowA = m.clients.slice(0, half);
  const rowB = m.clients.slice(half);
  const Chip = ({ c }) => (
    <span className="more__chip"><span className="more__chip-name">{c.name}</span><span className="more__chip-tag">{c.tag}</span></span>
  );
  return (
    <Reveal className="more">
      <div className="more__head">
        <span className="more__count">{m.count}</span>
        <div className="more__headtext">
          <div className="more__lead">{m.lead}</div>
          <p className="more__note">{m.note}</p>
        </div>
      </div>
      <div className="more__marquees">
        <div className="marquee">
          <div className="marquee__track">{row(rowA).map((c, i) => <Chip c={c} key={i} />)}</div>
        </div>
        <div className="marquee marquee--rev">
          <div className="marquee__track">{row(rowB).map((c, i) => <Chip c={c} key={i} />)}</div>
        </div>
      </div>
      <div className="more__foot">
        <span className="more__footnote">A selection — full client list and references available on request.</span>
        <a className="btn btn--ghost" href="#contact">Ask about your industry <span className="arrow"><Icon name="arrow" /></span></a>
      </div>
    </Reveal>
  );
}

function Cases() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="span" className="eyebrow">Selected work</Reveal>
          <Reveal as="h2" delay={60}>Real budgets. Real returns. Click any card for the full story.</Reveal>
          <Reveal as="p" delay={120}>A snapshot of campaigns and builds across eCommerce, jewellery, hospitality and apps — delivered across five countries.</Reveal>
        </div>
        <div className="case-grid">
          {DATA.cases.map((c, i) => (
            <CaseCard c={c} key={c.id} wide={i === 0} />
          ))}
        </div>
        <MoreWork />
      </div>
    </section>
  );
}

function Automation() {
  const w = DATA.automation;
  return (
    <section className="section webdev" id="ai">
      <div className="wrap webdev__grid">
        <div>
          <Reveal as="span" className="eyebrow">Automation & AI</Reveal>
          <Reveal as="h2" delay={60} style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "clamp(28px,4vw,42px)", letterSpacing: "-0.02em", lineHeight: 1.06, marginTop: 18 }}>
            We don't just run the ads — we automate the system behind them.
          </Reveal>
          <Reveal as="p" delay={120} style={{ color: "var(--text-dim)", marginTop: 18, fontSize: 16, maxWidth: "44ch", textWrap: "pretty" }}>
            {w.intro}
          </Reveal>
        </div>
        <div className="webdev__list">
          {w.items.map((it, i) => (
            <Reveal className="webdev__item" key={it.title} delay={i * 70}>
              <h4>{it.title}</h4>
              <p>{it.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section" id="process">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="span" className="eyebrow">How we work</Reveal>
          <Reveal as="h2" delay={60}>A clear path from goal to growth — no black boxes.</Reveal>
        </div>
        <div className="process-grid">
          {DATA.process.map((p, i) => (
            <Reveal className="proc" key={p.step} delay={i * 70}>
              <span className="proc__step">{p.step}</span>
              <h3 className="proc__title">{p.title}</h3>
              <p className="proc__note">{p.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section--tight" id="skills">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="span" className="eyebrow">Stack & capabilities</Reveal>
          <Reveal as="h2" delay={60}>The tools behind the results.</Reveal>
        </div>
        <div className="skills-grid">
          {DATA.skills.map((col, i) => (
            <Reveal className="skillcol" key={col.group} delay={i * 70}>
              <h4>{col.group}</h4>
              <ul>{col.items.map((s) => <li key={s}>{s}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certs() {
  return (
    <section className="section section--tight" id="certs">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="span" className="eyebrow">Certified</Reveal>
          <Reveal as="h2" delay={60}>Google & Meta certified across the channels that matter.</Reveal>
        </div>
        <div className="cert-row">
          {DATA.certs.map((c, i) => (
            <Reveal className="cert" key={c} delay={i * 60}>
              <span className="badge"><svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
              <span>{c}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section" id="words">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="span" className="eyebrow">In their words</Reveal>
          <Reveal as="h2" delay={60}>What it's like to work with us.</Reveal>
        </div>
        <div className="test-grid">
          {DATA.testimonials.map((t, i) => (
            <Reveal className="test" key={i} delay={i * 80}>
              <div className="test__mark">&ldquo;</div>
              <p className="test__q">{t.quote}</p>
              <div className="test__who">
                <div className="test__name">{t.name}</div>
                <div className="test__org">{t.org}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="test__note">Client names withheld for confidentiality — references available on request.</p>
      </div>
    </section>
  );
}

function Contact() {
  const id = DATA.identity;
  return (
    <section className="section cta" id="contact">
      <div className="cta__bg" />
      <div className="wrap cta__inner">
        <Reveal as="span" className="eyebrow" style={{ justifyContent: "center" }}>Let's talk</Reveal>
        <Reveal as="h2" delay={60} style={{ marginTop: 18 }}>
          Got a brand to <span className="em">grow?</span>
        </Reveal>
        <Reveal as="p" delay={120}>
          Tell us where you want to be — more sales, more leads, a sharper brand or a
          smarter system — and we'll show you the path to get there.
        </Reveal>
        <Reveal delay={180} className="cta__actions">
          <a className="btn btn--primary" href={`mailto:${id.email}`}>Start a conversation <span className="arrow"><Icon name="arrow" /></span></a>
          <a className="btn btn--ghost" href={id.instagramUrl} target="_blank" rel="noopener">Follow on Instagram</a>
        </Reveal>
        <Reveal delay={240} className="cta__contacts">
          <a href={`mailto:${id.email}`}><Icon name="mail" /> {id.email}</a>
          <a href={`tel:${id.phone.replace(/\s/g, "")}`}><Icon name="phone" /> {id.phone}</a>
          <a href={`https://${id.site}`} target="_blank" rel="noopener"><Icon name="link" /> {id.site}</a>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const id = DATA.identity;
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span className="c">© {new Date().getFullYear()} {id.name} · Performance · Web · Design · AI</span>
        <div className="footer__links">
          <a href={`mailto:${id.email}`}>Email</a>
          <a href={id.instagramUrl} target="_blank" rel="noopener">Instagram</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { CaseCard, Cases, MoreWork, Automation, Process, Skills, Certs, Testimonials, Contact, Footer });
