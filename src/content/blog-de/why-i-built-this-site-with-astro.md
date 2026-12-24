---
title: "Warum ich diese Website mit Astro gebaut habe"
meta_title: "Warum ich diese Website mit Astro gebaut habe"
description: "Eine inhaltsorientierte Website für Tutorials und Kurse sollte schnell, einfach zu veröffentlichen und unkompliziert zu pflegen sein. Deshalb habe ich mit Astro begonnen."
date: 2026-12-04T09:00:00Z
image: "/images/de/tutorial-astro.svg"
categories: ["Developer Tools"]
author: "Shahriar Robbani"
tags: ["astro", "markdown"]
draft: false
---

Diese Website muss drei Dinge gut können: Tutorials veröffentlichen, Kurse präsentieren und es Teams leicht machen, ein Gespräch über eine Zusammenarbeit zu beginnen.

Ich hätte zu einem schwergewichtigen Anwendungsframework oder einem gehosteten Website-Baukasten greifen können. Stattdessen habe ich mich für Astro entschieden.

## Inhalte sind einfach Markdown

Jedes Tutorial ist eine Markdown-Datei im Repository. Das hält das Schreiben schnell und die Inhalte portabel. Wenn ich ein Tutorial später woandershin verschieben möchte, kopiere ich eine Datei.

Astro Content Collections ergänzen typisierten Frontmatter. Ein fehlender Titel oder ein fehlerhaftes Datum führt zu einem Build-Fehler statt zu einer kaputten Seite.

## Standardmäßig schnell

Astro liefert zuerst HTML und CSS aus. Interaktive Teile wie der Suchdialog und der Theme-Umschalter sind isolierte Komponenten. Es gibt keine große clientseitige Laufzeitumgebung, die die gesamte Website umschließt.

Für eine Tutorial-Website ist das wichtig. Leser kommen oft über ein Suchergebnis mit langsamer Verbindung. Ein schnelles erstes Rendering hinterlässt einen besseren ersten Eindruck.

## Eine Codebasis für Seiten und Inhalte

Die Website nutzt den kostenlosen, MIT-lizenzierten Starter Astroplate für Blog, Tags, Suche und Dark Mode. Darauf habe ich zwei kleine datengetriebene Seiten ergänzt:

- `/courses` für Kursangebote und Links für Interessenbekundungen
- `/de/consulting` für Beratung, Workshops und technische Redaktionsarbeit

Beide sind einfache Astro-Seiten, die auf kleinen TypeScript-Datendateien basieren. Keine Datenbank, kein CMS, keine beweglichen Teile, die betreut werden müssen.

## Später einfach erweiterbar

Wenn die Website wächst, kann Astro das tragen. Ich kann MDX für interaktive Komponenten in Lektionen hinzufügen, Seiten aus einer Kurs-Sammlung generieren oder ein Headless-CMS anbinden, ohne die öffentlichen URLs zu ändern.

Vorerst reichen einfache Dateien. Das ist die richtige Menge Architektur für eine Website, die ihre Stimme noch findet.

Möchtest du etwas Ähnliches bauen? [Melde dich](/de/contact), wenn du Hilfe bei Astro-Inhaltsarchitektur oder technischem Publizieren brauchst.
