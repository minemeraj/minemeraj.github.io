---
title: "CycloneDX vs. SPDX: Welches SBOM-Format sollten Sie nutzen?"
meta_title: "CycloneDX vs. SPDX: SBOM-Format im Vergleich"
description: "CycloneDX und SPDX im Vergleich: Ursprung, Datenmodelle, Sicherheits- und Lizenzfokus sowie die Auswahl für ein Java- oder Maven-Team."
date: 2026-12-17T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/de/tutorial-cyclonedx-vs-spdx.svg"
categories: ["Software Supply Chain Security"]
author: "Shahriar Robbani"
tags: ["sbom", "cyclonedx", "spdx"]
keywords:
  - "CycloneDX vs. SPDX"
  - "Vergleich von SBOM-Formaten"
  - "SPDX-SBOM-Beispiel"
  - "CycloneDX-SBOM-Format"
draft: false
faqs:
  - question: "Was ist der Hauptunterschied zwischen CycloneDX und SPDX?"
    answer: >-
      CycloneDX ist um Software-Sicherheit und Komponentenverzeichnisse herum
      entworfen, einschließlich Anwendungsfällen für Schwachstellen, VEX und
      Threat Modeling. SPDX begann als Format für Lizenzen und Compliance und
      hat sich zu einem vollständigen SBOM-Standard entwickelt, der Pakete,
      Dateien, Beziehungen und Lizenzen abdeckt. Beide sind offene Standards,
      und beide werden von gängigen SBOM-Werkzeugen unterstützt.
  - question: "Welches SBOM-Format ist besser für Java- und Maven-Projekte?"
    answer: >-
      CycloneDX ist eine pragmatische Standardwahl für Maven- und Spring Boot
      Teams, weil das CycloneDX Maven Plugin direkt an den Build angebunden ist
      und JSON oder XML ausgibt, das Werkzeuge wie OWASP Dependency-Track
      einlesen. Wählen Sie SPDX, wenn Ihr Kunde, eine Aufsichtsbehörde oder Ihr
      Open-Source-Compliance-Programm es ausdrücklich verlangt.
  - question: "Kann ich eine SBOM von CycloneDX nach SPDX konvertieren?"
    answer: >-
      Konvertierungswerkzeuge wie cyclonedx-cli können zwischen Formaten
      übersetzen, aber die Zuordnung ist nicht immer verlustfrei.
      Sicherheitsbezogene Felder, Erweiterungen und Lizenzdetails können
      entfallen oder anders dargestellt werden. Validieren Sie das konvertierte
      Dokument mit seinen Konsumenten, bevor Sie sich darauf verlassen.
  - question: "Macht CycloneDX oder SPDX meine Software sicherer?"
    answer: >-
      Nein. Ein Format entscheidet nur, wie Verzeichnisdaten aufgezeichnet
      werden. Sicherheit hängt davon ab, eine genaue SBOM zu erzeugen,
      Komponenten über die Zeit zu überwachen und Funden mit Nachweisen
      nachzugehen. Eine SBOM in jedem der beiden Formate ist kein Urteil über
      Schwachstellen.
  - question: "Kann CycloneDX Lizenzinformationen enthalten?"
    answer: >-
      Ja. CycloneDX kann Komponentenlizenzen aufzeichnen, während SPDX tiefere
      Wurzeln in Lizenz- und Compliance-Workflows hat. Wählen Sie das Format,
      das Ihre Konsumenten und Werkzeuge verlangen, statt nur nach
      Lizenzfeldern zu urteilen.
---

> **TL;DR:** CycloneDX und SPDX sind offene SBOM-Standards mit unterschiedlichem Ursprung: CycloneDX betont Sicherheit und Komponenteninventar, während SPDX aus Lizenz- und Compliance-Workflows entstanden ist. CycloneDX ist für Java- und Maven-Sicherheitspipelines meist die pragmatische Standardwahl; wählen Sie SPDX, wenn ein Konsument oder ein Compliance-Programm es verlangt.

CycloneDX und SPDX sind die beiden Formate, die die meisten Teams prüfen, wenn sie mit der Erstellung von SBOMs beginnen. Die kurze Antwort: Wählen Sie CycloneDX, wenn Sicherheits-Workflows und die Integration in Java-Builds Priorität haben, und wählen Sie SPDX, wenn Open-Source-Lizenzcompliance oder ein bestimmter Vertrag es verlangt. Viele Organisationen unterstützen am Ende beide.

Der Rest dieses Leitfadens erklärt die Abwägungen, damit Sie bewusst wählen und eine spätere Formatmigration vermeiden.

## Ein schneller Vergleich

| Dimension | CycloneDX | SPDX |
| --- | --- | --- |
| Ursprung | OWASP-Ökosystem, sicherheitsorientiert | Linux Foundation, lizenz- und complianceorientiert |
| Hauptzielgruppe | Sicherheit, Schwachstellenmanagement, Lieferkette | Open-Source-Compliance, Recht, Provenienz |
| Datenmodell | Stückliste mit Komponenten, Services, Abhängigkeiten, Kompositionen | Pakete, Dateien, Snippets, Beziehungen, Lizenzen |
| Ausgabeformate | JSON, XML, protobuf | JSON, YAML, Tag-Value, RDF |
| Sicherheitserweiterungen | VEX, Threat Modeling, Transparenz für ML und Hardware | Fokus auf Lizenzen und Provenienz; Sicherheit wird über Profilarbeit abgedeckt |
| Typische Konsumenten | OWASP Dependency-Track, Scanner, Sicherheits-Dashboards | Lizenzscanner, Beschaffungs-Workflows, Compliance-Systeme |
| Übliche Build-Integration | CycloneDX Maven Plugin, Gradle-Plugin und viele Generatoren | SPDX-Plugins, Generatoren und Lizenzwerkzeuge |

Beide Formate sind ausgereift und offen. Die falsche Frage lautet „Welches ist offiziell?“, denn keines ist die einzig gültige Wahl. Die bessere Frage ist, was Ihre Konsumenten tatsächlich einlesen und welche Entscheidungen die SBOM unterstützen muss.

### Wann CycloneDX die bessere Wahl ist

CycloneDX wurde von Anfang an für Sicherheitsanwendungsfälle entworfen. Das zeigt sich an mehreren Stellen:

- **Komponenten- und Abhängigkeitsstruktur:** Komponenten haben Paket-URLs und können Abhängigkeiten deklarieren, was die Analyse direkter und transitiver Pakete unkompliziert macht.
- **Unterstützung für Schwachstellen und VEX:** Der Standard enthält ergänzende Konzepte für Schwachstellenmeldungen und VEX-artige Statusangaben, sodass Sicherheitswerkzeuge mehr als ein flaches Verzeichnis austauschen können.
- **Build-Werkzeug-Ökosystem:** Maven-, Gradle-, npm-, Python-, Container- und Plattform-Generatoren erzeugen häufig CycloneDX. Für ein Spring Boot Team ist der [Workflow mit dem CycloneDX Maven Plugin](/de/blog/generate-cyclonedx-sbom-spring-boot-maven) meist eine kleine Änderung in `pom.xml`.
- **Monitoring-Plattformen:** OWASP Dependency-Track liest CycloneDX direkt ein und ist um kontinuierliches Komponenten-Monitoring herum aufgebaut. Der [Upload-Workflow](/de/blog/upload-sbom-owasp-dependency-track) besteht aus einem einzigen API-Aufruf.

Wenn Ihr erstes Ziel lautet „wissen, was ausgeliefert wird, es auf Sicherheitsmeldungen überwachen und Funde untersuchen“, bringt CycloneDX Sie meist mit weniger Reibung zu einem funktionierenden Workflow.

### Wann SPDX die bessere Wahl ist

SPDX begann als Möglichkeit, Softwarepakete, Dateien und Lizenzen einheitlich zu beschreiben. Wenn Ihr Programm von Lizenzpflichten, Beschaffungsfragen oder einem Kunden getrieben wird, der SPDX ausdrücklich nennt, nutzen Sie SPDX.

SPDX ist stark für:

- Aufzeichnung deklarierter und festgestellter Lizenzen pro Paket oder Datei.
- Beschreibung von Informationen auf Dateiebene, nicht nur von Abhängigkeiten auf Paketebene.
- Anbindung an Open-Source-Review- und Rechts-Compliance-Prozesse, die bereits SPDX-Lizenz-IDs verwenden.
- Belieferung von Kunden oder Partnern, die SPDX 2.x oder 3.x Dokumente als Vertragsbedingung verlangen.

SPDX hat sich auch über die Lizenzcompliance hinaus weiterentwickelt und kann Paket- und Abhängigkeitsinformationen darstellen. Wenn Sie ein einziges Format für Rechts- und Sicherheitsteams benötigen, prüfen Sie, ob die Sicherheitswerkzeuge, auf die Sie sich verlassen, die SPDX-Version akzeptieren, die Sie ausgeben wollen.

## Datenmodell-Unterschiede, die in der Praxis zählen

Ein CycloneDX-Dokument dreht sich um ein BOM-Objekt mit Komponenten, Services, Abhängigkeiten und Kompositionen. Ein vereinfachtes CycloneDX-JSON-Dokument sieht so aus:

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "version": 1,
  "metadata": {
    "timestamp": "2026-12-12T09:00:00Z",
    "component": {
      "type": "application",
      "name": "spring-boot-demo",
      "version": "1.0.0"
    }
  },
  "components": [
    {
      "type": "library",
      "name": "spring-boot",
      "version": "4.2.1",
      "purl": "pkg:maven/org.springframework.boot/spring-boot@4.2.1"
    }
  ]
}
```

SPDX beschreibt ein Dokument mit Paketen, Dateien, Beziehungen und Erstellungsinformationen. Ein vereinfachtes SPDX-JSON-Fragment sieht so aus:

```json
{
  "spdxVersion": "SPDX-2.3",
  "dataLicense": "CC0-1.0",
  "SPDXID": "SPDXRef-DOCUMENT",
  "name": "spring-boot-demo",
  "documentNamespace": "https://example.com/spdx/spring-boot-demo-1.0.0",
  "packages": [
    {
      "name": "spring-boot",
      "versionInfo": "4.2.1",
      "SPDXID": "SPDXRef-Package-spring-boot",
      "downloadLocation": "NOASSERTION",
      "licenseConcluded": "Apache-2.0"
    }
  ],
  "relationships": [
    {
      "spdxElementId": "SPDXRef-DOCUMENT",
      "relationshipType": "DESCRIBES",
      "relatedSpdxElement": "SPDXRef-Package-spring-boot"
    }
  ]
}
```

Beide Beispiele sind illustrierende Fragmente, keine vollständigen gültigen Dokumente. Beachten Sie die unterschiedlichen Denkmodelle: CycloneDX stellt das Komponentenverzeichnis und den Abhängigkeitsgraphen in den Vordergrund, während SPDX mit beschriebenen Elementen, Beziehungen und Lizenzschlüssen beginnt.

### Können Sie beide unterstützen?

Ja, und größere Organisationen tun das oft. Eine übliche Aufteilung ist:

1. CycloneDX aus dem Build erzeugen für Sicherheits-Monitoring und Scanner-Integration.
2. SPDX erzeugen, wenn ein Release-Prozess Lizenzschlüsse benötigt oder ein Kunde es verlangt.
3. Ein Format als führende Quelle für einen bestimmten Konsumenten beibehalten, statt ständig zu konvertieren.

Es gibt Konvertierungswerkzeuge. Das CycloneDX-Projekt pflegt `cyclonedx-cli`, das zwischen CycloneDX- und SPDX-Formaten konvertieren kann. Betrachten Sie Konvertierung als Komfortfunktion, nicht als Verlustfreiheitsgarantie: Validieren Sie die Struktur der Ausgabe und prüfen Sie, ob die Felder, auf die es Ihrem Konsumenten ankommt, erhalten geblieben sind. Lizenzschlüsse, Dokument-Namespaces und werkzeugspezifische Erweiterungen sind typische Stellen für Informationsverlust.

## Eine praktische Entscheidungscheckliste

Stellen Sie diese Fragen in dieser Reihenfolge:

1. **Ist ein Format vorgeschrieben?** Wenn ein Kunde, eine Aufsichtsbehörde oder eine interne Richtlinie CycloneDX oder SPDX nennt, beginnen Sie dort.
2. **Was liest die SBOM ein?** Testen Sie die tatsächliche Plattform. OWASP Dependency-Track und viele Sicherheitsscanner sind CycloneDX-first; Lizenzcompliance-Suiten sind oft SPDX-first.
3. **Welche Entscheidungen muss sie unterstützen?** Schwachstellen-Monitoring und VEX-Workflows sprechen für CycloneDX. Lizenzprüfung und Provenienz auf Dateiebene sprechen für SPDX.
4. **Wie viel Aufwand macht die Erzeugung?** Für Maven ist das CycloneDX-Plugin nur wenige Zeilen in `pom.xml`. Vergleichen Sie für andere Build-Systeme die verfügbaren Generatoren und prüfen Sie, ob sie transitive Abhängigkeiten einschließen.
5. **Können Sie es validieren?** Nutzen Sie die offiziellen Schemata oder Validatoren für das Zielformat. Eine SBOM, die die Validierung nicht besteht, schlägt bei Konsumenten zum ungünstigsten Zeitpunkt fehl.

## Was keines der beiden Formate löst

Das Format ist der einfache Teil. Weder CycloneDX noch SPDX beweisen, dass:

- jede ausgelieferte Datei oder Container-Schicht verzeichnet wurde;
- eine aufgeführte verwundbare Komponente tatsächlich erreichbar oder ausnutzbar ist;
- jemand nächsten Monat eine neue Sicherheitsmeldung bemerkt.

Diese Ergebnisse hängen von Build-Abdeckung, kontinuierlichem Monitoring und einem Untersuchungsprozess ab. Wenn Sie eine Grundlage brauchen, lesen Sie [Was ist eine SBOM und warum sollte sich Ihr Team dafür interessieren?](/de/blog/what-is-an-sbom) und [SBOM vs. Schwachstellenscan](/de/blog/sbom-vs-vulnerability-scan) und folgen Sie dann dem [SBOM-Themenhub](/de/topics/sbom) für den vollständigen Workflow.

Für fokussierte Unterstützung bei der Umsetzung dieses Workflows lesen Sie [Beratung](/de/consulting).

## Referenzen

- [Übersicht der CycloneDX-Spezifikation](https://cyclonedx.org/specification/overview/)
- [SPDX-Spezifikation](https://spdx.github.io/spdx-spec/)
- [CycloneDX Maven Plugin](https://github.com/CycloneDX/cyclonedx-maven-plugin)
- [CycloneDX CLI](https://github.com/CycloneDX/cyclonedx-cli)
