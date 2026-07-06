/* ============================================================
   Sections — part 1: Nav, Hero, Proof, Services
   ============================================================ */

function Icon({ name }) {
  const p = {
    arrow: "M7 17L17 7M17 7H8M17 7V16",
    check: "M20 6L9 17l-5-5",
    mail: "M4 6h16v12H4zM4 7l8 6 8-6",
    phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z",
    link: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1",
    trend: "M3 17l6-6 4 4 7-7M21 8v5h-5",
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={p[name]} />
    </svg>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap nav__inner">
        <a href="#top" className="brand"><span className="mark" />Risé Networks</a>
        <div className="nav__links">
          <a href="#services">Services</a>
          <a href="#model">Network</a>
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="nav__cta">
          <a className="btn btn--ghost" href={DATA.identity.instagramUrl} target="_blank" rel="noopener">Instagram</a>
          <a className="btn btn--primary" href="#contact">Start a project <span className="arrow"><Icon name="arrow" /></span></a>
        </div>
      </div>
    </nav>
  );
}

function Hero({ layout = "split" }) {
  return (
    <header className="hero" id="top" data-hero={layout}>
      <div className="hero__grid-bg" />
      <div className="wrap">
        <div className="hero__inner">
          <div>
            <Reveal className="hero__status">
              <span className="live" /> Now taking on new growth partners
            </Reveal>
            <Reveal delay={60} as="h1">
              <span className="line">We build growth</span>
              <span className="line">engines for <em className="em">modern brands.</em></span>
            </Reveal>
            <Reveal delay={140} as="p" className="hero__sub">
              A digital growth studio that handles it all — performance marketing,
              websites, UI/UX, automation & AI, and branding — built as one system
              so traffic becomes revenue and nothing slips through the cracks.
            </Reveal>
            <Reveal delay={200} className="hero__actions">
              <a className="btn btn--primary" href="#work">See our work <span className="arrow"><Icon name="arrow" /></span></a>
              <a className="btn btn--ghost" href="#contact">Tell us your goal</a>
            </Reveal>
            <Reveal delay={260} className="hero__trust">
              <span className="lbl">Trusted to grow brands across</span>
              <div className="hero__logos">
                <span>eCommerce</span><span>Jewellery</span><span>Hospitality</span>
                <span>SaaS</span><span>Real Estate</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={180} className="hero__panel">
            <div className="photo-slot">
              <image-slot id="hero-visual" shape="rect" placeholder="Drop a brand / team visual here"></image-slot>
              <div className="photo-slot__frame" />
              <div className="photo-slot__badge"><span className="live" /> Full-funnel growth studio</div>
            </div>
            <div className="live-card">
              <div className="live-card__top">
                <span className="k">Peak ROAS delivered</span>
                <span className="pill"><Icon name="trend" /> live</span>
              </div>
              <div className="live-card__val"><AnimatedNumber value={34.7} suffix="x" decimals={1} /></div>
              <GrowthCurve />
            </div>
          </Reveal>
        </div>

        <Reveal className="statrow">
          {DATA.heroStats.map((s, i) => (
            <div className="stat" key={i}>
              <AnimatedNumber value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals || 0} />
              <span className="stat__l">{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </header>
  );
}

function Proof() {
  return (
    <section className="section section--tight proof">
      <div className="wrap proof__grid">
        <div className="proof__stats">
          {DATA.proof.map((s, i) => (
            <Reveal className="proof__stat" key={i} delay={i * 70}>
              <div className="num"><AnimatedNumber value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals || 0} /></div>
              <div className="lbl">{s.label}</div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120} className="proof__chart">
          <div className="cap">
            <span className="t">Client growth · indexed</span>
            <span className="up">▲ up & to the right</span>
          </div>
          <GrowthCurve />
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="span" className="eyebrow">What we do</Reveal>
          <Reveal as="h2" delay={60}>Five services. One team. Built to work as a single growth engine.</Reveal>
          <Reveal as="p" delay={120}>Most agencies hand you off between silos. We run strategy, build, ads and automation under one roof — pointed at profit, not vanity metrics.</Reveal>
        </div>
        <div className="svc-grid">
          {DATA.services.map((s, i) => (
            <Reveal className={`svc ${i === DATA.services.length - 1 ? "svc--wide" : ""}`} key={s.n} delay={i * 70}>
              <span className="svc__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="tag-row">
                {s.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Icon, Nav, Hero, Proof, Services });
