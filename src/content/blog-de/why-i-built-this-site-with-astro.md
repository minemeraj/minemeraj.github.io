---
title: "Warum ich diese Website mit Astro gebaut habe"
meta_title: "Warum ich diese Website mit Astro gebaut habe"
description: "Warum diese Website Astro nutzt: Markdown-Collections, schnelle statische Seiten, zweisprachige Routen, SVG-Cover und ein einfacher Publikations-Workflow."
date: 2026-12-04T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/de/tutorial-astro.svg"
categories: ["Developer Tools"]
author: "Shahriar Robbani"
tags: ["astro", "markdown", "i18n"]
keywords:
  - "warum eine Website mit Astro bauen"
  - "Astro technischer Blog"
  - "Astro Markdown Content Collections"
  - "Astro zweisprachige Website"
draft: false
faqs:
  - question: "Warum Astro statt WordPress für diese Website?"
    answer: "Diese Website besteht überwiegend aus technischen Artikeln und Seiten, die aus Markdown gebaut werden können. Astro erzeugt statisches HTML und CSS ohne Datenbank oder PHP-Laufzeit und erlaubt trotzdem kleine interaktive Komponenten, wo sie nützlich sind."
  - question: "Wie bleiben englische und deutsche Artikel synchron?"
    answer: "Jeder Artikel hat eine englische und eine deutsche Datei mit gleichem Dateinamen, gemeinsamen Taxonomie-Kennungen, Daten und gleichem Cover-Basename. Gemeinsame Seitenkomponenten und lokalisierte Metadaten liefern die umgebenden Routen; die Übersetzung selbst bleibt ein manueller redaktioneller Schritt."
  - question: "Braucht diese Website eine Datenbank oder ein CMS?"
    answer: "Nein. Die Inhalte liegen in Markdown-Dateien, und die Website baut zu statischen Dateien. Eine Datenbank oder ein Headless-CMS wäre erst dann sinnvoll, wenn nicht-technische Redakteure einen Browser-Bearbeitungsworkflow brauchen."
  - question: "Wie funktioniert die Suche auf einer statischen Astro-Website?"
    answer: "Beiträge werden zur Build-Zeit in JSON indexiert, und der Browser filtert diesen Index für die lokale Suche. Der optionale Cloudflare Worker ergänzt einen separaten Such-Endpunkt für Agenten und Markdown-Aushandlung."
  - question: "Kann diese Website später zu einem anderen Framework oder CMS wechseln?"
    answer: "Ja. Markdown-Inhalte und Frontmatter bleiben portabel, und die öffentlichen Artikelpfade sind unabhängig vom Build-Werkzeug. Eine Migration erfordert trotzdem Tests für Metadaten, URLs und Discovery-Ausgaben."
---

> **TL;DR:** Ich habe diese Website mit Astro gebaut, weil Artikel in Markdown bleiben, schnelles statisches HTML ausgeliefert wird und ich zweisprachige Routen, strukturierte Metadaten und SVG-Cover ergänzen kann – ohne CMS oder schweres clientseitiges Framework. Die Kompromisse sind ein Build-Schritt und manuelle Übersetzungsparität zwischen Englisch und Deutsch.

## Inhalte bleiben in Markdown

Jeder Artikel ist eine Markdown-Datei mit typisiertem Frontmatter. Das hält das Schreiben lokal und die Inhalte portabel: Wenn du einen Artikel umziehen willst, kopierst du eine Datei, statt Zeilen aus einer Datenbank zu exportieren.

Astro Content Collections validieren Frontmatter während des Builds. Ein fehlender Titel oder ein fehlerhaftes Datum wird zum Build-Fehler statt zu einer kaputten Seite. Jeder Artikel speichert außerdem seine eigenen FAQs, Kategorien, Tags, den Pfad zum Cover und seine Keywords, sodass Listen-Seiten und strukturierte Daten auf dieselbe Quelle zurückgreifen.

Zweisprachige Inhalte nutzen Collections, die paarweise angelegt sind: `src/content/blog` für Englisch und `src/content/blog-de` für Deutsch. Übereinstimmende Dateinamen halten die URLs der Artikel und den Wechsel zwischen den Sprachen vorhersehbar. Der Preis dafür ist ehrlich und sichtbar: Jede Änderung muss in beiden Sprachdateien nachgezogen werden, und die Übersetzung bleibt eine redaktionelle Aufgabe statt eines maschinellen Übersetzungsschritts während des Builds.

### Build- und Veröffentlichungsschleife

Die Schleife zum Veröffentlichen ist bewusst klein gehalten. Ein Build validiert Inhalte, rendert Seiten, erzeugt Discovery-Dateien und kopiert Assets nach `dist`. Skripte in `scripts/` erzeugen aus denselben Inhalten lokalisierte Tutorial-Cover, OG-Karten, `robots.txt`, `llms.txt`, Markdown für jede einzelne Seite und den Suchindex. Kein manueller Schritt bearbeitet generiertes HTML.

Da die Ausgabe statisch ist, besteht ein Deployment aus einem Datei-Upload oder einem Git-Push. GitHub Pages liefert die Website als einfachen Rückfallweg aus, während ein Cloudflare Worker Laufzeitantworten vor dieselben statischen Dateien legen kann. Ich kann den Build lokal testen, die generierten Dateien prüfen und Fehler nachvollziehen, ohne dass ich einen Produktionsserver oder eine Datenbank brauche.

## Schnelle Seiten und kleine interaktive Inseln

Astro rendert Seiten während des Builds zu HTML und CSS. Die meisten Seiten benötigen keinen Anwendungscode auf der Client-Seite. Interaktive Teile wie der Suchdialog, der Umschalter für das Theme und die Ankündigung sind isolierte Inseln und keine vollständige Laufzeit auf der Client-Seite.

Das zählt, wenn ein Leser über ein Suchergebnis oder einen Artikellink mit langsamer Verbindung eintrifft. Der Browser erhält zuerst lesbares HTML, die Styling-Dateien liegen lokal vor, und JavaScript beschränkt sich auf die Steuerelemente, die es benötigen.

Der optionale Cloudflare Worker ergänzt Funktionen zur Laufzeit, die ein rein statischer Host nicht bieten kann: Markdown-Aushandlung, `Link`-Header, korrigierte Content-Types für Discovery-Dateien und einen Such-Endpunkt für Agenten. Die Website wird weiterhin zu statischen Dateien gebaut, daher bleibt die Laufzeit eine optionale Edge-Schicht und keine Voraussetzung dafür, einen Artikel lesen zu können.

## Zweisprachige Routen und wiederverwendbare Seitenkomponenten

Die Website liefert die englische Fassung unter `/` und die deutsche Fassung unter `/de` aus. Gemeinsame Seitenkomponenten nehmen eine Prop für die Locale entgegen und lesen lokalisierten Text aus einer einzigen Quelle, wodurch zwei Kopien des Markups für die Homepage oder die Beratungsseite vermieden werden.

Rund um die Inhaltsebene:

- Lokalisierte Metadaten, kanonische URLs und `hreflang`-Alternate-Links kommen aus dem Layout.
- Sichtbare Kategorie- und Tag-Bezeichnungen werden übersetzt, während die zugrunde liegenden Taxonomie-Kennungen stabil bleiben.
- Artikel-Cover und Social-Karten werden als SVG-Quellen mit lokalisierten deutschen Varianten erzeugt, wo Text erscheint.
- RSS, `llms.txt`, Markdown für jede Seite, die Sitemap und die Sucheinträge werden zur Build-Zeit für beide Sprachen erzeugt.

Generierte Dateien lassen sich einsehen und bearbeiten. Das Cover-System besteht aus einem Skript, das SVG-Dateien mit lokalisiertem Text schreibt, und die OG-Karte behält einen Export als PNG, weil viele Social-Crawler kein SVG rendern können.

## Was ich später ändern würde

Das aktuelle Setup passt zu einer technischen Website, die von einer einzelnen Person betrieben wird: Markdown, Git, ein Build und statische Ausgabe. Es ist nicht der richtige Workflow, wenn ein nicht-technisches Redaktionsteam Bearbeitung im Browser, geplante Veröffentlichungen oder eine große Mediathek benötigt. In diesem Fall würde ein Headless-CMS oder ein datenbankgestütztes CMS die manuelle Übersetzung und die Verwaltung von Dateien überflüssig machen, allerdings auf Kosten weiterer beweglicher Teile.

Zwei Kompromisse sollte ich schon jetzt benennen:

1. **Übersetzung bleibt manuell.** Übereinstimmende Dateien und deterministische Routen machen Parität testbar, aber sie übersetzen Prosa nicht automatisch und erkennen keine subtilen Abweichungen bei technischen Aussagen.
2. **Discovery zur Build-Zeit hat Grenzen.** Generierte Dateien sind leicht zu prüfen, aber Laufzeitfunktionen brauchen das Worker-Deployment. Halte den statischen Rückfallweg ehrlich, statt Fähigkeiten zu behaupten, die der Host nicht bietet.

Ich würde diese Entscheidung nur dann überdenken, wenn der redaktionelle Workflow und nicht das Framework zum Engpass wird. Eine zweite schreibende Person, mehrsprachige Prüfschritte oder geplante Veröffentlichungen könnten ein strukturiertes CMS rechtfertigen. Für eine technische Website, die eine einzelne Person betreibt, würde eine Datenbank vor diesen Bedarf den Wartungsaufwand erhöhen, ohne das Leseerlebnis zu verbessern.

Vorerst sind einfache Dateien und ein reproduzierbarer Build die richtige Menge Architektur für eine Website, die technische Artikel veröffentlicht und Beratungsarbeit präsentiert.

Wenn du an einer Astro-Inhaltsarchitektur oder einem technischen Publikations-Workflow arbeitest, sieh dir die [Beratung](/de/consulting) an, durchstöbere [Projekte](/de/projects) oder lies die [Kompetenzübersicht](/de/expertise).

## Referenzen

- [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/)
- [Astro Internationalisierung](https://docs.astro.build/en/guides/internationalization/)
- [Astro Bilder und Assets](https://docs.astro.build/en/guides/images/)
- [Astro statische Ausgabe](https://docs.astro.build/en/guides/on-demand-rendering/)
