---
# === META ===
slug: cms
slugEn: cms
serviceId: S/04
ogImage: /og/cms.jpg

# === ICELANDIC ===
is:
  title: "Sérsniðin kerfi & Custom CMS · Frá grunni · HMD Reykjavík"
  description: "Sérsniðnar vefsíðu-lausnir og custom CMS. Engin WordPress, engar áskriftir, engin lock-in. Karl byggir kerfin sniðin að þínum þörfum, þú átt allan kóða."
  keywords: "custom CMS, sérsniðnar vefsíður, headless CMS, Astro CMS, sérsniðin vefkerfi, web app Ísland, vefþróun Reykjavík"
  serviceName: "Sérsniðin kerfi"
  ogTitle: "Custom CMS · Sniðin að þínum þörfum · HMD"
  ogDescription: "Sérsniðin vefkerfi frá grunni. Þú átt allan kóða, engin lock-in. Karl byggir."

# === ENGLISH ===
en:
  title: "Custom CMS & Web Systems · Built from Scratch · HMD Reykjavík"
  description: "Custom website systems and CMS. No WordPress, no subscriptions, no lock-in. Karl builds systems tailored to your needs — you own all the code."
  keywords: "custom CMS Iceland, headless CMS, Astro CMS, custom web application, Reykjavik developer, bespoke website system"
  serviceName: "Custom CMS"
  ogTitle: "Custom CMS · Built for Your Needs · HMD"
  ogDescription: "Custom web systems from scratch. You own all the code, no lock-in. Karl builds."
---

# /thjonusta/cms/ + /en/services/cms/

> Service page S/04 — Sérsniðin kerfi (Custom CMS).
> **Voice review status:** ✅ pragmatic-pass · last reviewed: 2026-04-28

---

## Spec strip

### 🇮🇸 Icelandic
| Label | Value | Emphasis |
|---|---|---|
| `// SERVICE ID` | S/04 — CMS | — |
| `// FLOKKUR` | Bakendi + frontendi | — |
| `// STAKKUR` | Astro · D1 · Workers | — |
| `// EIGN` | Þú átt allt | ✓ mint |
| `// AFHENDING` | 8–24 vikur | — |

### 🇬🇧 English
| Label | Value | Emphasis |
|---|---|---|
| `// SERVICE ID` | S/04 — CMS | — |
| `// CATEGORY` | Backend + frontend | — |
| `// STACK` | Astro · D1 · Workers | — |
| `// OWNERSHIP` | You own everything | ✓ mint |
| `// DELIVERY` | 8–24 weeks | — |

---

## Hero

### 🇮🇸 Icelandic
- **Bracket eyebrow:** Þjónusta 04 — CMS
- **H1:**
  ```
  Sérsniðin<wbr/> kerfi.
  <span class="en">Custom CMS & web systems</span>
  ```
- **Brief:** Vefkerfi sem eru sniðin að þínu efni, ekki almenn CMS sem reyna að þjóna öllum. Karl byggir, þú átt kóðann.
- **CTA label:** Skoða þjónustu
- **CTA href:** `#engagements`

### 🇬🇧 English
- **Bracket eyebrow:** Service 04 — CMS
- **H1:**
  ```
  Custom<wbr/> systems.
  <span class="en">Sérsniðin kerfi og custom CMS</span>
  ```
- **Brief:** Web systems tailored to your content — not generic CMSs trying to serve everyone. Karl builds, you own the code.
- **CTA label:** View service
- **CTA href:** `#engagements`

---

## Lede

### 🇮🇸 Icelandic
> Engir milliliðir. <span class="accent">Engin lock-in.</span> Bara <span class="gold">kerfi sem virkar.</span>

### 🇬🇧 English
> No middlemen. <span class="accent">No lock-in.</span> Just <span class="gold">systems that work.</span>

---

## §01 Problem — Myths vs Reality

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `01`
- label: `The problem`
- center: `Goðsagnir um CMS`
- right: `Hreinskilið`

**Heading:** Hvers vegna <span class="accent">WordPress</span> brotnar.

**Intro:** Almenn CMS reyna að þjóna öllum, og þjóna engum vel. Þeir sem velja Wix eða Webflow halda þau hafi sparað tíma, en endurkoma síðar með reikning sem þeir bjuggust ekki við. Fjórar algengar goðsagnir.

**Myth rows:**

1. **Myth:** "WordPress er ókeypis og hefur plugin fyrir allt."
   **Reality short:** WordPress kostar 50–200 þús/ár í hosting og plugins. Plugin-chaos brotnar reglulega.
   **Reality detail:** Hver plugin er kóðinn frá öðrum. Þeir uppfærast misjafnlega, brotna saman, hafa öryggisholum. WordPress vefur með 20+ plugin er <strong>hús byggt úr 20 mismunandi byggingaraðilum sem aldrei töluðu saman</strong>. Endurnýjun, viðhald og brot eru reglubundnir kostnaðir.

2. **Myth:** "Wix og Webflow eru hraðir og einfaldir."
   **Reality short:** Þeir eru hraðir að setja upp en hægir að keyra og dýrir til langs tíma.
   **Reality detail:** Lighthouse score er sjaldan yfir 70 á Wix. Webflow er betri en hefur takmarkanir á CMS sem birtast þegar þú vilt eitthvað sérsniðið. Báðir læsa þér í pall, þú getur ekki flutt vefinn ef þú vilt skipta. <strong>30+ þús/mánuði ævilangt</strong>.

3. **Myth:** "Caching og CDN leysa hraðavandamál."
   **Reality short:** Caching er band-aid á arkitektúr-vandamáli. Hröð vefur byrjar á réttri arkitektúr.
   **Reality detail:** Static-first vefur (Astro, Next.js static) er hraður vegna þess að það er ekkert sem getur tafið. Cache-d WordPress síða er enn að bíða eftir database query, render-pipeline, plugin-execution. Caching gerir hægan vef <strong>aðeins minna hægan</strong>, ekki hraðan.

4. **Myth:** "Þú átt vefinn af því þú borgaðir fyrir hann."
   **Reality short:** Á flestum CMS-pöllum áttu ekki kóðann, gögnin, eða útgáfuna.
   **Reality detail:** Á Wix áttu ekki HTML þitt. Á Webflow áttu CMS-data en ekki kóða. Á WordPress áttu plugin-license en ekki sjálft framkerfi. <strong>Þegar þú borgar 30 þús/mánuði fyrir CMS, ert þú að leigja vefinn þinn</strong>. Hjá HMD áttu allt frá fyrsta degi.

### 🇬🇧 English

**Section spec strip:**
- num: `01`
- label: `The problem`
- center: `CMS myths debunked`
- right: `Direct, no hedging`

**Heading:** Why <span class="accent">WordPress</span> breaks.

**Intro:** Generic CMSs try to serve everyone and serve no one well. Those who pick Wix or Webflow think they saved time, then come back later with bills they didn't expect. Four common myths.

**Myth rows:**

1. **Myth:** "WordPress is free and has a plugin for everything."
   **Reality short:** WordPress costs 50–200k ISK/year in hosting and plugins. Plugin chaos breaks regularly.
   **Reality detail:** Every plugin is code from someone else. They update unevenly, break each other, and have security holes. A WordPress site with 20+ plugins is <strong>a house built by 20 different builders who never talked to each other</strong>. Renewal, maintenance, and breakage are regular costs.

2. **Myth:** "Wix and Webflow are fast and simple."
   **Reality short:** They're fast to set up but slow to run and expensive long-term.
   **Reality detail:** Lighthouse scores rarely exceed 70 on Wix. Webflow is better but has CMS limitations that surface when you want anything custom. Both lock you into the platform — you can't migrate the site if you want to switch. <strong>30+k/month forever</strong>.

3. **Myth:** "Caching and CDN solve speed problems."
   **Reality short:** Caching is a band-aid on an architecture problem. Fast sites start with the right architecture.
   **Reality detail:** A static-first site (Astro, Next.js static) is fast because there's nothing that can slow it down. A cached WordPress site is still waiting on database queries, render pipelines, plugin execution. Caching makes a slow site <strong>slightly less slow</strong>, not fast.

4. **Myth:** "You own the site because you paid for it."
   **Reality short:** On most CMS platforms you don't own the code, the data, or the deployment.
   **Reality detail:** On Wix you don't own your HTML. On Webflow you own the CMS data but not the code. On WordPress you own plugin licenses but not the framework. <strong>When you pay 30k/month for a CMS, you're renting your website</strong>. At HMD, you own everything from day one.

---

## §02 Approach — Three Layers + Deep Content

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `02`
- label: `Approach`
- center: `Hvernig við byggjum`
- right: `Static-first · Custom · Owned`

**Heading:** Hvernig við <span class="accent">byggjum.</span>

**Intro:** Hver kerfi sem við byggjum byggir á sömu þremur lögum. Þetta eru ekki málamiðlanir, þetta eru val sem skilar mælanlegum árangri og lágum langtíma kostnaði.

**Three layers:**
1. **Static-first frontendi** — Astro framleiðir stöðugt HTML sem hleðst úr CDN. Ekki SSR, ekki client-side rendering, ekki database query í runtime fyrir flesta síðu.
2. **Sérsniðið admin** — CMS sniðinn að þínu efni, ekki almennt "skrifaðu allt í blocks". Þrír reitir ef þú þarft þrjá reiti, ekki 30 sem þú þarft að ignora.
3. **Þú átt allan kóðann** — GitHub repo þitt, hosting partner sem þú getur skipt um, database staðla-rétt og flytjanleg. Engar lock-in punktar.

**Tools metadata (sticky aside):**
| Label | Value |
|---|---|
| Frontend | Astro 4+ |
| Admin UI | Custom (Karl) |
| Database | D1 / Postgres |
| Hosting | Cloudflare Pages |
| Functions | Cloudflare Workers |
| Auth | Lucia / clerk |
| Storage | R2 / Cloudflare Images |
| Repo | GitHub (þú átt) |

**Deep content body:**

### Static-first er <span class="accent">öryggi</span> + <span class="accent">hraði.</span>

WordPress er PHP sem keyrir í hvert skipti sem einhver heimsækir vefinn. Þetta þýðir: database query, plugin execution, theme rendering, allt í runtime. Hver eining er hugsanlegt vandamál, hægð, öryggishola, brotið plugin.

Static-first vefur er <strong>HTML</strong> sem hefur þegar verið byggður. Notandi heimsækir, fær HTML úr CDN, allt á 100 ms. <strong>Engin runtime áhætta</strong>, engin database query að mistakast, engin plugin að uppfæra. Vefurinn brotnar ekki vegna þess að það er ekkert að brjóta.

### CMS sniðinn að <span class="accent">þínu efni,</span> ekki almennt.

Almenn CMS gefa þér 1000 valkosti, þú þarft 10. Þetta býr til ringulreið fyrir teymið og dýrar villur (rangur reitur fylltur, óþekkt einkenni notuð). <strong>Sérsniðið CMS gefur þér nákvæmlega þá reiti sem þú þarft</strong>, og engan annan.

Karl skoðar efnistegundirnar þínar (blogg, verkefni, vörur, atburðir, hvað sem þú hefur), og byggir admin sem hefur einn reit fyrir hverja raunverulega þörf. Niðurstaðan: teymið þitt skilur kerfið á <strong>15 mínútum</strong>, ekki 4 klst þjálfun og 6 mánaða learning curve.

### Þú átt allt: <span class="accent">kóða, gögn, hosting.</span>

GitHub repo er þitt. Database er PostgreSQL á Cloudflare D1 eða Supabase, sem fylgir SQL stöðlum og er flytjanleg. Hosting er Cloudflare Pages eða Vercel, sem þú getur skipt um. <strong>Engir lock-in punktar í okkar arkitektúr.</strong>

Þetta þýðir að ef þú vilt skipta um þróunaraðila eftir 2 ár, þá getur næsti aðili tekið við án vandræða. Ef þú vilt selja fyrirtækið, þá er codebase tilbúinn fyrir due diligence. Ef við hættum (sem við munum ekki) þá er allt í höndum þínum, ekki læst inni á einhverjum lokuðum palli.

### Notum <span class="accent">Cloudflare</span> sem grunn.

Cloudflare gefur okkur (og þér) static hosting (Pages), edge functions (Workers), database (D1), object storage (R2), image hosting (Cloudflare Images), og CDN. Allt fyrir minna en 1.500 ISK/mánuði fyrir flest verkefni.

Þetta er ekki bara verðmunur, þetta er arkitektúr-val. Cloudflare er <strong>edge-first</strong>, sem þýðir að allt keyrir nálægt notandanum landfræðilega. Síða frá Reykjavík hleðst hraðar fyrir notanda í Tokyo en flest WordPress-vefur í íslensku hosting.

### 🇬🇧 English

**Section spec strip:**
- num: `02`
- label: `Approach`
- center: `How we build`
- right: `Static-first · Custom · Owned`

**Heading:** How we <span class="accent">build.</span>

**Intro:** Every system we build rests on the same three layers. They're not compromises — they're choices that deliver measurable results and low long-term cost.

**Three layers:**
1. **Static-first frontend** — Astro generates static HTML served from CDN. No SSR, no client-side rendering, no database queries at runtime for most pages.
2. **Custom admin** — CMS tailored to your content, not a generic "write everything in blocks". Three fields if you need three fields, not 30 you have to ignore.
3. **You own all the code** — Your GitHub repo, swappable hosting, standards-compliant portable database. No lock-in points.

**Tools metadata (sticky aside):**
| Label | Value |
|---|---|
| Frontend | Astro 4+ |
| Admin UI | Custom (Karl) |
| Database | D1 / Postgres |
| Hosting | Cloudflare Pages |
| Functions | Cloudflare Workers |
| Auth | Lucia / Clerk |
| Storage | R2 / Cloudflare Images |
| Repo | GitHub (yours) |

**Deep content body:**

### Static-first is <span class="accent">security</span> + <span class="accent">speed.</span>

WordPress is PHP running every time someone visits. That means: database queries, plugin execution, theme rendering — all at runtime. Every component is a potential problem, slowdown, security hole, broken plugin.

A static-first site is <strong>HTML</strong> that's already been built. The user visits, gets HTML from CDN, everything in 100ms. <strong>No runtime risk</strong>, no database queries to fail, no plugins to update. The site doesn't break because there's nothing to break.

### A CMS tailored to <span class="accent">your content,</span> not generic.

Generic CMSs give you 1,000 options when you need 10. This creates noise for the team and expensive mistakes (wrong field filled, unknown feature used). <strong>A custom CMS gives you exactly the fields you need</strong>, and nothing else.

Karl looks at your content types (blog, projects, products, events — whatever you have) and builds an admin with one field per real need. The result: your team understands the system in <strong>15 minutes</strong>, not a 4-hour training and 6-month learning curve.

### You own it all: <span class="accent">code, data, hosting.</span>

The GitHub repo is yours. The database is PostgreSQL on Cloudflare D1 or Supabase, SQL-standards-compliant and portable. Hosting is Cloudflare Pages or Vercel, swappable. <strong>No lock-in points in our architecture.</strong>

This means if you want to switch developers in 2 years, the next person can take over without trouble. If you want to sell the company, the codebase is ready for due diligence. If we stop (we won't), everything is in your hands — not locked into some closed platform.

### We use <span class="accent">Cloudflare</span> as the foundation.

Cloudflare gives us (and you) static hosting (Pages), edge functions (Workers), database (D1), object storage (R2), image hosting (Cloudflare Images), and CDN. All for under 1,500 ISK/month for most projects.

This isn't just a price difference — it's an architecture choice. Cloudflare is <strong>edge-first</strong>, meaning everything runs geographically close to the user. A site from Reykjavík loads faster for a user in Tokyo than most WordPress sites on Icelandic hosting.

---

## §03 Included — Checklist + Tech Promise

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `03`
- label: `Included`
- center: `Hvað er innifalið`
- right: `Eftir umfangi`

**Heading:** Hvað er <span class="accent">innifalið.</span>

**Intro:** Innihald þjónustunnar fer eftir hvaða [þjónustuformi](#engagements) þú velur. Þetta er það sem er sameiginlegt hjá öllum CMS verkefnum.

**Checklist blocks:**

#### `// Frontendi`
- Astro 4+ framework — Staðlað ✓ mint
- Sérsniðin hönnun — Innifalið ✓ mint
- Mobile-first responsive — Allar síður ✓ mint
- Lighthouse 95+ tryggjað — Allar síður ✓ mint
- Schema markup — Sjálfvirkt
- SEO innleiðing — Innifalið ✓ mint

#### `// Admin & CMS`
- Sérsniðnar gagnagerðir — Eftir efni ✓ mint
- Live preview — Innifalið ✓ mint
- Markdown + WYSIWYG — Bæði stutt
- Image upload + cropping — Innifalið ✓ mint
- Notendakerfi — Multi-user
- Audit log — Innifalið ✓ mint

#### `// Bakendi & gögn`
- PostgreSQL/D1 database — Þú átt ✓ mint
- Backup á GitHub — Daglega
- API endpoints — Eftir þörfum
- Email-tenging — Resend
- Form handling — Innifalið ✓ mint
- 3rd-party integration — Eftir þörfum

#### `// Útgáfa & viðhald`
- Cloudflare Pages setup — Innifalið ✓ mint
- CI/CD pipeline — GitHub Actions ✓ mint
- Environment management — Dev/Staging/Prod
- 30 daga fínstilling — Innifalið ✓ mint
- Þjálfun á CMS — 4 klst innifalið ✓ mint
- Þróunarhandbók — Innifalið ✓ mint

**Promise block:**
- **Label:** `// TECH PROMISE`
- **Heading:** <span class="accent">Engin lock-in,</span> aldrei.
- **Body:** Allur kóði á <strong>GitHub repo þú átt</strong>. Database flytjanleg. Hosting skiptanlegt. <strong>Þú getur sagt skilið við HMD á hverri stundu</strong> og næsti þróunaraðili getur tekið við án vandræða. Þetta er innbyggt í arkitektúr okkar, ekki loforð.

**Score tiles (4):**
| Number | Label |
|---|---|
| 100 | Performance |
| 100 | Accessibility |
| 100 | Best Practices |
| 100 | SEO |

### 🇬🇧 English

**Section spec strip:**
- num: `03`
- label: `Included`
- center: `What's included`
- right: `By scope`

**Heading:** What's <span class="accent">included.</span>

**Intro:** What you get depends on which [engagement type](#engagements) you choose. Here's what's shared across all CMS projects.

**Checklist blocks:**

#### `// Frontend`
- Astro 4+ framework — Standard ✓ mint
- Custom design — Included ✓ mint
- Mobile-first responsive — All pages ✓ mint
- Lighthouse 95+ guaranteed — All pages ✓ mint
- Schema markup — Automatic
- SEO setup — Included ✓ mint

#### `// Admin & CMS`
- Custom data models — By content ✓ mint
- Live preview — Included ✓ mint
- Markdown + WYSIWYG — Both supported
- Image upload + cropping — Included ✓ mint
- User system — Multi-user
- Audit log — Included ✓ mint

#### `// Backend & data`
- PostgreSQL/D1 database — You own ✓ mint
- Backup on GitHub — Daily
- API endpoints — As needed
- Email integration — Resend
- Form handling — Included ✓ mint
- 3rd-party integration — As needed

#### `// Launch & maintenance`
- Cloudflare Pages setup — Included ✓ mint
- CI/CD pipeline — GitHub Actions ✓ mint
- Environment management — Dev/Staging/Prod
- 30 days of tuning — Included ✓ mint
- CMS training — 4 hours included ✓ mint
- Developer handbook — Included ✓ mint

**Promise block:**
- **Label:** `// TECH PROMISE`
- **Heading:** <span class="accent">No lock-in,</span> ever.
- **Body:** All code on <strong>a GitHub repo you own</strong>. Portable database. Swappable hosting. <strong>You can leave HMD at any time</strong> and the next developer can take over without trouble. This is built into our architecture — not a promise.

**Score tiles (4):**
| Number | Label |
|---|---|
| 100 | Performance |
| 100 | Accessibility |
| 100 | Best Practices |
| 100 | SEO |

---

## §04 Process

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `04`
- label: `Process`
- center: `CMS-ferlið`
- right: `Discover → Architect → Build → Ship`

**Heading:** Ferlið í <span class="accent">stuttu</span> máli.

**Steps (4):**

1. **Discover** — `// Vika 1–2` — Greining á efnistegundum, notendaflæði, gagnagerðum. Skýr arkitektúr-skjal sem báðir aðilar samþykkja.

2. **Architect** — `// Vika 2–4` — Database design, API design, admin UI design, hosting arkitektúr. Þetta er þungavinnan, hér ákveðum við hvernig kerfið vinnur.

3. **Build** — `// Vika 4–18` — Frontend smíði, admin smíði, gagnaflutningur (ef migration), CI/CD setup, testing. Þú sérð staging útgáfu í rauntíma.

4. **Ship** — `// Vika 18–24` — Útgáfa, þjálfun, þróunarhandbók, 30 daga fínstilling. Eftir það, valfrjáls vefumsjón eða þróunaraðstoð.

### 🇬🇧 English

**Section spec strip:**
- num: `04`
- label: `Process`
- center: `CMS process`
- right: `Discover → Architect → Build → Ship`

**Heading:** The process in <span class="accent">brief.</span>

**Steps (4):**

1. **Discover** — `// Week 1–2` — Analysis of content types, user flows, data models. Clear architecture document both sides sign off on.

2. **Architect** — `// Week 2–4` — Database design, API design, admin UI design, hosting architecture. This is the heavy lifting — where we decide how the system works.

3. **Build** — `// Week 4–18` — Frontend build, admin build, data migration (if migrating), CI/CD setup, testing. You see a staging version in real time.

4. **Ship** — `// Week 18–24` — Launch, training, developer handbook, 30 days of tuning. Then optional ongoing care or development support.

---

## §05 Related Work

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `05`
- label: `Related work`
- center: `Custom CMS verkefni`
- right: `02 of 04 displayed`

**Heading:** Verkefni á <span class="accent">þessari</span> þjónustu.

**Cases (2):**

1. **Norðurljós Capital**
   - id: `[ V/01 ]`
   - href: `/verkefni/nordurljos-capital/`
   - meta: `2024 · 18 vikur`
   - thumbVariant: `thumb-fintech`
   - desc: Fjárfestingafyrirtæki með sérsniðnu CMS fyrir fjárfestingaskýrslur. Notendakerfi með multi-tenant aðgangi.

2. **Eldfjall Brugghús**
   - id: `[ V/02 ]`
   - href: `/verkefni/eldfjall-brugghus/`
   - meta: `2023 · 14 vikur`
   - thumbVariant: `thumb-brewery`
   - desc: Brugghús með e-verslun. CMS sniðinn að bjórum, atburðum og dreifingaraðilum, byggð á Astro + D1.

### 🇬🇧 English

**Section spec strip:**
- num: `05`
- label: `Related work`
- center: `Custom CMS projects`
- right: `02 of 04 displayed`

**Heading:** Work on <span class="accent">this</span> service.

**Cases (2):**

1. **Norðurljós Capital**
   - id: `[ V/01 ]`
   - href: `/en/work/nordurljos-capital/`
   - meta: `2024 · 18 weeks`
   - thumbVariant: `thumb-fintech`
   - desc: Investment firm with custom CMS for investment reports. Multi-tenant user system with access controls.

2. **Eldfjall Brugghús**
   - id: `[ V/02 ]`
   - href: `/en/work/eldfjall-brugghus/`
   - meta: `2023 · 14 weeks`
   - thumbVariant: `thumb-brewery`
   - desc: Brewery with e-commerce. CMS tailored to beers, events, and distributors, built on Astro + D1.

---

## §06 Engagement Types

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `06`
- label: `Engagement types`
- center: `Þrjár leiðir til að vinna saman`
- right: `Velja eftir þörfum`

**Heading:** Þrjár leiðir til að <span class="accent">vinna saman.</span>

**Intro:** Sérsniðin kerfi eru ekki einn hlutur. Það fer eftir hvort þú þarft litla CMS á núverandi vef, fullnaðan custom-bygginu, eða langtímasamstarf í þróun. Hér eru þrjú þjónustuform.

**Engagement cards (3):**

1. **Architecture Review** (Audit)
   - id: `[ E/01 ]`
   - nameEn: `Audit`
   - purpose: Fyrir þá sem vilja **vita stöðuna** á núverandi kerfi áður en þeir taka ákvarðanir.
   - meta: `// TÍMI` 2–3 vikur · `// AFURÐ` Skýrsla ✓ mint
   - features:
     - Tæknileg úttekt á núverandi kerfi
     - Performance analýsa
     - Öryggis-úttekt
     - Migration plan (ef þarf)
     - Forgangslisti
     - 30 mín kynningarfundur
   - ctaHref: `/samband/?service=cms-audit`

2. **Custom CMS Build** (Standard) ★ FEATURED
   - id: `[ E/02 ]`
   - nameEn: `Build`
   - badge: `// VINSÆLAST`
   - purpose: Fyrir flest fyrirtæki sem vilja **fullnaðan kerfi** sniðinn að efninu þeirra.
   - meta: `// TÍMI` 8–18 vikur · `// AFURÐ` Fullt kerfi ✓ mint
   - features:
     - Astro frontendi sniðinn
     - Sérsniðnir admin reitir
     - Database hannaður fyrir efni
     - Notendakerfi (þegar á við)
     - API endpoints (þegar á við)
     - CI/CD pipeline
     - 4 klst þjálfun
   - ctaHref: `/samband/?service=cms-build`

3. **Ongoing Development** (Retainer)
   - id: `[ E/03 ]`
   - nameEn: `Retainer`
   - purpose: Fyrir vörufyrirtæki með **stöðug þróunarþörf**, viðbætur, gagnaflutningur, integration vinnu.
   - meta: `// TÍMI` Mánaðarleg áskrift · `// AFURÐ` Stöðug þróun ✓ mint
   - features:
     - Skuldbinding 20–40 klst/mán
     - Forgangslisti uppfærður vikulega
     - Beint Slack samskipti
     - Mánaðarleg framkvæmd
     - Quarterly arkitektúr-review
     - Vefumsjón innifalin
   - ctaHref: `/samband/?service=cms-retainer`

**Quote note:** Þú átt allt frá <span class="accent">fyrsta degi</span>. Engar áskriftir á CMS, engin lock-in. <span class="accent">Ekkert tilboð án 30 mín samtals</span>.

### 🇬🇧 English

**Section spec strip:**
- num: `06`
- label: `Engagement types`
- center: `Three ways to work together`
- right: `Choose based on need`

**Heading:** Three ways to <span class="accent">work together.</span>

**Intro:** Custom systems aren't one thing. It depends on whether you need a small CMS for an existing site, a complete custom build, or long-term development partnership. Here are three engagement types.

**Engagement cards (3):**

1. **Architecture Review** (Audit)
   - id: `[ E/01 ]`
   - nameEn: `Audit`
   - purpose: For those who want to **know where you stand** with an existing system before making decisions.
   - meta: `// TIME` 2–3 weeks · `// DELIVERABLE` Report ✓ mint
   - features:
     - Technical audit of existing system
     - Performance analysis
     - Security audit
     - Migration plan (if needed)
     - Prioritized list
     - 30 min presentation
   - ctaHref: `/en/contact/?service=cms-audit`

2. **Custom CMS Build** (Standard) ★ FEATURED
   - id: `[ E/02 ]`
   - nameEn: `Build`
   - badge: `// MOST POPULAR`
   - purpose: For most companies wanting a **complete system** tailored to their content.
   - meta: `// TIME` 8–18 weeks · `// DELIVERABLE` Full system ✓ mint
   - features:
     - Tailored Astro frontend
     - Custom admin fields
     - Database designed for content
     - User system (when relevant)
     - API endpoints (when relevant)
     - CI/CD pipeline
     - 4 hour training
   - ctaHref: `/en/contact/?service=cms-build`

3. **Ongoing Development** (Retainer)
   - id: `[ E/03 ]`
   - nameEn: `Retainer`
   - purpose: For product companies with **continuous development needs** — additions, data migrations, integration work.
   - meta: `// TIME` Monthly subscription · `// DELIVERABLE` Ongoing development ✓ mint
   - features:
     - Commitment 20–40 hrs/month
     - Priority list updated weekly
     - Direct Slack communication
     - Monthly delivery
     - Quarterly architecture review
     - Care included
   - ctaHref: `/en/contact/?service=cms-retainer`

**Quote note:** You own everything from <span class="accent">day one</span>. No CMS subscriptions, no lock-in. <span class="accent">No quote without a 30 min conversation</span>.

---

## §07 FAQ

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `07`
- label: `FAQ`
- center: `Algengar spurningar`
- right: `08 questions`

**Heading:** Algengar <span class="accent">spurningar.</span>

**Items (8):**

1. **Q:** Af hverju ekki nota WordPress eða Webflow?
   **A:** Þeir hafa stað, en oft eru þeir <strong>málamiðlun</strong>. WordPress er hægur og þarfnast endalauss viðhalds. Webflow er læstur að palli og hefur takmarkanir. Sérsniðið kerfi gefur þér <strong>nákvæmlega það sem þú þarft</strong>, hraða, eign, og engin lock-in. Sjá <a href="/skrif/wordpress-vs-sersnidin/">samanburð</a>.

2. **Q:** Hvað kostar custom CMS?
   **A:** Architecture Review er minnst í umfangi (úttekt). Custom CMS Build er það sem flestir velja og kostnaður fer eftir umfangi (fjölda gagnagerða, complexity af notendakerfi, integrations). Áskriftin Ongoing Development er fyrir langtímasamstarf. <strong>Ekkert tilboð án 30 mín samtals.</strong>

3. **Q:** Hver getur uppfært vefinn? Þarf ég þróunaraðila?
   **A:** Þú færð <strong>sérsniðnu admin</strong> sem allir í teyminu þínu geta notað. Engin þörf á þróunaraðila fyrir daglega innslátt. Þróunaraðila þarf bara fyrir <strong>nýjar gagnagerðir, breytingar á arkitektúr, eða nýjar features</strong>. Það er hvað Ongoing Development áskriftin er fyrir.

4. **Q:** Get ég flutt vefinn ef ég vil skipta?
   **A:** <strong>Já, alltaf.</strong> Allur kóði er á GitHub repo sem þú átt. Database er PostgreSQL (staðla-rétt og flytjanleg). Hosting er Cloudflare/Vercel (skiptanlegt). <strong>Engir lock-in punktar í okkar arkitektúr.</strong> Þú getur sagt skilið við HMD á hverri stundu.

5. **Q:** Hvað um performance?
   **A:** Allir vefir okkar hitta <strong>Lighthouse 95+ á öllum síðum</strong> og oft 100/100/100/100. Þetta er ekki tilviljun, þetta er innbyggt í arkitektúr okkar (static-first, edge hosting, image optimization, no client-side JS bloat). Sjá <a href="/verkefni/">verkefni okkar</a> fyrir staðfestingu.

6. **Q:** Get ég byggt e-verslun á þessu?
   **A:** Já. Við notum oft <strong>Stripe</strong> fyrir greiðslur, <strong>D1 eða Postgres</strong> fyrir vörur og pantanir, og sérsniðin admin fyrir lagerstjórnun. Sjá <a href="/verkefni/eldfjall-brugghus/">Eldfjall Brugghús</a> sem dæmi.

7. **Q:** Hvað um security?
   **A:** Static-first vefur er <strong>mjög öruggur</strong> því það er nánast ekkert á að ráðast. Fyrir hluta með database (login, e-verslun) notum við besta-praxís: prepared statements, CSRF tokens, secure cookies, rate limiting, audit logs. <strong>Allir form og endpoints eru hannaðir með security í huga.</strong>

8. **Q:** Hvað ef ég þarf integration við önnur kerfi (Salesforce, HubSpot, etc.)?
   **A:** Mjög algengt. Við byggjum <strong>API endpoints</strong> sem tengjast við önnur kerfi gegnum REST eða GraphQL. Cloudflare Workers eru fullkomnir fyrir þetta, þeir keyra á edge og kosta minna en Lambda. <strong>Integration með 3rd-party kerfum er reglulegur hluti af okkar vinnu.</strong>

### 🇬🇧 English

**Section spec strip:**
- num: `07`
- label: `FAQ`
- center: `Frequently asked questions`
- right: `08 questions`

**Heading:** Frequently asked <span class="accent">questions.</span>

**Items (8):**

1. **Q:** Why not use WordPress or Webflow?
   **A:** They have their place, but they're often a <strong>compromise</strong>. WordPress is slow and needs constant maintenance. Webflow is platform-locked with limitations. A custom system gives you <strong>exactly what you need</strong> — speed, ownership, no lock-in. See <a href="/en/journal/wordpress-vs-custom/">comparison</a>.

2. **Q:** What does custom CMS cost?
   **A:** Architecture Review is cheapest (audit). Custom CMS Build is what most clients choose, with cost depending on scope (number of data models, complexity of user system, integrations). Ongoing Development is for long-term partnerships. <strong>No quote without a 30 min conversation.</strong>

3. **Q:** Who can update the site? Do I need a developer?
   **A:** You get a <strong>custom admin</strong> anyone on your team can use. No developer needed for day-to-day content. Developers are only needed for <strong>new data models, architecture changes, or new features</strong>. That's what the Ongoing Development retainer is for.

4. **Q:** Can I migrate the site if I want to switch?
   **A:** <strong>Yes, always.</strong> All code is on a GitHub repo you own. Database is PostgreSQL (standards-compliant and portable). Hosting is Cloudflare/Vercel (swappable). <strong>No lock-in points in our architecture.</strong> You can leave HMD at any time.

5. **Q:** What about performance?
   **A:** All our sites hit <strong>Lighthouse 95+ on every page</strong> and often 100/100/100/100. This isn't accidental — it's built into our architecture (static-first, edge hosting, image optimization, no client-side JS bloat). See <a href="/en/work/">our work</a> for confirmation.

6. **Q:** Can I build e-commerce on this?
   **A:** Yes. We often use <strong>Stripe</strong> for payments, <strong>D1 or Postgres</strong> for products and orders, and custom admin for inventory management. See <a href="/en/work/eldfjall-brugghus/">Eldfjall Brugghús</a> as an example.

7. **Q:** What about security?
   **A:** Static-first sites are <strong>very secure</strong> because there's almost nothing to attack. For parts with database (login, e-commerce) we use best practices: prepared statements, CSRF tokens, secure cookies, rate limiting, audit logs. <strong>All forms and endpoints are designed with security in mind.</strong>

8. **Q:** What if I need integration with other systems (Salesforce, HubSpot, etc.)?
   **A:** Very common. We build <strong>API endpoints</strong> connecting to other systems via REST or GraphQL. Cloudflare Workers are perfect for this — they run on the edge and cost less than Lambda. <strong>3rd-party integration is a regular part of our work.</strong>

---

## §08 Other Services

### 🇮🇸 Icelandic
- **Section spec strip:** `// 08` `Other services` `Aðrar þjónustur` `05 disciplines`
- **Heading:** Aðrar <span class="accent">þjónustur.</span>

### 🇬🇧 English
- **Section spec strip:** `// 08` `Other services` `Other services` `05 disciplines`
- **Heading:** Other <span class="accent">services.</span>

---

## Final CTA

### 🇮🇸 Icelandic
- **Eyebrow:** Tilbúin í betra kerfi?
- **Headline:** Eigum við að <span class="accent">byggja</span> <span class="gold">eitthvað sniðið?</span>
- **Sub:** `// 30 mínútna samtal · ekkert tilboð án samtals`
- **Primary CTA label:** Bóka 30 mín samtal
- **Primary CTA href:** `/samband/`
- **Secondary CTA label:** hello@hmd.is
- **Secondary CTA href:** `mailto:hello@hmd.is`

### 🇬🇧 English
- **Eyebrow:** Ready for a better system?
- **Headline:** Should we <span class="accent">build</span> <span class="gold">something tailored?</span>
- **Sub:** `// 30 minute call · no quote without a conversation`
- **Primary CTA label:** Book a 30 min call
- **Primary CTA href:** `/en/contact/`
- **Secondary CTA label:** hello@hmd.is
- **Secondary CTA href:** `mailto:hello@hmd.is`

---

## Voice review checklist

- [ ] No forbidden IS phrases
- [ ] No forbidden EN phrases
- [ ] No em-dashes in IS sections
- [ ] All `<strong>` intentional
- [ ] All accents intentional
- [ ] Both languages complete
- [ ] Title length 50–70 chars
- [ ] Description length 150–160 chars
- [ ] Internal links resolve
- [ ] Read aloud test passed in both languages
