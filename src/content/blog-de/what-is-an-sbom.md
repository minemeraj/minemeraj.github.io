---
title: "Was ist eine SBOM und warum sollte sich Ihr Team dafür interessieren?"
meta_title: "Was ist eine SBOM?"
description: "Eine verständliche Einführung in Software-Stücklisten: Inhalte, Teamnutzung, Prüfung und was sie nicht beweisen."
date: 2026-12-10T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/de/tutorial-sbom-basics.svg"
categories: ["Software Supply Chain Security"]
author: "Shahriar Robbani"
tags: ["sbom", "security"]
keywords:
  - "was ist eine SBOM"
  - "Software Bill of Materials"
  - "SBOM Beispiel"
  - "SBOM CycloneDX SPDX"
draft: false
faqs:
  - question: "Was ist eine SBOM in einfachen Worten?"
    answer: "Eine SBOM, oder Software Bill of Materials, ist eine Zutatenliste für ein Software-Release. Sie erfasst Komponenten, Versionen, Paketkennungen, Beziehungen und manchmal Lizenz- oder Lieferantenangaben, damit Werkzeuge das Inventar prüfen können."
  - question: "Welche Formate werden für SBOMs genutzt?"
    answer: "CycloneDX und SPDX sind die zwei häufigsten offenen SBOM-Formate. CycloneDX ist in Sicherheits-Workflows verbreitet, während SPDX stark in Lizenz- und Compliance-Workflows verwurzelt ist. Manche Toolchains unterstützen beide."
  - question: "Enthält eine SBOM Quellcode?"
    answer: "Nein. Eine SBOM enthält Metadaten über Komponenten, nicht den Quellcode der Anwendung. Sie kann Paketkennungen, Versionen, Hashes, Lizenzen und Abhängigkeitsbeziehungen enthalten."
  - question: "Ersetzt eine SBOM einen Schwachstellen-Scan?"
    answer: "Nein. Eine SBOM ist ein Inventar; ein Schwachstellen-Scan oder eine Überwachungsplattform vergleicht dieses Inventar mit Sicherheitsdaten. Inventar und Erkennung beantworten unterschiedliche Fragen."
  - question: "Bedeuten null Befunde in einem SBOM-basierten Scan, dass die Software sicher ist?"
    answer: "Nein. Ein sauberer Scan bedeutet, dass zum Scanzeitpunkt keine bekannten Treffer in den analysierten Komponenten gefunden wurden. Er beweist nicht, dass jede ausgelieferte Datei inventarisiert, eine Schwachstelle unerreichbar oder das Produkt sicher ist."
---

> **TL;DR:** Eine Software-Stückliste (SBOM) ist ein maschinenlesbares Inventar der Komponenten in einem Software-Release, einschließlich Versionen, Kennungen und Beziehungen. Sie macht Abhängigkeitsfragen durchsuchbar, beweist aber nicht, dass Software sicher oder eine Schwachstelle ausnutzbar ist.

## Was ist eine SBOM?

Eine Software Bill of Materials (SBOM) ist ein maschinenlesbares Inventar der Komponenten, aus denen ein Software-Release besteht.

Du kannst sie dir wie eine Zutatenliste für einen Build vorstellen. Statt zu raten, welche Version einer Bibliothek vor sechs Monaten ausgeliefert wurde, kann ein Team sie nachschlagen, mit neuen Sicherheitsmeldungen vergleichen und entscheiden, was untersucht werden muss.

Eine SBOM erfasst üblicherweise direkte und transitive Abhängigkeiten, Versionen, Paketkennungen wie Package-URLs, Angaben zu Lieferanten, Beziehungen zwischen Komponenten sowie Lizenz- oder Hash-Informationen, sofern diese verfügbar sind. Der Inhalt hängt davon ab, welcher Generator verwendet wird und was der Build tatsächlich aufgelöst hat.

## Was eine SBOM üblicherweise enthält

Eine typische SBOM erfasst:

- Komponentennamen, Versionen und Paketkennungen
- Direkte und transitive Abhängigkeitsbeziehungen
- Lieferanten- oder Herausgeberangaben, sofern verfügbar
- Lizenz- und Hash-Informationen, wenn der Generator sie ermitteln kann
- Die Dokumentmetadaten, die SBOM-Format und Version benennen

Moderne offene Formate machen diese Daten zwischen verschiedenen Werkzeugen übertragbar. CycloneDX und SPDX sind die beiden häufigsten Wahlmöglichkeiten; sie haben eine unterschiedliche Geschichte und unterschiedliche Schwerpunkte. Daten aus einem Inventar sind nur dann nützlich, wenn die Komponenten korrekt sind und sich auf einen echten Build zurückführen lassen.

Ein minimales JSON-Dokument im Stil von CycloneDX sieht aus wie das folgende illustrierende Fragment:

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "version": 1,
  "components": [
    {
      "type": "library",
      "name": "example-library",
      "version": "1.2.3",
      "purl": "pkg:maven/org.example/example-library@1.2.3"
    }
  ]
}
```

Die Werte oben dienen nur zur Veranschaulichung; eine echte SBOM sollte aus deinem tatsächlichen Build stammen und jede Komponente innerhalb des Geltungsbereichs enthalten.

## Wie Teams SBOMs nutzen

SBOMs sind am nützlichsten, wenn sie Teil eines wiederholbaren Workflows sind und nicht nur ein einmaliges Dokument darstellen.

1. **Während des Builds erzeugen.** Ein Maven-Projekt kann bei `mvn clean verify` eine CycloneDX-SBOM schreiben; andere Ökosysteme haben entsprechende Generatoren.
2. **Mit dem Release speichern.** Archiviere die SBOM als Artefakt des Releases oder der CI, damit jede Version ihr eigenes Inventar hat.
3. **Überwachen und scannen.** Gib die SBOM in einen Scanner oder in eine Plattform ein, die Komponenten mit Sicherheitsdaten abgleicht.
4. **Befunde untersuchen.** Weise eine verantwortliche Person zu, prüfe, ob die Komponente im ausgelieferten Artefakt enthalten ist, und bewerte Exposition und Erreichbarkeit.
5. **Behebung überprüfen.** Baue das Projekt neu, scanne es erneut und vergleiche das Ergebnis; halte die Nachweise fest.

Ein praktischer erster Weg für den Einstieg ist, eine SBOM aus einem echten Projekt zu erzeugen und sie in einen Scanner oder ein Überwachungswerkzeug hochzuladen. [So erzeugst du eine CycloneDX-SBOM für eine Spring-Boot-App mit Maven](/de/blog/generate-cyclonedx-sbom-spring-boot-maven) behandelt die Maven-Einrichtung, und die [CRA Vulnerability Readiness Demo](/de/projects) zeigt ein vollständiges Vorher-Nachher-Beispiel zur Behebung.

### Fragen, bei denen eine SBOM hilft

Mit einer vertrauenswürdigen SBOM kann ein Team konkrete Fragen beantworten, ohne erst Build-Dateien durchsuchen zu müssen:

- Welche Version einer Bibliothek war in Release 2.4.0 enthalten?
- Passt diese neue CVE zu einer Komponente in unseren unterstützten Produkten?
- Welche Anwendungen nutzen dasselbe betroffene Paket?
- Hat ein Patch die Komponentenversion tatsächlich entfernt, die wir ersetzen wollten?
- Welche Lieferanten- oder Lizenzbedingungen gelten für eine transitive Abhängigkeit?

Die Antworten sind nur so gut wie das zugrunde liegende Inventar. Erzeuge die SBOM aus dem Build, der das Release tatsächlich hervorbringt, erfasse ihre Metadaten und archiviere sie zusammen mit diesem Release.

## Was eine SBOM nicht beweist

Eine SBOM ist ein Nachweis darüber, was erfasst wurde, kein Sicherheitsurteil.

- Sie beweist nicht, dass jede ausgelieferte Datei, jede Container-Schicht, jede native Binärdatei oder jede zur Laufzeit geladene Komponente inventarisiert wurde.
- Sie beweist nicht, dass eine aufgeführte Schwachstelle in deinem Produkt erreichbar oder ausnutzbar ist.
- Sie ersetzt keinen Scanner, keine Schwachstellenüberwachung und keine menschliche Risikobewertung.
- Sie erfüllt für sich genommen keine Regulierung und keine Meldepflicht. Rechtliche und Compliance-Entscheidungen erfordern verantwortliche menschliche Prüfung.

Halte Erkennung und Bewertung deshalb auch weiterhin getrennt. Ein Bericht eines Scanners oder eine SBOM kann eine Spur aufzeigen; eine Ingenieurin oder ein Ingenieur muss trotzdem die Nachweise prüfen und die Entscheidung dokumentieren.

## Loslegen ohne großes Programm

Fang klein an und halte den Ablauf reproduzierbar:

1. Wähle eine echte Anwendung und ein Release aus.
2. Erzeuge eine SBOM im bestehenden Build und prüfe, ob die Komponenten korrekt aufgelöst werden.
3. Archiviere die SBOM mit dem Release und scanne sie mit einer aktuellen Sicherheitsdatenquelle.
4. Wähle einen Befund aus und halte Untersuchung, Entscheidung und Ergebnis der Behebung schriftlich fest.
5. Wiederhole das Ganze beim nächsten Release, bevor du weitere Werkzeuge hinzufügst.

Das ist eine Engineering-Praxis und kein Compliance-Zertifikat. Eine nützliche nächste Prüfung besteht darin, die SBOM mit dem ausgelieferten Artefakt abzugleichen und zu bestätigen, dass die Komponentenliste dem entspricht, was tatsächlich gebaut wurde. Halte Generatorversion, SBOM-Formatversion und Build-Kennung zusammen mit der Datei fest, damit eine spätere Untersuchung erkennen kann, welches Inventar sie vor sich hat.

Zum Weiterlesen vergleiche [CycloneDX vs. SPDX](/de/blog/cyclonedx-vs-spdx) und [SBOM vs. Vulnerability Scan](/de/blog/sbom-vs-vulnerability-scan). Wenn du Hilfe bei der Gestaltung des Workflows brauchst, sieh dir die [Beratung](/de/consulting) an.

## Referenzen

- [CycloneDX-Spezifikation: Übersicht](https://cyclonedx.org/specification/overview/)
- [SPDX](https://spdx.dev/)
- [CycloneDX Maven Plugin](https://github.com/CycloneDX/cyclonedx-maven-plugin)
- [OWASP Dependency-Track Dokumentation](https://dependencytrack.github.io/docs/next/)
- [Google OSV-Scanner](https://github.com/google/osv-scanner)
