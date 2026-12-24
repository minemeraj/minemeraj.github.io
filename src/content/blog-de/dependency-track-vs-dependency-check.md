---
title: "Dependency-Track vs. Dependency-Check: kontinuierlich oder zur Build-Zeit?"
meta_title: "Dependency-Track vs. Dependency-Check"
description: "OWASP Dependency-Track und Dependency-Check: wann kontinuierliches SBOM-Monitoring und wann ein Build-Time-Scanner passt – und wie beides zusammenspielt."
date: 2026-12-19T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/de/tutorial-dependency-track-vs-check.svg"
categories: ["Software Supply Chain Security"]
author: "Shahriar Robbani"
tags: ["dependency-track", "dependency-check", "sbom", "security"]
keywords:
  - "Dependency-Track vs. Dependency-Check"
  - "OWASP Dependency-Track vs. Dependency-Check"
  - "Dependency-Track Alternative"
  - "kontinuierliche Software Composition Analysis"
draft: false
faqs:
  - question: "Was ist der Unterschied zwischen Dependency-Track und Dependency-Check?"
    answer: >-
      OWASP Dependency-Check ist ein Scanner, der Abhängigkeiten während eines
      Builds oder eines geplanten Laufs analysiert und bekannte verwundbare
      Komponenten meldet. OWASP Dependency-Track ist eine Serverplattform, die
      SBOMs einliest, Komponenteninventare für viele Projekte und Versionen
      speichert und sie kontinuierlich auf neue Advisories überwacht.
  - question: "Ist Dependency-Track ein Ersatz für Dependency-Check?"
    answer: >-
      Nicht ganz. Sie lösen unterschiedliche Probleme. Dependency-Track eignet
      sich für kontinuierliches Monitoring auf Portfolioebene aus SBOMs.
      Dependency-Check eignet sich für eine eigenständige Prüfung innerhalb
      eines Builds oder auf einer Maschine ohne Plattform. Manche Teams nutzen
      nur eines, manche kombinieren Scanner mit Dependency-Track.
  - question: "Scannt OWASP Dependency-Track den Quellcode?"
    answer: >-
      Dependency-Track analysiert die in hochgeladenen SBOMs deklarierten
      Komponenten; es ist kein Scanner für Schwachstellen im Quellcode und kein
      Reachability-Analysator. Es beantwortet, welche bekannten Schwachstellen
      und Richtlinienverstöße für die Komponenten gelten, die Sie gemeldet
      haben.
  - question: "Womit sollte ein kleines Team anfangen?"
    answer: >-
      Wenn Sie bereits SBOMs erzeugen und Releases kontinuierlich auf neue
      Advisories überwachen müssen, bringt Dependency-Track langfristig den
      größten Nutzen. Wenn Sie nur eine schnelle Prüfung zur Build-Zeit
      brauchen und keinen Server betreiben können, starten Sie mit einem
      Scanner und archivieren das erzeugte SBOM für späteres Monitoring.
  - question: "Kann Dependency-Track SBOMs von anderen Generatoren einlesen?"
    answer: >-
      Ja. Dependency-Track liest unterstützte SBOM-Formate wie CycloneDX und
      SPDX ein, unabhängig davon, welches Build-Plugin oder welcher Generator
      die Datei erzeugt hat. Die SBOM muss die Komponenten trotzdem korrekt
      beschreiben.
---

> **TL;DR:** Dependency-Check ist ein Scanner, der Abhängigkeiten während eines Builds oder eines geplanten Laufs analysiert. Dependency-Track liest SBOMs ein und überwacht Komponenteninventare kontinuierlich über Projekte und Versionen hinweg. Sie lösen unterschiedliche Probleme und arbeiten oft gut zusammen.

OWASP Dependency-Track und OWASP Dependency-Check klingen ähnlich, gehören zur selben Stiftung und werden oft zusammen genannt. Sie sind keine Konkurrenten im einfachen Sinn: Das eine ist in erster Linie eine Plattform für kontinuierliches SBOM-Monitoring, das andere ein Abhängigkeitsscanner.

Die kurze Antwort: Nutzen Sie Dependency-Check, wenn Sie einen Scan innerhalb eines Builds oder auf einer eigenständigen Maschine brauchen; nutzen Sie Dependency-Track, wenn Sie SBOMs hochladen und jede Projektversion kontinuierlich auf neue Advisories überwachen möchten. Viele reife Teams machen das Zweite und behalten schnelle Prüfungen in CI bei.

## Was jedes Werkzeug macht

### Was OWASP Dependency-Check macht

Dependency-Check ist ein Werkzeug für Software Composition Analysis. Es untersucht Projektabhängigkeiten und identifiziert Komponenten mit bekannten, veröffentlichten Schwachstellen. Es wird üblicherweise als Kommandozeilenwerkzeug, als Maven- oder Gradle-Schritt oder als CI-Job ausgeführt. Es kann Builds fehlschlagen lassen, wenn eine konfigurierte Schweregradschwelle überschritten wird, und Berichte für Entwickler erzeugen.

Die Stärken sind praktisch:

- Es läuft im Build, ohne eine separate Plattform vorauszusetzen.
- Es liefert schnelles Feedback zu den Abhängigkeiten, die ein Entwickler gerade geändert hat.
- Es eignet sich gut als Gate für Branches und Pull Requests.

Die Grenzen folgen aus demselben Design:

- Ein Scan hängt davon ab, wann er läuft. Ergebnisse für ein archiviertes Release werden später nicht automatisch überwacht.
- Funde sind Komponenten-Treffer, kein Nachweis der Ausnutzbarkeit.
- Datenquellen und Suppression-Dateien müssen konfiguriert und gepflegt werden.
- Scans für viele Branches und viele veröffentlichte Versionen erzeugen Ergebnisse, aber nicht unbedingt eine Portfolio-Sicht.

### Was OWASP Dependency-Track macht

Dependency-Track ist eine Plattform, die SBOMs einliest, üblicherweise CycloneDX oder SPDX, und sie Projekten und Versionen zuordnet. Sie speichert das Komponenteninventar und bewertet es kontinuierlich gegen Vulnerability Intelligence und konfigurierbare Richtlinien.

Die Stärken sind andere:

- Eine Stelle, um zu fragen: „Welche unserer Produkte enthalten diese Komponentenversion?“
- Neue Advisories können bei SBOMs auftauchen, die vor Monaten hochgeladen wurden.
- Mehrere Versionen eines Produkts bleiben parallel nachverfolgt.
- Funde können triagiert und dokumentiert werden.
- CI muss nur ein SBOM erzeugen und hochladen; die Analyse findet auf der Plattform statt.

Die Grenzen:

- Es hängt von Qualität und Abdeckung der SBOMs ab. Fehlende Komponenten bedeuten fehlende Funde.
- Es ist kein Quellcode-Scanner und keine Reachability-Engine.
- Jemand muss den Server betreiben und sichern.
- Projekte, Teams, Berechtigungen und Richtlinienkonfiguration können ohne Zuständigkeit auseinanderlaufen.

Wenn Sie SBOMs per Upload einspielen möchten, deckt [Wie man ein SBOM in OWASP Dependency-Track hochlädt](/de/blog/upload-sbom-owasp-dependency-track) sowohl UI als auch API ab.

## Direkter Vergleich

| Frage | OWASP Dependency-Check | OWASP Dependency-Track |
| --- | --- | --- |
| Hauptform | Scanner / CLI / Build-Plugin | Serverplattform mit API und UI |
| Eingabe | Projektabhängigkeiten oder Artefakte | SBOMs (CycloneDX, SPDX) |
| Wann es wirkt | Bei Ausführung | Kontinuierlich nach dem Upload |
| Typische Ausgabe | Fundbericht und Build-Ergebnis | Nachverfolgte Projekte, Funde, Richtlinien, Metriken |
| Am besten geeignet für | Schnelles Build-Feedback, eigenständige Scans | Portfolio-Monitoring, langfristiges Inventar veröffentlichter Versionen |
| Braucht einen Server? | Nein | Ja |
| Historische Abdeckung von Advisories | Ergebnisse spiegeln den Scan-Zeitpunkt wider | Bewertet gespeicherte Komponenten im Laufe der Zeit neu |

### Ersetzen sie einander?

Eher nicht. Ein Scanner kann einen Pull Request schnell fehlschlagen lassen; eine Monitoring-Plattform sagt Ihnen, welche veröffentlichten Produkte betroffen sind, wenn ein neues CVE auftaucht. Teams, die eines durch das andere ersetzen, bemerken meist die Lücke:

- Nur ein Build-Scanner: Incident Response beginnt damit, Scans über jeden unterstützten Branch erneut auszuführen.
- Nur eine Monitoring-Plattform: Uploads sind nur korrekt, wenn der Build immer vollständige SBOMs erzeugt, und Entwickler erhalten später Feedback, es sei denn, ein Scanner läuft auch früh.

Ein übliches Setup ist:

1. In jedem vertrauenswürdigen Build ein CycloneDX-SBOM erzeugen.
2. SBOMs aus Main- oder Release-Builds in Dependency-Track hochladen.
3. Optional eine schnelle Prüfung mit einem Scanner in Pull Requests ausführen.
4. Neue Dependency-Track-Funde prüfen, untersuchen und Entscheidungen dokumentieren.

### Wohin passen Ausschlusslisten für Abhängigkeiten?

Suppression-Dateien sind nützlich, wenn ein Fund als False Positive oder nicht anwendbar bestätigt wurde. Als dauerhafter Stummschalter sind sie gefährlich. Eine Suppression sollte einen Verantwortlichen, einen Grund und idealerweise ein Prüfdatum haben. Auf einer Monitoring-Plattform sind dokumentierte Triage mit Belegen vorzuziehen, damit der nächste Entwickler versteht, warum ein Fund geschlossen wurde.

## Eine praktische Empfehlung

Wenn Ihr Team eine interne Anwendung veröffentlicht und noch keine Plattform hat:

1. SBOM-Erzeugung in den Build einbauen.
2. Das SBOM mit jedem Release archivieren.
3. Einen Scan für sofortiges Feedback ausführen, wenn Sie ein Gate möchten.
4. Wenn die Zahl der Releases oder Projekte wächst, diese SBOMs in Dependency-Track importieren und kontinuierlich überwachen.

Der [Spring-Boot-CI-Workflow](/de/blog/spring-boot-github-actions-sbom) zeigt SBOM-Erzeugung und Upload in GitHub Actions. Das [SBOM-Themenportal](/de/topics/sbom) sammelt alle Anleitungen.

Für fokussierte Unterstützung bei der Umsetzung dieses Workflows lesen Sie [Beratung](/de/consulting).

## Weiterführende Quellen

- [Dokumentation zu OWASP Dependency-Track](https://dependencytrack.github.io/docs/next/)
- [Projekt OWASP Dependency-Track](https://owasp.org/www-project-dependency-track/)
- [Projekt OWASP Dependency-Check](https://owasp.org/www-project-dependency-check/)
- [Überblick über die CycloneDX-Spezifikation](https://cyclonedx.org/specification/overview/)
