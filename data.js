/* ============================================================
   Content for Risé Networks — digital growth studio.
   Edit copy here — components read from window.DATA.
   Client names are anonymised by industry for confidentiality.
   ============================================================ */
window.DATA = {
  identity: {
    name: "Risé Networks",
    role: "Performance Marketing · Web · Design · AI Automation",
    location: "Building growth for brands worldwide",
    email: "hello@risenetworks.in",
    phone: "+91 82909 59246",
    whatsapp: "918290959246",
    instagram: "instagram.com/risenetworks",
    instagramUrl: "https://instagram.com/risenetworks",
    site: "risenetworks.in",
  },

  // Hero headline stats
  heroStats: [
    { value: 2.4, prefix: "$", suffix: "M+", label: "ad spend managed for clients", decimals: 1 },
    { value: 34.7, suffix: "x", label: "peak return on ad spend", decimals: 1 },
    { value: 40, suffix: "+", label: "brands launched & scaled" },
    { value: 5, suffix: "", label: "countries served" },
  ],

  // Big proof band
  proof: [
    { value: 2.4, prefix: "$", suffix: "M+", label: "Total ad spend managed" },
    { value: 23, prefix: "₹", suffix: "L", label: "Sales from one ₹4L campaign" },
    { value: 40, suffix: "+", label: "Brands across 5 countries" },
    { value: 3, suffix: "x", label: "ROAS held on a $75K/mo account" },
  ],

  services: [
    {
      n: "01",
      title: "Performance Marketing",
      desc: "Google, Meta & ChatGPT Ads built around profit, not vanity clicks. Budget pacing, bid strategy and creative testing tuned to ROAS — wired to clean conversion tracking.",
      tags: ["Google Ads", "Meta Ads", "PPC", "Shopping", "GA4 / GTM"],
    },
    {
      n: "02",
      title: "Website Development",
      desc: "Fast, tracked, conversion-ready websites and stores. Shopify, WooCommerce, WordPress and custom builds that turn the traffic we send into customers.",
      tags: ["Shopify", "WordPress", "WooCommerce", "Landing Pages", "SEO"],
    },
    {
      n: "03",
      title: "UI / UX Design",
      desc: "Interfaces and journeys designed to convert. Research, wireframes, design systems and polished prototypes that feel effortless and look the part.",
      tags: ["UX Research", "Wireframes", "Figma", "Design Systems", "Prototyping"],
    },
    {
      n: "04",
      title: "Automation & AI Integrations",
      desc: "We connect ads to your CRM and bolt AI onto the busywork — instant follow-ups, lead routing, chat assistants and reporting that runs itself.",
      tags: ["Zapier", "Make", "HubSpot", "AI Agents", "Chatbots"],
    },
    {
      n: "05",
      title: "Branding & Social Media",
      desc: "Identity, content and a social presence that compounds. Logo and brand systems, content calendars and community building across the channels that matter.",
      tags: ["Brand Identity", "Content", "Instagram", "SMM", "Strategy"],
    },
  ],

  // Case studies — punchy metric-first cards, expandable. Anonymised by industry.
  cases: [
    {
      id: "automotive",
      client: "Automotive Accessories Brand",
      sector: "eCommerce · Australia",
      channel: "Performance Marketing",
      hero: { value: 34.7, suffix: "x", label: "Return on ad spend" },
      tagline: "Turned a lean AUD 5K budget into a category-leading return.",
      challenge: "A niche automotive product with a small test budget and crowded search competition.",
      did: [
        "Rebuilt account structure around high-intent product queries",
        "Tight negative-keyword sculpting to kill wasted spend",
        "Shopping + search synergy with enhanced conversion tracking",
      ],
      stats: [
        { k: "ROAS", v: "34.7x" },
        { k: "Budget", v: "AUD 5K" },
        { k: "Channel", v: "Google" },
      ],
      bars: [11, 19, 26, 31, 34.7],
      tools: ["Google Ads", "Merchant Center", "GA4", "GTM"],
      accent: true,
    },
    {
      id: "jewellery",
      client: "Gemstone Jewellery Brand",
      sector: "Jewellery · India",
      channel: "Performance + Web",
      hero: { value: 23, prefix: "₹", suffix: "L", label: "Sales in a single month" },
      tagline: "₹4L of Meta spend into ₹23L sales & 1L+ sessions in 30 days.",
      challenge: "Scale online jewellery sales fast without burning the margin on a premium catalogue.",
      did: [
        "Catalogue + advantage shopping campaigns with dynamic creative",
        "Audience layering: lookalikes, intent and warm remarketing",
        "Conversion-ready store with pixel + conversion API tracking",
      ],
      stats: [
        { k: "Sales", v: "₹23L" },
        { k: "Sessions", v: "1L+" },
        { k: "Spend", v: "₹4L" },
      ],
      bars: [4, 9, 14, 19, 23],
      tools: ["Meta Ads", "Conversion API", "Catalogue", "Shopify"],
      accent: false,
    },
    {
      id: "print",
      client: "Custom Print Marketplace",
      sector: "Print eCommerce · USA",
      channel: "Performance Marketing",
      hero: { value: 75, prefix: "$", suffix: "K/mo", label: "Budget managed at 3x ROAS" },
      tagline: "Held a steady 3x return while scaling a six-figure monthly budget.",
      challenge: "Protect efficiency while pacing a large, seasonal US ad budget across thousands of SKUs.",
      did: [
        "Daily budget pacing and bid-strategy governance",
        "Automated rules + alerts to catch overspend before it happened",
        "Funnel-level reporting from impression to revenue",
      ],
      stats: [
        { k: "Budget", v: "$75K/mo" },
        { k: "ROAS", v: "3.0x" },
        { k: "Market", v: "USA" },
      ],
      bars: [42, 55, 63, 70, 75],
      tools: ["Google Ads", "Automated Rules", "GA4", "Looker"],
      accent: false,
    },
    {
      id: "leadgen",
      client: "B2B Lead-Gen Platform",
      sector: "Lead Gen · International",
      channel: "Paid + Automation",
      hero: { value: 30, prefix: "$", suffix: "K", label: "Lead-gen budget managed" },
      tagline: "Paid campaigns wired straight into CRM for instant follow-up.",
      challenge: "Generate qualified leads and make sure none went cold after submission.",
      did: [
        "Lead-form campaigns across Google & Meta",
        "Zapier / Make routing to CRM with instant notifications",
        "Automated follow-up + sales handoff workflows",
      ],
      stats: [
        { k: "Budget", v: "$30K" },
        { k: "Flow", v: "Ads→CRM" },
        { k: "Tools", v: "Zapier" },
      ],
      bars: [8, 14, 20, 26, 30],
      tools: ["Meta Ads", "Google Ads", "Zapier", "HubSpot"],
      accent: false,
    },
    {
      id: "hospitality",
      client: "Boutique Villa & Stays",
      sector: "Hospitality · Canada",
      channel: "SEO + Social + Paid",
      hero: { value: 5, prefix: "CA$", suffix: "K", label: "Full-funnel campaign budget" },
      tagline: "SEO, social and paid working as one growth system.",
      challenge: "Build visibility and bookings for a boutique hospitality brand on a focused budget.",
      did: [
        "Local SEO + content to grow organic discovery",
        "Social media management for brand presence",
        "Paid support layered on top for reach",
      ],
      stats: [
        { k: "Budget", v: "CA$5K" },
        { k: "Mix", v: "SEO+SMM" },
        { k: "Region", v: "Canada" },
      ],
      bars: [1, 2, 3, 4, 5],
      tools: ["SEO", "SEMrush", "Meta", "Content"],
      accent: false,
    },
    {
      id: "proptech",
      client: "PropTech Listings App",
      sector: "Property App · Australia",
      channel: "ASO + App Installs",
      hero: { value: 100, suffix: "%", label: "App-store optimisation overhaul" },
      tagline: "Optimised store listing + paid installs for a property app.",
      challenge: "Drive quality downloads for a property-listing app in a competitive market.",
      did: [
        "App Store Optimisation: keywords, listing, creatives",
        "App-install campaigns tuned for quality, not just volume",
        "Content marketing to support organic discovery",
      ],
      stats: [
        { k: "Focus", v: "ASO" },
        { k: "Type", v: "Installs" },
        { k: "Region", v: "AU" },
      ],
      bars: [20, 40, 60, 80, 100],
      tools: ["ASO", "App Campaigns", "Content", "GA4"],
      accent: false,
    },
  ],

  // "and many more" — additional clients beyond the featured cases (industry-only).
  moreWork: {
    count: "40+",
    lead: "brands grown",
    note: "Across eCommerce, jewellery, SaaS, real estate, hospitality, healthcare and local services — in India, the US, Australia, Canada and the UK. Names withheld for confidentiality.",
    clients: [
      { name: "Skincare D2C", tag: "eComm" },
      { name: "Boutique Fitness", tag: "Lead Gen" },
      { name: "Realty Group", tag: "Real Estate" },
      { name: "Apparel Label", tag: "D2C" },
      { name: "B2B SaaS", tag: "Software" },
      { name: "Cloud Kitchen", tag: "Hospitality" },
      { name: "Pet Care App", tag: "App" },
      { name: "Dental Clinic", tag: "Healthcare" },
      { name: "Outdoor Gear", tag: "Shopify" },
      { name: "Resort Group", tag: "Hospitality" },
      { name: "Footwear Brand", tag: "eComm" },
      { name: "Tax Advisory", tag: "Services" },
      { name: "Florist Studio", tag: "Local" },
      { name: "EdTech Platform", tag: "EdTech" },
      { name: "Logistics Co.", tag: "B2B" },
      { name: "Beauty Salon", tag: "Local" },
      { name: "Organic Foods", tag: "D2C" },
      { name: "Creative Studio", tag: "Agency" },
      { name: "Mobility App", tag: "App" },
      { name: "Travel Brand", tag: "Travel" },
      { name: "Meal Subscription", tag: "Subscription" },
      { name: "Interiors Studio", tag: "Services" },
    ],
  },

  // Automation & AI spotlight (repurposed feature band)
  automation: {
    intro: "Campaigns and websites are only half the job. We wire them into the systems behind them — so leads route themselves, follow-ups fire instantly, and AI handles the repetitive work your team shouldn't be doing.",
    items: [
      { title: "Ads → CRM in real time", desc: "Every lead lands in your CRM the moment it's captured, routed to the right person." },
      { title: "Instant follow-up flows", desc: "Automated email, WhatsApp and SMS sequences so no enquiry ever goes cold." },
      { title: "AI assistants & chatbots", desc: "On-site and on-channel AI that qualifies leads and answers FAQs around the clock." },
      { title: "Reporting that runs itself", desc: "Live dashboards and alerts — spend, ROAS and pipeline, without the manual exports." },
    ],
  },

  // How we work (replaces single-person timeline)
  process: [
    { step: "01", title: "Discover", note: "We dig into your goals, margins, audience and numbers — then map the fastest path to measurable growth." },
    { step: "02", title: "Design & Build", note: "Brand, UI/UX, website and campaigns — built together so the destination converts the traffic we send." },
    { step: "03", title: "Launch & Automate", note: "Campaigns go live, tracking is locked in, and automation wires ads, CRM and follow-up into one system." },
    { step: "04", title: "Scale", note: "We pace budgets, test relentlessly and double down on what works — protecting efficiency as we grow." },
  ],

  skills: [
    { group: "Paid Media", items: ["Google Ads", "Meta Ads", "ChatGPT Ads", "PPC / SEM", "Shopping", "App Installs", "ASO"] },
    { group: "Web & Design", items: ["Shopify", "WordPress", "WooCommerce", "Figma", "UI/UX", "Landing Pages", "CRO"] },
    { group: "Automation & AI", items: ["Zapier", "Make", "HubSpot", "AI Agents", "Chatbots", "Workflows"] },
    { group: "Analytics & SEO", items: ["GA4", "Google Tag Manager", "Enhanced Conversions", "SEMrush", "Ahrefs", "SEO"] },
  ],

  certs: [
    "Google Ads — Search Certified",
    "Google Ads — Apps Certified",
    "AI-Powered Shopping Ads Certified",
    "GA4 & Google Tag Manager",
    "Meta Blueprint",
  ],

  testimonials: [
    {
      quote: "Risé treats our ad budget like it's their own money. They restructured our Google account in the first month, our return jumped and stayed there. The rare team that actually understands the tracking behind the numbers.",
      name: "Marketing Lead",
      org: "eCommerce brand, Australia",
    },
    {
      quote: "What set Risé apart was the automation. Leads now hit our CRM instantly with the right follow-up — nothing slips. Ads and sales finally talk to each other.",
      name: "Founder",
      org: "B2B services, India",
    },
    {
      quote: "New brand, new site, new campaigns — all from one team, all on time. Clear reporting, fast communication and real results on a tight budget.",
      name: "Operations Director",
      org: "Retail, USA",
    },
  ],

  // ===========================================================
  // THE NETWORK MODEL — connecting businesses & freelance talent
  // NOTE: benefit copy is illustrative placeholder — adjust to match
  // exactly how Risé positions the network.
  // ===========================================================

  // Two-sided value block
  bothSides: {
    intro: "Risé is a network. We connect businesses with vetted freelance specialists and run the work as one team \u2014 structured so both sides come out ahead. Companies get senior skill without the overhead; specialists get quality work on their own terms.",
    sides: [
      {
        key: "business",
        label: "For businesses",
        head: "Senior talent, none of the agency baggage.",
        points: [
          "Highly skilled, vetted specialists at a fraction of agency cost",
          "No corporate overhead, bloated retainers or red tape",
          "One project manager to talk to \u2014 not a team to wrangle",
          "Scale the people up or down as the work demands",
        ],
      },
      {
        key: "freelancer",
        label: "For freelancers",
        head: "Good work, on terms that keep you at your best.",
        points: [
          "A steady stream of well-scoped, quality projects",
          "Flexible \u2014 choose your hours, workload and projects",
          "A PM who shields you from client chaos and scope creep",
          "Fair pay for senior-level skill, paid on time",
        ],
      },
    ],
  },

  // How working with us works — engagement flow for the model
  howItWorks: {
    intro: "Getting started is deliberately simple. No drawn-out sales cycle, no managing a cast of strangers \u2014 one brief, one point of contact, real work moving.",
    steps: [
      { n: "01", title: "Tell us the project", desc: "Share the goal, scope and timeline. A quick conversation, not a lengthy pitch process." },
      { n: "02", title: "We match the talent", desc: "We pull the right specialists from a vetted network \u2014 only people who genuinely fit the brief." },
      { n: "03", title: "One PM owns delivery", desc: "A single project manager runs the work end to end, so you always have one clear point of contact." },
      { n: "04", title: "Great work, flexibly", desc: "You get senior-quality output; freelancers work in a way that keeps the quality high." },
    ],
  },

  // Industries we serve
  industries: {
    intro: "Years across categories and five countries means we've seen what moves the needle in very different markets \u2014 and what quietly drains budget in each.",
    items: [
      { title: "eCommerce & D2C", desc: "Shopping, catalogue and search built around margin, feed health and clean purchase tracking.", tags: ["Shopify", "Meta", "Google"] },
      { title: "Jewellery & premium retail", desc: "High-AOV catalogues scaled fast without burning margin \u2014 dynamic creative and warm remarketing.", tags: ["Catalogue", "Meta", "CAPI"] },
      { title: "Real estate & PropTech", desc: "Lead-gen and app installs wired into CRM so enquiries are followed up the moment they land.", tags: ["Lead Gen", "ASO", "Automation"] },
      { title: "Hospitality & travel", desc: "SEO, social and paid run as one growth system to build discovery and direct bookings.", tags: ["SEO", "SMM", "Paid"] },
      { title: "B2B & SaaS", desc: "Qualified-lead campaigns with routing, instant follow-up and sales handoff that actually converts.", tags: ["PPC", "HubSpot", "Zapier"] },
      { title: "Local & professional services", desc: "Local SEO and tightly-targeted paid that turns a modest budget into a steady pipeline of enquiries.", tags: ["Local SEO", "Maps", "CRO"] },
    ],
  },

  // FAQ
  faq: [
    {
      q: "Do you work on retainer or per project?",
      a: "Both. Most brands start with a project \u2014 an audit, a build, a campaign \u2014 and move to a monthly retainer once the system is paying back. We'll recommend whichever fits your stage, not whichever bills more.",
    },
    {
      q: "What budgets do you work with?",
      a: "Anywhere from a lean five-figure test budget to six-figure monthly spend across multiple accounts. The approach is the same: pace to profit, scale what works, cut what doesn't.",
    },
    {
      q: "Can I get everything from one team?",
      a: "Yes \u2014 that's the point. Marketing, web, design, automation and brand are delivered together, so the destination converts the traffic we send to it. One brief, one point of contact.",
    },
    {
      q: "How soon will I see results?",
      a: "Tracking and quick-win fixes land in the first couple of weeks. Meaningful, stable lifts in return usually show within the first month or two \u2014 once the work has data to learn from.",
    },
    {
      q: "I'm a freelancer \u2014 how do I join the network?",
      a: "We're always meeting senior specialists in paid media, web, design, automation and brand. Send your work and what you'd like to take on, and we'll keep you in mind for projects that fit.",
    },
    {
      q: "Where are you based, and do you work remotely?",
      a: "We're based in India and work with brands and specialists worldwide \u2014 fully remote-friendly, across time zones.",
    },
  ],

  // Lead magnet — free audit offer (placeholder offer terms)
  freeAudit: {
    eyebrow: "No strings",
    title: "Get a free growth audit.",
    desc: "Send your website or ad account and we'll send back a no-obligation audit \u2014 the quick wins, the leaks draining budget, and exactly what we'd do first. Yours to keep whether we work together or not.",
    gets: [
      "A clear read on your account or site",
      "The quick wins you can act on now",
      "A prioritised first-90-days plan",
    ],
    cta: "Claim your free audit",
    note: "Example offer \u2014 adjust the terms to whatever you actually want to give away.",
  },
};
