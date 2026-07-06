# Risé Networks — React

A single-page site for **Risé Networks**, the full-funnel growth studio — built
on the same React architecture as the personal portfolio. Dark indigo aesthetic,
animated metrics, expandable case studies, a "how we work" process, a brand-color
theme switcher and a one-click WhatsApp button.

Built with **React via CDN + Babel in the browser** — no build step required.

---

## 🚀 Deploy (drag & drop)

1. Download and **unzip** this `rise-networks/` folder.
2. **app.netlify.com → "Add new site" → "Deploy manually"**, drag the whole folder
   (the site is split across several files that must stay together).
3. Netlify serves `index.html` automatically.

> **Local preview:** open through a tiny server, not by double-clicking the file:
> ```bash
> python3 -m http.server 8000   # then visit http://localhost:8000
> ```

---

## 📁 What's in here

| File | What it's for |
|------|---------------|
| `index.html` | Page shell — loads everything below. Rarely needs editing. |
| `styles.css` | **All visual styling** — colors, fonts, spacing, layout, the new sections. |
| `data.js` | **All the words & numbers** — services, cases, the network model, industries, FAQ, audit offer, testimonials, contact. Edit this most. |
| `ui.jsx` | Reusable pieces — animated counters, scroll reveals, charts. |
| `sections1.jsx` | Nav, hero, proof band, services. |
| `sections2.jsx` | Cases, automation/AI, process, skills, certs, testimonials, contact, footer. |
| `sections3.jsx` | **The network** (both-sides), **Getting started** (flow), **Industries**, **Free audit**, **FAQ**. |
| `app.jsx` | Themes, hero layouts, the customizer button, the WhatsApp button. |
| `tweaks-panel.jsx` | Helper library for the customizer (don't need to touch). |
| `image-slot.js` | Powers the drag-and-drop image slots. |

---

## 🧭 Section order

Hero → Proof → Services → **The network** → **Getting started** → Work →
Automation & AI → Process → **Industries** → **Free audit** → Skills → Certs →
Testimonials → **FAQ** → Contact.

The **bold** sections are the network model — their copy lives in `data.js` under
`bothSides`, `howItWorks`, `industries`, `freeAudit` and `faq`.

---

## ✏️ Editing copy (all in `data.js`)

- **Contact / WhatsApp** — `identity` at the top of `data.js`.
- **The network model** — `bothSides` (business/freelancer benefits), `howItWorks`.
- **Industries / FAQ / audit offer** — `industries`, `faq`, `freeAudit`.
- **Services, cases, testimonials** — their named arrays.

> ⚠️ **Placeholders:** the network benefits, FAQ answers, industry blurbs, the
> free-audit offer and the anonymised case figures are illustrative. Replace them
> with real numbers and offer terms before sharing publicly.

---

## 🎨 Customizer (◎ button, bottom-right)

Switches **brand color** (Risé Indigo, Electric Blue, Ultraviolet, Daylight) and
**hero layout** (Split / Centered). Defaults are in `TWEAK_DEFAULTS` near the top
of `app.jsx`.
