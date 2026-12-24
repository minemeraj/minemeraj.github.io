---
title: "Astro-Leitfaden zu SEO und AEO für einen technischen Blog"
meta_title: "Astro SEO und AEO: Leitfaden für technische Blogs"
description: "Mach einen technischen Astro-Blog mit kanonischen URLs, strukturierten Daten, Sitemaps, Markdown und llms.txt für Suchmaschinen und KI-Agenten auffindbar."
date: 2026-12-22T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/de/tutorial-astro-seo-aeo.svg"
categories: ["Developer Tools"]
author: "Shahriar Robbani"
tags: ["astro", "seo", "aeo", "llms-txt", "agent-discovery"]
keywords:
  - "Astro SEO Tutorial"
  - "technischer Blog mit Astro"
  - "llms.txt Tutorial"
  - "Answer Engine Optimization"
  - "Markdown-Aushandlung"
  - "Agent-Skills-Auffindbarkeit"
draft: false
faqs:
  - question: "Was ist der Unterschied zwischen SEO und AEO?"
    answer: >-
      SEO soll Suchmaschinen helfen, Seiten zu crawlen, zu verstehen und zu
      ranken. AEO, also Answer Engine Optimization, soll Suchmaschinen und
      KI-Antwortsystemen helfen, eine direkte, korrekte Antwort zu finden und
      die Seite zu zitieren. Die technische Arbeit überschneidet sich stark:
      crawlbarer Inhalt, klare Struktur, kanonische URLs und korrekte
      strukturierte Daten helfen beiden.
  - question: "Verbessert llms.txt die Rankings bei Google?"
    answer: >-
      Es gibt keine Belege dafür, dass llms.txt die Google-Rankings direkt
      beeinflusst. Es ist eine vorgeschlagene Konvention, um Sprachmodellen und
      Agenten einen kuratierten Index nützlicher Inhalte zu bieten.
      Veröffentliche die Datei, wenn du solche Nutzer unterstützen willst, aber
      behandle sie als Ergänzung zu einer soliden SEO-Strategie, nicht als
      Ersatz.
  - question: "Wie kann eine Astro-Website Markdown anhand des Accept-Headers ausliefern?"
    answer: >-
      Ein rein statischer Host kann eine Antwort nicht anhand von Accept
      variieren. Du kannst .md-Dateien neben den Seiten veröffentlichen und mit
      link rel="alternate" type="text/markdown" darauf verweisen. Für echte
      Content Negotiation setzt du einen kleinen Edge-Worker vor die statischen
      Assets, der Accept prüft und die .md-Datei mit Content-Type
      text/markdown und Vary: Accept ausliefert.
  - question: "Sollte ich KI-Crawlern erlauben, mit meinem technischen Blog zu trainieren?"
    answer: >-
      Das ist eine geschäftliche Entscheidung. Wenn du Suche und Live-KI-Abrufe
      erlaubst, kannst du Zitierungen und Empfehlungs-Traffic erhöhen und
      gleichzeitig das Modelltraining ausschließen. Formuliere die Präferenz
      klar in robots.txt und mit Content-Signal- oder Content-Usage-Direktiven,
      und bedenke, dass es sich um Signale handelt, nicht um technische
      Durchsetzung.
  - question: "Welche strukturierten Daten braucht ein technischer Blog?"
    answer: >-
      Eine praktische Grundausstattung sind die Typen WebSite, Person,
      Organization, BlogPosting, BreadcrumbList und WebPage oder
      CollectionPage. Ergänze FAQPage nur, wenn echte Fragen und Antworten auf
      der Seite sichtbar sind. Verzichte auf Review-, Rating- und Preis-Markup,
      solange du keine echten Daten dafür hast.
---

> **TL;DR:** Astro kann SEO und AEO gut unterstützen, wenn Seiten crawlbares HTML, einen kanonischen Ursprung, korrekte strukturierte Daten, eine Sitemap, RSS, `llms.txt` und Markdown-Alternativen ausliefern. Veröffentliche Agenten-Metadaten nur für Dienste, die es gibt, und nutze einen Edge-Worker, wenn echte Markdown-Aushandlung oder Suche nötig ist.

Ein Astro-Blog ist standardmäßig schnell, aber Geschwindigkeit allein macht ihn nicht auffindbar. Suchmaschinen brauchen saubere URLs und strukturierte Bedeutung. KI-Antwortmaschinen und Agenten brauchen Inhalte, die sich leicht abrufen, unterscheiden und zitieren lassen. Dieser Leitfaden behandelt die Muster, die ich auf dieser Website nutze: Dateien zur Build-Zeit, strukturierte Daten und eine optionale Edge-Schicht für Markdown-Aushandlung.

Jedes hier beschriebene Muster ist in diesem Repository umgesetzt. Ich vermeide es, eine Checklisten-Funktion als „erledigt“ aufzuführen, wenn kein echter Endpunkt oder keine Datei dahintersteht.

## 1. Ursprung und Basispfad konfigurierbar machen

Fest codierte Domains führen zu doppelten Inhalten, kaputten Canonical-Tags und veralteten Sitemap-URLs, wenn eine Website umzieht. Lies den Deployment-Ursprung aus der Build-Umgebung:

```js
// scripts/siteConfig.mjs
const configuredUrl = env.SITE_URL || config.site.base_url;
const siteUrl = configuredUrl.replace(/\/+$/, "");
const rawBase = env.SITE_BASE_PATH ?? config.site.base_path ?? "/";
```

Verwende diese Werte dann überall: in `astro.config.mjs` (`site`, `base`), in Canonical-Tags des Layouts, Open-Graph-URLs, Sitemap, RSS, `robots.txt`, `llms.txt` und im Markdown pro Seite. Ein Vorschau-Deployment kann mit seiner eigenen `SITE_URL` bauen, ohne dass Code geändert werden muss.

Derselbe Build kann mit `SITE_URL=https://minemeraj.github.io` ausgeliefert werden, solange eine eigene Domain aussteht, und später mit `SITE_URL=https://shahriarrobbani.com` neu gebaut werden, sobald das DNS live ist. Eine Regel: Kanonische URLs müssen immer zum Host passen, der die Seite tatsächlich ausliefert.

### 2. Saubere Metadaten in einem Layout ausgeben

Lege Titel, Beschreibung, kanonische URL, robots-Direktiven, Open Graph, Twitter Cards, RSS-Erkennung und JSON-LD in einem einzigen Basis-Layout ab. In Astro enthält ein typischer Head Folgendes:

```astro
<link rel="canonical" href={canonicalHref} />
<meta name="robots" content={robotsContent} />
<meta property="og:url" content={canonicalHref} />
<meta property="og:type" content={ogType} />
<link
  rel="alternate"
  type="application/rss+xml"
  title="Shahriar Robbani RSS feed"
  href={withBase("/rss.xml")}
/>
<link rel="describedby" type="text/plain" href={withBase("/llms.txt")} />
<link rel="alternate" type="text/markdown" href={markdownHref} />
```

Zwei Details werden leicht übersehen:

- **Noindex-Seiten müssen konsistent sein.** Tags, dünne Archivseiten mit Entwürfen und die 404-Seite sollten nicht in der Sitemap oder in `llms.txt` auftauchen. Wenn eine Seite `noindex` hat, bewirb kein Markdown-Alternat, das nur für indexierten Inhalt existiert.
- **Strukturierte Daten sollten ein Graph sein.** Ein Skript mit `@graph`, stabilen `@id`-Werten und Referenzen wie `author: { "@id": ".../#person" }` liefert Parsern ein zusammenhängendes Bild statt isolierter Fragmente.

### 3. Nützliche Schema-Typen statt exotischer verwenden

Für diese Website enthält der Graph:

- `WebSite` mit Verweisen auf Herausgeber und Autor.
- `Person` für den Autor, mit `knowsAbout`, `image` und echten `sameAs`-Links.
- `Organization` für die Publikation.
- `BlogPosting` für Artikel, mit `datePublished`, `dateModified`, `headline`, `image`, `author`, `publisher` und `mainEntityOfPage`.
- `BreadcrumbList` auf Unterseiten.
- `CollectionPage` und `ItemList` auf Übersichtsseiten für Tutorials, Themen und Kurse.
- `Course`- und `Service`-Einträge für echte Angebote.
- `FAQPage`, wo die Fragen und Antworten auf der Seite sichtbar sind.

Füge kein `AggregateRating`, kein `Review`, kein gefälschtes `PriceRange` und keine erfundenen Qualifikationen hinzu. Validatoren erkennen Abweichungen schnell, und ehrliche Daten verursachen weniger Pflegeaufwand.

## 4. Dateien für die Auffindbarkeit aus denselben Daten erzeugen

Die Integration `@astrojs/sitemap` erzeugt `sitemap-index.xml` und `sitemap-0.xml`. Filtere dünne Seiten heraus:

```js
function sitemapFilter(page) {
  const pathname = new URL(page).pathname;
  return !(
    pathname === "/tags" ||
    pathname.startsWith("/tags/") ||
    pathname === "/404" ||
    pathname.startsWith("/404/")
  );
}
```

Erzeuge anschließend den Rest nach `astro build`:

- **`rss.xml`** als statischen Astro-Endpunkt mit absoluten URLs und echten Veröffentlichungsdaten.
- **`robots.txt`** im Stammverzeichnis der Ausgabe, erzeugt aus `SITE_URL` und nicht aus `public/` kopiert. Verweise auf den absoluten Sitemap-Index. Nimm explizite Signale für Suche, KI-Antworten und Trainingspräferenzen auf. Für diese Website gilt: Suche und KI-Eingabe erlaubt, Modelltraining nicht erlaubt.
- **`llms.txt`** mit einer kuratierten, gruppierten Liste wichtiger Seiten und ihrer Markdown-URLs. Schließe Tags und andere Seiten mit wenig Aussagekraft aus.
- **`llms-full.txt`** mit dem Volltext dieser Seiten für Nutzer, die ein einziges Dokument wünschen.
- **`.md`-Dateien pro Seite** unter demselben Pfad wie die HTML-Seite, etwa `/blog/what-is-an-sbom.md` und `/index.md`. Schließe Noindex-Seiten aus.
- **Eine IndexNow-Schlüsseldatei** unter `/<key>.txt`, wenn du neue URLs an Suchmaschinen übermitteln willst, die IndexNow unterstützen.
- **Ein JSON-Suchindex** für einen Edge-Such-Endpunkt, erzeugt aus denselben Markdown-Dateien.

Ein Fallstrick: Wenn ein Post-Build-Skript Dateien erzeugt, muss es dieselben Umgebungsvariablen `SITE_URL` und `SITE_BASE_PATH` lesen wie der Astro-Build. Sonst nennt das HTML eine Domain und `llms.txt` eine andere.

### 5. Echte Metadaten für Agent Skills veröffentlichen

Die Agent-Skills-Discovery-Konvention veröffentlicht einen Index unter `/.well-known/agent-skills/index.json`. Jeder Eintrag benötigt `name`, `type`, `description`, `url` und einen `sha256:`-Digest des tatsächlichen Artefakts. Der Index sieht so aus:

```json
{
  "$schema": "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
  "skills": [
    {
      "name": "software-supply-chain-security",
      "type": "skill-md",
      "description": "Plan and review SBOM generation and Dependency-Track workflows.",
      "url": "https://shahriarrobbani.com/.well-known/agent-skills/software-supply-chain-security/SKILL.md",
      "digest": "sha256:..."
    }
  ]
}
```

Erzeuge den Digest aus den exakten Bytes jeder `SKILL.md`. Liefere die Datei mit einem Markdown-Content-Type aus. Das ist nützlich für Agenten, die eine wiederverwendbare Prozedur suchen, etwa eine Prüfung der Produktionsreife von Spring Boot oder diese SEO-Checkliste. Sie ist kein Ersatz für die Artikel selbst.

### 6. Ehrliche Kataloge und Header ergänzen

Wenn du Agent Skills veröffentlichst, kann ein AI Catalog unter `/.well-known/ai-catalog.json` sie mithilfe von `specVersion` und dem Array `entries` aus der AI-Catalog-Spezifikation auflisten. Ein API-Katalog unter `/.well-known/api-catalog` kann einen echten Such-Endpunkt beschreiben. Eine Edge-Laufzeit kann außerdem `Link`-Header senden, die auf diese Kataloge verweisen.

Füge keine MCP-Server-Cards, A2A-Cards, OAuth-Discovery oder Dateien für Zahlungsprotokolle hinzu, wenn diese Dienste nicht existieren. Ein Scanner, der nach einer Datei sucht, gibt dir vielleicht einen Punkt für zurückgegebenes JSON, aber nachgelagerte Agenten werden feststellen, dass der Inhalt bedeutungslos oder fehlerhaft ist.

## 7. Markdown nur dort aushandeln, wo es möglich ist

Statische Hosts wie GitHub Pages liefern Dateien unverändert aus. Sie können `Accept: text/markdown` nicht auswerten und keine andere Darstellung wählen. Wenn du `.md`-Dateien veröffentlichst, hilfst du trotzdem Agenten, die wissen, dass sie diese abrufen können.

Bei Cloudflare Workers mit statischen Assets kann ein kleiner Worker vor den Assets Folgendes tun:

1. `GET` oder `HEAD` auf einem Seitenpfad prüfen.
2. Wenn `Accept` den Wert `text/markdown` enthält, die passende `.md`-Datei über die Assets-Bindung anfordern.
3. Sie mit `Content-Type: text/markdown; charset=utf-8` und `Vary: Accept` zurückgeben.
4. Auf die HTML-Seite zurückfallen und trotzdem `Vary: Accept` hinzufügen.

Achte darauf, kein Markdown auszuliefern, wenn der Client ausdrücklich HTML bevorzugt. Verhandle nur, wenn Markdown angefordert wird und HTML nicht die Präferenz gewinnt. Prüfe im Test beides:

```bash
curl -sI -H "Accept: text/markdown" https://shahriarrobbani.com/blog/what-is-an-sbom
curl -sI -H "Accept: text/html" https://shahriarrobbani.com/blog/what-is-an-sbom
```

### 8. Einen echten Such-Endpunkt hinzufügen, wenn du einen behauptest

Wenn der Worker `/.well-known/search` bereitstellt, sollte er nützliches Markdown für eine Abfrage zurückgeben und die unterstützten Abfrageformate bekannt geben. Eine minimale Antwort:

```http
HTTP/1.1 200 OK
Content-Type: text/markdown; charset=utf-8
Accept-Query: text/plain, application/json
Vary: Accept, Accept-Query
```

Der Body beginnt mit `# Search results` und listet passende Seiten mit URLs und Beschreibungen auf. Unterstütze `HEAD` und GET ohne Abfrage mit Dokumentation. Suche über einen statischen JSON-Index, der zur Build-Zeit erzeugt wird. Behaupte keine API, die du nicht bereitstellst.

## 9. Fragen direkt im Inhalt beantworten

Markup ist weniger wichtig als die Frage, ob die Seite die Suchanfrage beantwortet. Für jedes Tutorial und jeden Vergleich gilt:

- Beginne mit einer Antwort in einem Absatz, die man ohne Scrollen lesen kann.
- Verwende aussagekräftige H2-Überschriften, die als Fragen formuliert sind, wie Menschen sie stellen.
- Stelle Befehle, Konfiguration und Einschränkungen direkt neben die Erklärung.
- Ergänze ein FAQ nur für echte Rückfragen, mit kurzen, direkten Antworten.
- Verlinke verwandte Tutorials, Themen-Hubs, Kurse oder Leistungen, damit der Themencluster leicht zu erkunden ist.

Zum Beispiel definiert [Was ist ein SBOM und warum sollte sich dein Team dafür interessieren?](/de/blog/what-is-an-sbom) den Begriff im ersten Satz, [CycloneDX vs. SPDX](/de/blog/cyclonedx-vs-spdx) beginnt mit einer direkten Empfehlung, und der [SBOM-Themen-Hub](/de/topics/sbom) bündelt den gesamten Cluster.

### 10. Nach dem Deployment prüfen

Nach jedem Deployment:

1. Prüfe `robots.txt`, `sitemap-index.xml`, `rss.xml`, `llms.txt` und eine `.md`-URL pro Seite mit `curl -I` und bestätige Status und Content-Type.
2. Validiere das JSON-LD auf der Startseite, in einem Tutorial, auf einem Themen-Hub sowie auf den Kurs- und Leistungsseiten.
3. Führe Lighthouse für Mobilgeräte und Desktop aus.
4. Reiche die Sitemap in der Google Search Console und in den Bing Webmaster Tools ein.
5. Teste Agenten-Scanner, aber lies, was sie tatsächlich angefordert haben. Ein fehlender Punkt kann an einer eigenen Domain liegen, die noch nicht live ist, und nicht an einer fehlenden Funktion.

### Was du nicht tun solltest

- Schreibe keine statische `robots.txt` von Hand, die auf eine alte Vorschau-URL zeigt.
- Setze keine Platzhalter-Verifizierungstokens oder erfundenes Review-Markup in die Produktion.
- Erstelle keine `llms.txt`, die nur mit dünnen Seiten gefüllt ist, bloß um ihre Größe zu erhöhen.
- Behaupte keine Markdown-Aushandlung auf einem Host, der nicht anhand von `Accept` variieren kann.
- Behandle weder eine einzelne Datei noch die Punktzahl eines Scanners als Ersatz für hilfreiche, nachprüfbare Inhalte.

## Weiterlesen

- [Warum ich diese Website mit Astro gebaut habe](/de/blog/why-i-built-this-site-with-astro)
- [Themen-Hub: Astro für technische Inhalte](/de/topics/astro)
- [Kurs: Astro für technische Inhalte](/de/courses)
- [Beratung und Unterstützung für technische Inhalte](/de/consulting)

Für fokussierte Unterstützung bei der Umsetzung dieses Workflows lesen Sie [Beratung](/de/consulting).

## Referenzen

- [Sitemap-Integration für Astro](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/)
- [Agent Skills Discovery Index](https://schemas.agentskills.io/discovery/0.2.0/schema.json)
- [Spezifikation für den AI Catalog](https://ai-catalog.io/spec)
- [llms.txt-Vorschlag](https://llmstxt.org/)
- [Google Search Central: strukturierte Daten](https://developers.google.com/search/docs/appearance/structured-data)
- [Cloudflare Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/)
