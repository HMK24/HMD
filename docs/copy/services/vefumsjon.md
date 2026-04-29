---
# === META ===
slug: vefumsjon
slugEn: care
serviceId: S/06
ogImage: /og/vefumsjon.jpg

# === ICELANDIC ===
is:
  title: "Vefumsjón & viðhald · Tune-up, Standard, Premium · HMD Reykjavík"
  description: "Vefumsjón fyrir vefi sem þurfa að virka. Mánaðarleg uppfærsla, öryggismonitoring, performance optimization, og 24/7 incident response. Þrjú þjónustustig."
  keywords: "vefumsjón, viðhald vefsíðu, hosting Ísland, uptime monitoring, vefþjónusta áskrift, vefviðhald Reykjavík, security monitoring"
  serviceName: "Vefumsjón"
  ogTitle: "Vefumsjón · Þrjú þjónustustig · HMD"
  ogDescription: "Mánaðarleg vefumsjón með 99.9% uptime SLA, security patches, og incident response. Engar afsakanir."

# === ENGLISH ===
en:
  title: "Web Care & Maintenance · Tune-up, Standard, Premium · HMD Reykjavík"
  description: "Web maintenance for sites that need to keep working. Monthly updates, security monitoring, performance optimization, and 24/7 incident response. Three tiers."
  keywords: "web maintenance Iceland, website care, uptime monitoring, hosting Reykjavik, security patches, ongoing web support"
  serviceName: "Care"
  ogTitle: "Web Care · Three Tiers · HMD Reykjavík"
  ogDescription: "Monthly web care with 99.9% uptime SLA, security patches, and incident response. No excuses."
---

# /thjonusta/vefumsjon/ + /en/services/care/

> Service page S/06 — Vefumsjón (Care).
> **Voice review status:** ✅ pragmatic-pass · last reviewed: 2026-04-28

---

## Spec strip

### 🇮🇸 Icelandic
| Label | Value | Emphasis |
|---|---|---|
| `// SERVICE ID` | S/06 — Care | — |
| `// FLOKKUR` | Maintenance + Monitoring | — |
| `// SAMVINNA` | Mánaðarleg áskrift | — |
| `// SVARTÍMI` | 1–4 klst | — |
| `// COVERAGE` | 24/7 monitoring | ✓ mint |

### 🇬🇧 English
| Label | Value | Emphasis |
|---|---|---|
| `// SERVICE ID` | S/06 — Care | — |
| `// CATEGORY` | Maintenance + Monitoring | — |
| `// MODEL` | Monthly subscription | — |
| `// RESPONSE TIME` | 1–4 hrs | — |
| `// COVERAGE` | 24/7 monitoring | ✓ mint |

---

## Hero

### 🇮🇸 Icelandic
- **Bracket eyebrow:** Þjónusta 06 — Care
- **H1 (with EN subtitle inside):**
  ```
  Vef<wbr/>umsjón.
  <span class="en">Web care &amp; maintenance</span>
  ```
- **Brief:** Mánaðarleg umsjón fyrir vefi sem þurfa að virka. Uppfærslur, öryggismonitoring, performance fix-anir, og incident response þegar eitthvað brotnar.
- **CTA label:** Skoða þjónustustig
- **CTA href:** `#engagements`

### 🇬🇧 English
- **Bracket eyebrow:** Service 06 — Care
- **H1 (with IS subtitle inside):**
  ```
  Web<wbr/> care.
  <span class="en">Vefumsjón og viðhald</span>
  ```
- **Brief:** Monthly care for sites that need to keep working. Updates, security monitoring, performance fixes, and incident response when something breaks.
- **CTA label:** View tiers
- **CTA href:** `#engagements`

---

## Lede

### 🇮🇸 Icelandic
> Vefur sem virkar í dag <span class="accent">virkar ekki í júní</span> án umsjón. <span class="gold">Engar afsakanir.</span>

### 🇬🇧 English
> A site that works today <span class="accent">won't work in June</span> without care. <span class="gold">No excuses.</span>

---

## §01 Problem — Myths vs Reality

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `01`
- label: `The problem`
- center: `Goðsagnir um vefumsjón`
- right: `Hreinskilið`

**Heading:** Hvers vegna vefir <span class="accent">hrakast.</span>

**Intro:** Vefur er ekki "set-and-forget". Hann er kerfi sem þarfnast eftirlits og viðhalds eins og hver önnur tæknileg uppsetning. Fyrirtæki sem hugsa annars enda með brotnar síður á versta tíma. Fjórar algengar goðsagnir.

**Myth rows:**

1. **Myth:** "Vefurinn er útbúinn, ekkert meira að gera."
   **Reality short:** Hver vefur þarfnast viðhalds, hvort sem þú sérð það eða ekki.
   **Reality detail:** Dependencies uppfærast, security patches koma út, hosting platforms breyta API, browsers fá nýjar útgáfur. <strong>Vefur sem situr 12 mánuði án viðhalds er vefur með opin öryggishol</strong> og líklega eitthvað brotið sem þú hefur ekki tekið eftir.

2. **Myth:** "Cloudflare/Vercel sjá um allt."
   **Reality short:** Hosting er innviðir. Application-level viðhald er þitt.
   **Reality detail:** Cloudflare sér um hosting, SSL, CDN. <strong>Það sér ekki um</strong> dependencies í kóðanum, brotin form, broken links, content drift, performance regressions, eða nýjar SEO-kröfur Google. Þetta er á þér, eða einhverjum sem þú borgar fyrir.

3. **Myth:** "Við sjáum strax ef eitthvað brotnar."
   **Reality short:** Vandamál sjást oft fyrst þegar viðskiptavinur kvartar.
   **Reality detail:** Vefur getur verið niðri í klukkustundir áður en einhver tekur eftir. Form geta verið brotin í daga. Greiðslukerfi getur misst transactions án að það sjáist í normal flóðum. <strong>Monitoring er ekki "nice to have", það er hvernig þú veist hvað er að gerast.</strong>

4. **Myth:** "Áskrift er bara klassísk peningagreiðsla."
   **Reality short:** Vefumsjón áskrift er trygging gegn dýrum incidents.
   **Reality detail:** Eitt klukkustundir niðri á föstudagskvöldi á svartanótt-sölu kostar meira en árs áskrift. <strong>Áskrift kaupir þér forgangsrétt á tíma</strong>, ekki bara reglulega vinnu. Þegar eitthvað brotnar, viltu vita að einhver er tilbúinn að svara, ekki vona að einhver freelancer hafi tíma.

### 🇬🇧 English

**Section spec strip:**
- num: `01`
- label: `The problem`
- center: `Web maintenance myths debunked`
- right: `Direct, no hedging`

**Heading:** Why websites <span class="accent">decay.</span>

**Intro:** A website isn't "set-and-forget." It's a system that needs monitoring and maintenance like any other technical setup. Companies that think otherwise end up with broken sites at the worst time. Four common myths.

**Myth rows:**

1. **Myth:** "The site is launched — nothing more to do."
   **Reality short:** Every site needs maintenance, whether you see it or not.
   **Reality detail:** Dependencies update, security patches come out, hosting platforms change APIs, browsers get new versions. <strong>A site that sits 12 months without maintenance is a site with open security holes</strong> and probably something broken you haven't noticed.

2. **Myth:** "Cloudflare/Vercel handle everything."
   **Reality short:** Hosting is infrastructure. Application-level maintenance is yours.
   **Reality detail:** Cloudflare handles hosting, SSL, CDN. <strong>It doesn't handle</strong> code dependencies, broken forms, broken links, content drift, performance regressions, or new SEO requirements from Google. That's on you, or someone you pay for.

3. **Myth:** "We'll see it right away if something breaks."
   **Reality short:** Problems are usually discovered when a customer complains.
   **Reality detail:** A site can be down for hours before anyone notices. Forms can be broken for days. Payment systems can lose transactions without it showing up in normal traffic. <strong>Monitoring isn't "nice to have" — it's how you know what's happening.</strong>

4. **Myth:** "A retainer is just a recurring fee."
   **Reality short:** A care retainer is insurance against expensive incidents.
   **Reality detail:** One hour of downtime on a Black Friday sale costs more than a year's retainer. <strong>A retainer buys you priority access to time</strong>, not just regular work. When something breaks, you want to know someone is ready to respond — not hope a freelancer happens to have time.

---

## §02 Approach — Three Layers + Deep Content

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `02`
- label: `Approach`
- center: `Þrjú lög af umsjón`
- right: `Monitor · Maintain · Respond`

**Heading:** Þrjú lög af <span class="accent">umsjón.</span>

**Intro:** Vefumsjón hjá HMD byggir á þremur lögum sem vinna saman. Að missa eitt þeirra þýðir að hin tvö eru ekki nóg.

**Three layers:**
1. **Monitor** — Uptime checks, error tracking, performance monitoring, security scanning. Þú veist alltaf hvað er að gerast.
2. **Maintain** — Mánaðarlegar uppfærslur á dependencies, security patches, content tweaks, performance optimization. Vefurinn helst ferskur.
3. **Respond** — Þegar eitthvað brotnar, einhver er til staðar. SLA á svartíma, sama kvöld eða innan klukkustundar eftir tier.

**Tools metadata (sticky aside):**
| Label | Value |
|---|---|
| Uptime | Better Stack |
| Error tracking | Sentry |
| Performance | Cloudflare Analytics |
| Security | Snyk + Cloudflare WAF |
| Backups | GitHub + R2 |
| Status page | Better Stack public |
| Communication | Slack + Email |
| On-call | HMD (24/7 Premium) |

**Deep content body:**

### Monitoring er <span class="accent">infrastructure,</span> ekki valkostur.

Áður en við byrjum að viðhalda vefnum, setjum við upp <strong>monitoring grunn</strong>. Better Stack athugar uptime á 30 sek fresti, Sentry skráir hverja JavaScript villu með stack trace, Cloudflare Analytics sýnir performance metrics yfir tíma. Þú færð public status page sem þú getur sýnt viðskiptavinum.

Þetta þýðir að þegar eitthvað gerist, þá <strong>vitum við það fyrst</strong>, ekki þú. Margar vandamál eru leyst áður en nokkur tekur eftir, og þegar viðskiptavinur kvartar getum við sagt "við erum þegar að vinna í því" með timestamps og incident report.

### Mánaðarleg viðhald er <span class="accent">forvarnir,</span> ekki viðgerðir.

Hver mánuður inniheldur sömu rútínu: uppfæra <strong>npm dependencies</strong> (með testing), beita <strong>security patches</strong>, skoða <strong>broken links</strong> og laga þá, athuga <strong>Lighthouse scores</strong> og laga regressions, fara yfir <strong>Search Console</strong> og laga 404 errors eða indexing vandamál.

Þetta er ekki "fix bugs sem koma upp", heldur <strong>fyrirbyggja vandamál áður en þau gerast</strong>. Vefur sem fær mánaðarlega umsjón hefur sjaldan stór incidents, því smáu vandamálin eru lagfærð áður en þau verða stór.

### Incident response er <span class="accent">ekki hetjuvinna,</span> hún er kerfi.

Þegar eitthvað brotnar, þá fer <strong>kerfi</strong> í gang, ekki ad-hoc panic. Monitoring skráir incident, Slack notification fer á HMD, on-call manneskja staðfestir innan SLA-tíma (1 klst Premium, 4 klst Standard), incident er skráð í Linear með öllum smáatriðum. <strong>Þú færð uppfærslu á 15 mín fresti þangað til það er lagað.</strong>

Eftir incident er gerður <strong>post-mortem</strong>, hvað gerðist, hvers vegna, hvernig forðast við þessu næst. Þetta verður hluti af monitoring-rules þannig að sami vandamál endurtaki sig ekki.

### Backup og disaster recovery <span class="accent">áður en þú þarft þau.</span>

Allir vefir okkar hafa <strong>tvær backup leiðir</strong>: GitHub repo (kóði) sem snapshot er teknir daglega, og database backup á R2 sem er afrituð yfir til alþjóðlegra svæða. <strong>Vefur er hægt að endurreisa frá grunni á 30 mín</strong>, ekki "við vonum að það sé backup einhvers staðar".

DNS records eru skjalaðir, hosting credentials eru í 1Password sem þú deilir aðgang að, og við gerum <strong>árlegt disaster recovery test</strong> til að staðfesta að allt virki. Þú vilt ekki uppgötva að backup-ið virkaði ekki þegar þú þarft það.

### 🇬🇧 English

**Section spec strip:**
- num: `02`
- label: `Approach`
- center: `Three layers of care`
- right: `Monitor · Maintain · Respond`

**Heading:** Three layers of <span class="accent">care.</span>

**Intro:** Care at HMD is built on three layers that work together. Missing one means the other two aren't enough.

**Three layers:**
1. **Monitor** — Uptime checks, error tracking, performance monitoring, security scanning. You always know what's happening.
2. **Maintain** — Monthly dependency updates, security patches, content tweaks, performance optimization. The site stays fresh.
3. **Respond** — When something breaks, someone is there. SLA on response time — same evening or within an hour depending on tier.

**Tools metadata (sticky aside):**
| Label | Value |
|---|---|
| Uptime | Better Stack |
| Error tracking | Sentry |
| Performance | Cloudflare Analytics |
| Security | Snyk + Cloudflare WAF |
| Backups | GitHub + R2 |
| Status page | Better Stack public |
| Communication | Slack + Email |
| On-call | HMD (24/7 Premium) |

**Deep content body:**

### Monitoring is <span class="accent">infrastructure,</span> not optional.

Before we start maintaining the site, we set up the <strong>monitoring foundation</strong>. Better Stack checks uptime every 30 seconds, Sentry logs every JavaScript error with stack trace, Cloudflare Analytics shows performance metrics over time. You get a public status page you can show customers.

This means when something happens, <strong>we know first</strong>, not you. Many problems are solved before anyone notices, and when a customer does complain we can say "we're already working on it" with timestamps and incident report.

### Monthly maintenance is <span class="accent">prevention,</span> not repair.

Every month includes the same routine: update <strong>npm dependencies</strong> (with testing), apply <strong>security patches</strong>, check <strong>broken links</strong> and fix them, verify <strong>Lighthouse scores</strong> and fix regressions, review <strong>Search Console</strong> and resolve 404 errors or indexing issues.

This isn't "fix bugs as they come up" — it's <strong>preventing problems before they happen</strong>. A site that gets monthly care rarely has major incidents, because small problems get fixed before they grow.

### Incident response is <span class="accent">not heroics,</span> it's a system.

When something breaks, a <strong>system</strong> kicks in — not ad-hoc panic. Monitoring logs the incident, Slack notification reaches HMD, the on-call person confirms within SLA time (1 hour Premium, 4 hours Standard), incident is logged in Linear with all details. <strong>You get an update every 15 minutes until it's fixed.</strong>

After the incident, we run a <strong>post-mortem</strong>: what happened, why, how do we prevent it next time. This becomes part of the monitoring rules so the same problem doesn't repeat.

### Backup and disaster recovery <span class="accent">before you need them.</span>

All our sites have <strong>two backup paths</strong>: GitHub repo (code) snapshotted daily, and database backup on R2 replicated across regions. <strong>A site can be restored from scratch in 30 minutes</strong> — not "we hope there's a backup somewhere."

DNS records are documented, hosting credentials are in 1Password you have access to, and we run an <strong>annual disaster recovery test</strong> to confirm everything works. You don't want to discover the backup didn't work when you need it.

---

## §03 Included — Checklist + SLA Promise

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `03`
- label: `Included`
- center: `Hvað er innifalið`
- right: `Eftir þjónustustigi`

**Heading:** Hvað er <span class="accent">innifalið.</span>

**Intro:** Innihald þjónustunnar fer eftir hvaða [þjónustustigi](#engagements) þú velur. Þetta er það sem er sameiginlegt hjá öllum tiers, grunnurinn sem allt vefviðhald byggir á.

**Checklist blocks:**

#### `// Monitoring`
- Uptime monitoring (30s checks) — Allir tiers ✓ mint
- Error tracking (Sentry) — Allir tiers ✓ mint
- Performance monitoring — Allir tiers ✓ mint
- Security scanning — Allir tiers ✓ mint
- Public status page — Innifalið ✓ mint
- SSL expiry alerts — Sjálfvirkt

#### `// Mánaðarlegt viðhald`
- Dependency uppfærslur — Mánaðarlega ✓ mint
- Security patches — Þegar á þarf
- Broken links audit — Mánaðarlega
- Lighthouse audit — Mánaðarlega ✓ mint
- Search Console review — Mánaðarlega ✓ mint
- Content tweaks — Eftir tier

#### `// Backup & öryggi`
- Daglegur GitHub snapshot — Sjálfvirkt ✓ mint
- Database backup á R2 — Daglega
- Multi-region replication — Premium
- 1Password aðgangur — Innifalið ✓ mint
- Disaster recovery test — Árlega
- Cloudflare WAF rules — Innifalið ✓ mint

#### `// Incident response`
- Slack notification setup — Innifalið ✓ mint
- SLA á svartíma — Eftir tier ✓ mint
- 24/7 on-call — Premium ✓ mint
- Post-mortem skjölun — Hvert incident
- 15 mín updates á incident — Innifalið ✓ mint
- Mánaðarlegar skýrslur — Allt sem gerðist

**Promise block:**
- **Label:** `// SLA PROMISE`
- **Heading:** <span class="accent">99.9% uptime,</span> eða þú færð endurgreitt.
- **Body:** Allar áskriftir innihalda <strong>99.9% uptime SLA</strong>, sem þýðir minna en 8.7 klst niðurtíma á ári. Ef við náum því ekki, færðu <strong>hlutfallslega endurgreiðslu</strong>. Þetta er ekki markmið, þetta er skuldbinding sem við stöndum við.

**Score tiles (4):**
| Number | Label |
|---|---|
| 99.9% | Uptime SLA |
| 1h | Premium svartími |
| 24/7 | Monitoring |
| 100% | Backup verified |

### 🇬🇧 English

**Section spec strip:**
- num: `03`
- label: `Included`
- center: `What's included`
- right: `By tier`

**Heading:** What's <span class="accent">included.</span>

**Intro:** What you get depends on which [tier](#engagements) you choose. Here's what's shared across all tiers — the foundation every care engagement builds on.

**Checklist blocks:**

#### `// Monitoring`
- Uptime monitoring (30s checks) — All tiers ✓ mint
- Error tracking (Sentry) — All tiers ✓ mint
- Performance monitoring — All tiers ✓ mint
- Security scanning — All tiers ✓ mint
- Public status page — Included ✓ mint
- SSL expiry alerts — Automatic

#### `// Monthly maintenance`
- Dependency updates — Monthly ✓ mint
- Security patches — As needed
- Broken links audit — Monthly
- Lighthouse audit — Monthly ✓ mint
- Search Console review — Monthly ✓ mint
- Content tweaks — By tier

#### `// Backup & security`
- Daily GitHub snapshot — Automatic ✓ mint
- Database backup on R2 — Daily
- Multi-region replication — Premium
- 1Password access — Included ✓ mint
- Disaster recovery test — Annual
- Cloudflare WAF rules — Included ✓ mint

#### `// Incident response`
- Slack notification setup — Included ✓ mint
- Response time SLA — By tier ✓ mint
- 24/7 on-call — Premium ✓ mint
- Post-mortem documentation — Every incident
- 15 min updates during incidents — Included ✓ mint
- Monthly reports — Everything that happened

**Promise block:**
- **Label:** `// SLA PROMISE`
- **Heading:** <span class="accent">99.9% uptime,</span> or you get money back.
- **Body:** Every retainer includes a <strong>99.9% uptime SLA</strong>, meaning under 8.7 hours of downtime per year. If we don't hit it, you get a <strong>proportional refund</strong>. This isn't a target — it's a commitment we stand behind.

**Score tiles (4):**
| Number | Label |
|---|---|
| 99.9% | Uptime SLA |
| 1h | Premium response |
| 24/7 | Monitoring |
| 100% | Backup verified |

---

## §04 Process

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `04`
- label: `Process`
- center: `Care-ferlið`
- right: `Onboarding → Monthly → Optimize → Respond`

**Heading:** Ferlið í <span class="accent">stuttu</span> máli.

**Steps (4):**

1. **Onboarding** — `// Vika 1` — Tæknileg úttekt á núverandi vef, monitoring uppsett, backup verified, runbook skrifaður. Þetta er einu sinni, ókeypis fyrir áskriftaraðila.

2. **Monthly run** — `// Mánaðarlega` — Dependency uppfærslur, security patches, Lighthouse audit, Search Console review, broken links fix. Mánaðarleg skýrsla með öllu sem var gert.

3. **Optimization** — `// Quarterly` — Stærri verkefni, performance refactor, SEO regression fix, accessibility audit, infrastructure review. Tími sem þú ákveður hvar á að setja.

4. **Incident** — `// 24/7 (Premium)` — Þegar eitthvað brotnar, kerfi fer í gang. SLA-tími á svartíma, 15 mín updates, post-mortem skjalað. Þú vakir ekki, við gerum það.

### 🇬🇧 English

**Section spec strip:**
- num: `04`
- label: `Process`
- center: `Care process`
- right: `Onboarding → Monthly → Optimize → Respond`

**Heading:** The process in <span class="accent">brief.</span>

**Steps (4):**

1. **Onboarding** — `// Week 1` — Technical audit of existing site, monitoring set up, backup verified, runbook written. One-time, free for retainer clients.

2. **Monthly run** — `// Monthly` — Dependency updates, security patches, Lighthouse audit, Search Console review, broken links fix. Monthly report with everything that was done.

3. **Optimization** — `// Quarterly` — Larger work — performance refactor, SEO regression fix, accessibility audit, infrastructure review. Time you decide where to put.

4. **Incident** — `// 24/7 (Premium)` — When something breaks, a system kicks in. Response SLA, 15 min updates, post-mortem documented. You don't stay awake — we do.

---

## §05 Related Work

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `05`
- label: `Related work`
- center: `Care verkefni`
- right: `02 of 06 displayed`

**Heading:** Verkefni á <span class="accent">þessari</span> þjónustu.

**Cases (2):**

1. **Norðurljós Capital**
   - id: `[ V/01 ]`
   - href: `/verkefni/nordurljos-capital/`
   - meta: `Premium · síðan 2024`
   - thumbVariant: `thumb-fintech`
   - desc: Fjárfestingafyrirtæki á Premium tier. 24/7 monitoring, 1 klst svartími, multi-region backups. Núll incidents á 14 mánuðum.

2. **Eldfjall Brugghús**
   - id: `[ V/02 ]`
   - href: `/verkefni/eldfjall-brugghus/`
   - meta: `Standard · síðan 2023`
   - thumbVariant: `thumb-brewery`
   - desc: Brugghús á Standard tier. Mánaðarlegt viðhald, 4 klst svartími. 99.97% uptime á 24 mánuðum.

### 🇬🇧 English

**Section spec strip:**
- num: `05`
- label: `Related work`
- center: `Care projects`
- right: `02 of 06 displayed`

**Heading:** Work on <span class="accent">this</span> service.

**Cases (2):**

1. **Norðurljós Capital**
   - id: `[ V/01 ]`
   - href: `/en/work/nordurljos-capital/`
   - meta: `Premium · since 2024`
   - thumbVariant: `thumb-fintech`
   - desc: Investment firm on Premium tier. 24/7 monitoring, 1 hour response, multi-region backups. Zero incidents in 14 months.

2. **Eldfjall Brugghús**
   - id: `[ V/02 ]`
   - href: `/en/work/eldfjall-brugghus/`
   - meta: `Standard · since 2023`
   - thumbVariant: `thumb-brewery`
   - desc: Brewery on Standard tier. Monthly maintenance, 4 hour response. 99.97% uptime over 24 months.

---

## §06 Engagement Types

### 🇮🇸 Icelandic

**Section spec strip:**
- num: `06`
- label: `Engagement types`
- center: `Þrjú þjónustustig`
- right: `Velja eftir þörfum`

**Heading:** Þrjú <span class="accent">þjónustustig.</span>

**Intro:** Vefumsjón er ekki einn hlutur. Það fer eftir hversu mikilvægt vefurinn er fyrir reksturinn, hversu hratt þú þarft að bregðast við incidents, og hvort þú þarft 24/7 vakningar. Hér eru þrjú tiers.

**Engagement cards (3):**

1. **Tune-Up** (One-time)
   - id: `[ E/01 ]`
   - nameEn: `One-time`
   - purpose: Fyrir vefi sem þurfa **eitt djúpt viðhald** án langtímasamnings.
   - meta: `// TÍMI` 1–2 vikur · `// AFURÐ` Lagfærður vefur ✓ mint
   - features:
     - Tæknileg úttekt
     - Allar dependencies uppfærðar
     - Security patches innleidd
     - Performance optimization
     - Broken links fix
     - SEO regression fix
     - Skýrsla með öllum breytingum
   - ctaHref: `/samband/?service=care-tuneup`

2. **Standard Care** (Monthly) ★ FEATURED
   - id: `[ E/02 ]`
   - nameEn: `Monthly`
   - badge: `// VINSÆLAST`
   - purpose: Fyrir flest fyrirtæki sem vilja **stöðuga umsjón** án að hafa tæknimann í teyminu.
   - meta: `// TÍMI` Mánaðarleg áskrift · `// AFURÐ` Stöðug síða ✓ mint
   - features:
     - Allt í Tune-Up sem grunnur
     - Mánaðarlegt viðhald
     - 24/7 monitoring + alerts
     - 4 klst svartími á incidents
     - Email + Slack samskipti
     - Mánaðarlegar skýrslur
     - 99.9% uptime SLA
     - Quarterly optimization
   - ctaHref: `/samband/?service=care-standard`

3. **Premium Care** (Priority)
   - id: `[ E/03 ]`
   - nameEn: `Priority`
   - purpose: Fyrir vefi sem **mega ekki vera niðri**, e-verslun, fjárfestingakerfi, mission-critical apps.
   - meta: `// TÍMI` Mánaðarleg áskrift · `// AFURÐ` Forgangsumsjón ✓ mint
   - features:
     - Allt í Standard sem grunnur
     - 1 klst svartími á incidents (24/7)
     - Slack + sími on-call
     - Multi-region backups
     - Quarterly disaster recovery test
     - Forgangur á optimization tíma
     - Beint aðgengi við Karl
     - 99.95% uptime SLA
   - ctaHref: `/samband/?service=care-premium`

**Quote note:** Allar áskriftir hafa <span class="accent">99.9%+ uptime SLA</span> með endurgreiðslu ef við náum henni ekki. Engar bindingar lengri en 3 mánuði, þú getur sagt upp hvenær sem er. <span class="accent">Ekkert tilboð án 30 mín samtals</span>.

### 🇬🇧 English

**Section spec strip:**
- num: `06`
- label: `Engagement types`
- center: `Three care tiers`
- right: `Choose based on need`

**Heading:** Three <span class="accent">care tiers.</span>

**Intro:** Web care isn't one thing. It depends on how important the site is to the business, how fast you need incident response, and whether you need 24/7 on-call. Here are three tiers.

**Engagement cards (3):**

1. **Tune-Up** (One-time)
   - id: `[ E/01 ]`
   - nameEn: `One-time`
   - purpose: For sites needing **one deep maintenance pass** without a long-term contract.
   - meta: `// TIME` 1–2 weeks · `// DELIVERABLE` Fixed site ✓ mint
   - features:
     - Technical audit
     - All dependencies updated
     - Security patches applied
     - Performance optimization
     - Broken links fix
     - SEO regression fix
     - Report with all changes
   - ctaHref: `/en/contact/?service=care-tuneup`

2. **Standard Care** (Monthly) ★ FEATURED
   - id: `[ E/02 ]`
   - nameEn: `Monthly`
   - badge: `// MOST POPULAR`
   - purpose: For most companies wanting **continuous care** without a tech person on the team.
   - meta: `// TIME` Monthly subscription · `// DELIVERABLE` Stable site ✓ mint
   - features:
     - Everything in Tune-Up as foundation
     - Monthly maintenance
     - 24/7 monitoring + alerts
     - 4 hour incident response
     - Email + Slack communication
     - Monthly reports
     - 99.9% uptime SLA
     - Quarterly optimization
   - ctaHref: `/en/contact/?service=care-standard`

3. **Premium Care** (Priority)
   - id: `[ E/03 ]`
   - nameEn: `Priority`
   - purpose: For sites that **can't go down** — e-commerce, investment systems, mission-critical apps.
   - meta: `// TIME` Monthly subscription · `// DELIVERABLE` Priority care ✓ mint
   - features:
     - Everything in Standard as foundation
     - 1 hour incident response (24/7)
     - Slack + phone on-call
     - Multi-region backups
     - Quarterly disaster recovery test
     - Priority on optimization time
     - Direct access to Karl
     - 99.95% uptime SLA
   - ctaHref: `/en/contact/?service=care-premium`

**Quote note:** All retainers include a <span class="accent">99.9%+ uptime SLA</span> with refund if we don't hit it. No commitments longer than 3 months — you can cancel any time. <span class="accent">No quote without a 30 min conversation</span>.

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

1. **Q:** Þarf vefurinn minn að vera frá HMD til að ég kaupi care?
   **A:** Nei. Við tökum að okkur vefumsjón á <strong>vefjum sem aðrir hafa byggt</strong>, svo lengi sem þeir eru á tækni sem við þekkjum (Astro, Next.js, Nuxt, sérsniðin Node/Python lausn). Onboarding inniheldur tæknilega úttekt þar sem við skjalfærum allt og setjum upp monitoring.

2. **Q:** Get ég sagt upp áskriftinni hvenær sem er?
   **A:** Já. <strong>Engar bindingar lengri en 3 mánuði</strong>. Eftir fyrstu 3 mánuði getur þú sagt upp með 30 daga fyrirvara. Við afhendum þér allt monitoring data, runbook, og 1Password aðgangi þannig að næsti aðili getur tekið við.

3. **Q:** Hvað er munurinn á Standard og Premium?
   **A:** <strong>Svartíminn</strong> (4 klst vs 1 klst), <strong>backup arkitektúr</strong> (single-region vs multi-region), <strong>SLA</strong> (99.9% vs 99.95%), og <strong>aðgengi</strong> (email/Slack vs Slack + sími). Premium er fyrir vefi sem <strong>tapa peningum</strong> á niðurtíma. Standard er fyrir flest annað.

4. **Q:** Hvað ef vefurinn brotnar á sunnudagsmorgni?
   **A:** Á <strong>Premium tier</strong> erum við on-call 24/7 með 1 klst svartíma, líka helgar og frí. Á <strong>Standard tier</strong> svörum við virka daga 8–22 með 4 klst svartíma, og helgar/frí á besta-effort grundvelli (oftast innan 8 klst). <strong>Tune-Up</strong> hefur engin SLA, þú þarft að panta nýtt tilboð.

5. **Q:** Hvað er innifalið í "mánaðarlegu viðhaldi"?
   **A:** <strong>Dependency uppfærslur</strong> (npm, pip, gem), <strong>security patches</strong>, <strong>broken links audit</strong>, <strong>Lighthouse score check</strong> með regression-fix, <strong>Search Console review</strong> með 404-fix og indexing-issues, <strong>SSL og DNS check</strong>, og <strong>backup verification</strong>. Allt skjalað í mánaðarlegri skýrslu.

6. **Q:** Hvað ef ég vil breyta einhverju á vefnum?
   **A:** <strong>Litlar breytingar</strong> (texti, mynd, ný blogg post) eru innifaldar í Standard og Premium (allt að 2 klst/mán). <strong>Stærri breytingar</strong> (ný síða, ný feature) eru sér tilboð, eða þú getur uppfært í <a href="/thjonusta/cms/">Ongoing Development áskrift</a>.

7. **Q:** Hvert eru gögnin mín? Get ég nálgast þau?
   **A:** Allir <strong>monitoring tools</strong> (Better Stack, Sentry, Cloudflare) eru í þínum eigin reikningum, sem við stjórnum með aðgangi sem þú deilir. <strong>Backups</strong> eru á GitHub repo sem þú átt og R2 bucket í þínum Cloudflare reikningi. <strong>Þú átt allt</strong>, við stjórnum því fyrir þig.

8. **Q:** Hvað ef HMD hættir? Eða þið eruð uppteknir?
   **A:** Allir runbooks, credentials, og monitoring eru í <strong>1Password vault sem þú átt</strong> aðgang að. Hver vefur er skjalaður þannig að <strong>annar þróunaraðili getur tekið við</strong> án þess að byrja frá grunni. Þetta er innbyggt í okkar onboarding, ekki "bara ef".

### 🇬🇧 English

**Section spec strip:**
- num: `07`
- label: `FAQ`
- center: `Frequently asked questions`
- right: `08 questions`

**Heading:** Frequently asked <span class="accent">questions.</span>

**Items (8):**

1. **Q:** Does my site need to be from HMD for me to buy care?
   **A:** No. We take on care for <strong>sites others have built</strong>, as long as they're on tech we know (Astro, Next.js, Nuxt, custom Node/Python). Onboarding includes a technical audit where we document everything and set up monitoring.

2. **Q:** Can I cancel the retainer any time?
   **A:** Yes. <strong>No commitments longer than 3 months</strong>. After the first 3 months, you can cancel with 30 days notice. We hand over all monitoring data, runbook, and 1Password access so the next provider can take over.

3. **Q:** What's the difference between Standard and Premium?
   **A:** <strong>Response time</strong> (4 hr vs 1 hr), <strong>backup architecture</strong> (single-region vs multi-region), <strong>SLA</strong> (99.9% vs 99.95%), and <strong>access</strong> (email/Slack vs Slack + phone). Premium is for sites that <strong>lose money</strong> on downtime. Standard is for most everything else.

4. **Q:** What if the site breaks on a Sunday morning?
   **A:** On <strong>Premium tier</strong> we're on-call 24/7 with 1 hour response — including weekends and holidays. On <strong>Standard tier</strong> we respond weekdays 8 AM–10 PM with 4 hour response, and weekends/holidays on a best-effort basis (usually under 8 hours). <strong>Tune-Up</strong> has no SLA — you'd need to request a new quote.

5. **Q:** What's included in "monthly maintenance"?
   **A:** <strong>Dependency updates</strong> (npm, pip, gem), <strong>security patches</strong>, <strong>broken links audit</strong>, <strong>Lighthouse score check</strong> with regression fixes, <strong>Search Console review</strong> with 404 fixes and indexing issues, <strong>SSL and DNS check</strong>, and <strong>backup verification</strong>. All documented in a monthly report.

6. **Q:** What if I want to change something on the site?
   **A:** <strong>Small changes</strong> (text, images, new blog posts) are included in Standard and Premium (up to 2 hrs/month). <strong>Larger changes</strong> (new page, new feature) are a separate quote, or you can upgrade to <a href="/en/services/cms/">Ongoing Development retainer</a>.

7. **Q:** Where's my data? Can I access it?
   **A:** All <strong>monitoring tools</strong> (Better Stack, Sentry, Cloudflare) are in your own accounts, which we manage with access you share. <strong>Backups</strong> are on a GitHub repo you own and an R2 bucket in your Cloudflare account. <strong>You own everything</strong> — we just manage it for you.

8. **Q:** What if HMD stops? Or you're busy?
   **A:** All runbooks, credentials, and monitoring are in a <strong>1Password vault you have access to</strong>. Every site is documented so <strong>another developer can take over</strong> without starting from scratch. This is built into our onboarding, not a "just in case".

---

## §08 Other Services

Auto-generated grid linking to all other services. No copy needed beyond the section heading.

### 🇮🇸 Icelandic
- **Section spec strip:** `// 08` `Other services` `Aðrar þjónustur` `05 disciplines`
- **Heading:** Aðrar <span class="accent">þjónustur.</span>

### 🇬🇧 English
- **Section spec strip:** `// 08` `Other services` `Other services` `05 disciplines`
- **Heading:** Other <span class="accent">services.</span>

---

## Final CTA

### 🇮🇸 Icelandic
- **Eyebrow:** Tilbúin í áhyggjulausan vef?
- **Headline:** Eigum við að <span class="accent">vakta</span> <span class="gold">vefinn þinn?</span>
- **Sub:** `// 30 mínútna samtal · ekkert tilboð án samtals`
- **Primary CTA label:** Bóka 30 mín samtal
- **Primary CTA href:** `/samband/`
- **Secondary CTA label:** hello@hmd.is
- **Secondary CTA href:** `mailto:hello@hmd.is`

### 🇬🇧 English
- **Eyebrow:** Ready for a worry-free site?
- **Headline:** Should we <span class="accent">watch</span> <span class="gold">your site?</span>
- **Sub:** `// 30 minute call · no quote without a conversation`
- **Primary CTA label:** Book a 30 min call
- **Primary CTA href:** `/en/contact/`
- **Secondary CTA label:** hello@hmd.is
- **Secondary CTA href:** `mailto:hello@hmd.is`

---

## Voice review checklist

Before marking this file as finalized, run:

- [ ] No forbidden IS phrases (`ódýr`, `skapandi lausnir`, `nútímalegt`)
- [ ] No forbidden EN phrases (`leverage`, `cutting-edge`, `passionate about`)
- [ ] No em-dashes in IS sections
- [ ] All `<strong>` are intentional
- [ ] All accents (`<span class="accent">`) are intentional
- [ ] Both languages are complete (no TODO/placeholder)
- [ ] Title length 50–70 chars (each language)
- [ ] Description length 150–160 chars (each language)
- [ ] Internal links resolve to real pages
- [ ] All numbers (% and counts) are accurate or marked as placeholder
- [ ] Read aloud test passed in both languages
