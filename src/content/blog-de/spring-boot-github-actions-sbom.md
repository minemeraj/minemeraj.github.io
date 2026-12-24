---
title: "Spring-Boot-CI mit GitHub Actions: SBOM veröffentlichen"
meta_title: "Spring Boot GitHub Actions CI mit SBOM"
description: "GitHub Actions baut und testet ein Spring-Boot-Maven-Projekt, archiviert ein CycloneDX-SBOM, lädt es von vertrauenswürdigen Branches in Dependency-Track hoch."
date: 2026-12-21T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/de/tutorial-github-actions-sbom.svg"
categories: ["Java & Spring Boot", "Software Supply Chain Security"]
author: "Shahriar Robbani"
tags: ["spring-boot", "github-actions", "sbom", "ci-cd", "cyclonedx"]
keywords:
  - "Spring Boot GitHub Actions"
  - "SBOM mit GitHub Actions erzeugen"
  - "CycloneDX GitHub Actions"
  - "GitHub Actions Maven Spring Boot"
  - "Dependency-Track GitHub Actions"
draft: false
faqs:
  - question: "Wo sollte der SBOM-Schritt in GitHub Actions laufen?"
    answer: >-
      Erzeuge das SBOM im selben Maven-Build, der die Tests ausführt,
      typischerweise mit mvn -B clean verify, wobei das CycloneDX-Plugin an die
      Phase package gebunden ist. Lade das SBOM dann als Workflow-Artefakt hoch
      und sende es nur von vertrauenswürdigen Branches aus an eine
      Monitoring-Plattform.
  - question: "Warum sollten SBOMs aus Pull Requests nicht in Dependency-Track hochgeladen werden?"
    answer: >-
      Pull Requests aus Forks erhalten keine Repository-Secrets, und ein Upload
      für jeden Pull Request würde viele Wegwerf-Projektversionen erzeugen.
      Beschränke Uploads auf vertrauenswürdige Branches wie main oder
      Release-Tags.
  - question: "Ist es sicher, den Dependency-Track-API-Schlüssel in die Workflow-YAML zu schreiben?"
    answer: >-
      Nein. Speichere URL und API-Schlüssel als GitHub-Actions-Secrets und
      übergib sie über Umgebungsvariablen. Gib den Schlüssel niemals per echo
      aus und committe ihn nicht ins Repository.
  - question: "Sollte der Workflow fehlschlagen, wenn Dependency-Track eine Schwachstelle findet?"
    answer: >-
      Standardmäßig nicht. Funde müssen untersucht werden, und eine
      Übereinstimmung mit einem Advisory ist kein Beweis für Ausnutzbarkeit.
      Wenn du ein Gate möchtest, lege fest, welche Policy oder welcher
      Schweregrad ein Release blockiert und wie mit False Positives oder nicht
      anwendbaren Funden umgegangen wird.
  - question: "Enthält das SBOM-Artefakt Testabhängigkeiten?"
    answer: >-
      Nur, wenn das Plugin dafür konfiguriert ist, sie einzubeziehen. Das
      Beispiel erzeugt ein SBOM aus dem Produktions-Build; setze
      includeTestScope bewusst, wenn du Testabhängigkeiten brauchst, und
      dokumentiere, was das SBOM abdeckt.
---

> **TL;DR:** Ein GitHub-Actions-Workflow kann ein Spring-Boot-Maven-Projekt bauen und testen, im selben Build ein CycloneDX-SBOM erzeugen, es als Artefakt archivieren und nur von vertrauenswürdigen Branches aus in Dependency-Track hochladen. Bewahre URLs und API-Schlüssel in Secrets auf und lege eine Triage-Policy fest, bevor Builds bei Funden fehlschlagen.

Eine nützliche CI-Pipeline für einen Spring-Boot-Service baut und testet die Anwendung, erzeugt ein CycloneDX-SBOM aus demselben Build, bewahrt das SBOM mit den Release-Nachweisen auf und sendet es an OWASP Dependency-Track, wenn der Commit auf einem vertrauenswürdigen Branch liegt. GitHub Actions kann all das in einem kleinen Workflow erledigen.

Diese Anleitung setzt voraus, dass das Projekt das CycloneDX-Maven-Plugin bereits konfiguriert hat. Falls nicht, beginne mit [So erzeugst du mit Maven ein CycloneDX-SBOM für eine Spring-Boot-App](/de/blog/generate-cyclonedx-sbom-spring-boot-maven).

## Der Workflow

Erstelle `.github/workflows/build.yml`:

```yaml
name: Build, test, and publish SBOM

on:
  push:
    branches: [main]
    tags: ["v*"]
  pull_request:

permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-latest
    env:
      DT_URL: ${{ secrets.DT_URL }}
      DT_API_KEY: ${{ secrets.DT_API_KEY }}

    steps:
      - name: Check out repository
        uses: actions/checkout@v4

      - name: Set up Java
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "21"
          cache: maven

      - name: Build and test with SBOM
        run: mvn -B clean verify

      - name: Upload SBOM artifact
        uses: actions/upload-artifact@v4
        with:
          name: sbom-${{ github.sha }}
          path: target/bom.json
          if-no-files-found: error
          retention-days: 90

      - name: Upload SBOM to Dependency-Track
        if: github.ref_type == 'branch' && github.ref_name == 'main' && env.DT_API_KEY != ''
        run: |
          curl --fail-with-body --show-error --silent \
            --retry 3 --retry-delay 3 --connect-timeout 10 --max-time 120 \
            -X POST "${DT_URL%/}/api/v1/bom" \
            -H "X-Api-Key: ${DT_API_KEY}" \
            -F "projectName=spring-boot-demo" \
            -F "projectVersion=${GITHUB_SHA}" \
            -F "autoCreate=true" \
            -F "bom=@target/bom.json"
```

Das ist der Kern. Die folgenden Details erklären, warum jeder Baustein vorhanden ist und wo du ihn anpassen kannst.

## Entscheidungen zum Workflow-Design

### Warum `mvn -B clean verify`?

`verify` durchläuft den vollständigen Maven-Lebenszyklus bis zu den Integrationsprüfungen und schließt die Phase `package` ein. Da das CycloneDX-Maven-Plugin an `package` gebunden ist, entsteht das SBOM in demselben Build, der das Artefakt kompiliert und testet. `clean` verhindert, dass eine alte `target/bom.json` nach einem fehlgeschlagenen oder geänderten Build hochgeladen wird. Wenn du jeden Upload des erzeugten Artefakts mit `if-no-files-found: error` versiehst, erkennst du ein fehlendes SBOM sofort, statt es erst Wochen später zu bemerken.

Verwende die Java-Version, auf die dein Service tatsächlich abzielt. `21` ist eine konservative LTS-Wahl für aktuelle Spring-Boot-Projekte; passe den Wert an deine Build-Konfiguration an.

### Warum das SBOM als Artefakt hochladen?

Der Upload zu Dependency-Track kann wegen Netzwerkproblemen fehlschlagen oder bei Pull Requests übersprungen werden. Durch den Artefakt-Schritt bleibt das SBOM dennoch für Audits und Fehlersuche jedem Workflow-Lauf zugeordnet. Die Aufbewahrungsdauer ist auf 90 Tage gesetzt. Dein Release-Prozess kann einen längeren Zeitraum oder die Speicherung zusammen mit dem Release in einem Objektspeicher erfordern.

Wenn du Releases veröffentlichst, kannst du `target/bom.json` auch an ein GitHub-Release anhängen oder in eine Artefakt-Registry pushen. Die wichtige Regel lautet: SBOM und JAR müssen aus demselben Commit und demselben Build stammen.

### Warum nur von main hochladen?

Zwei Gründe:

1. **Secrets.** Pull Requests aus Forks erhalten keine Repository-Secrets, daher würde der Schritt ohnehin übersprungen oder fehlschlagen. Uploads nur von vertrauenswürdigen Branches halten die Berechtigungen minimal.
2. **Signal.** Eine Projektversion für jeden Pull Request anzulegen, überfüllt Dependency-Track. Lade Release Candidates und veröffentlichte Versionen hoch, die tatsächlich überwacht werden müssen.

Für Release-Tags kannst du eine zweite Bedingung oder einen separaten Job hinzufügen, der das Tag als `projectVersion` verwendet. Ein kurzer Commit-SHA eignet sich gut für fortlaufende main-Builds; ein Release-Tag oder eine Versionsnummer ist für ausgelieferte Software meist besser.

## Secrets konfigurieren

Wechsle in GitHub im Repository zu **Settings → Secrets and variables → Actions** und erstelle:

- `DT_URL`: die Basis-URL deiner Dependency-Track-Instanz, etwa `https://dt.example.com`.
- `DT_API_KEY`: ein API-Schlüssel, dessen Team BOMs hochladen und Projekte anlegen darf, wenn `autoCreate=true` gesetzt ist.

Der Workflow übergibt die Secrets über `env` an den Job. Die `if`-Bedingung prüft `env.DT_API_KEY` auf Step-Ebene. GitHub erlaubt es nicht, Secrets in jedem `if`-Kontext direkt zu referenzieren, daher ist das Muster mit Umgebungsvariablen sowohl praktisch als auch sicherer. Gib den Schlüssel niemals aus und führe im curl-Schritt kein `set -x` aus.

Wenn du eine selbst gehostete Dependency-Track-Instanz hinter einem privaten Netzwerk nutzt, kann ein gehosteter GitHub-Runner sie nicht erreichen. Verwende einen selbst gehosteten Runner oder einen sicheren Tunnel mit eigenen Zugriffskontrollen.

### Prüfen, ob Uploads funktioniert haben

Ein erfolgreicher curl-Aufruf bedeutet nur, dass Dependency-Track das SBOM zur Verarbeitung angenommen hat. Verarbeitung und Schwachstellenanalyse laufen asynchron. Stelle sicher, dass:

1. Das Projekt mit der erwarteten Version existiert.
2. Die Anzahl der Komponenten plausibel ist.
3. Funde nach der Verarbeitung erscheinen.

Der API-Aufruf und die Liste zur Fehlerbehebung werden in [So lädst du ein SBOM in OWASP Dependency-Track hoch](/de/blog/upload-sbom-owasp-dependency-track) behandelt.

## Sollte dieser Workflow Releases blockieren?

Ein Gate zur Build-Zeit und eine Monitoring-Plattform beantworten unterschiedliche Fragen. Schnelle Prüfungen in Pull Requests geben Entwicklern sofort Rückmeldung; Dependency-Track verfolgt jede gespeicherte Version für künftige Advisories. Wenn du eine blockierende Prüfung hinzufügst:

- Lege fest, welcher Schweregrad oder welche Policy ein Release blockiert.
- Dokumentiere, wie ein False Positive oder ein nicht anwendbarer Fund erfasst wird.
- Stelle sicher, dass ein Ingenieur und nicht nur ein Schwellenwert die endgültige Entscheidung trifft.

Blockiere nicht jeden Build wegen jedes Fundes in einer Monitoring-Plattform. Eine Übereinstimmung mit einem Advisory in einer Komponente, die die Anwendung nie aufruft, muss dennoch geprüft werden, ist aber nicht automatisch ein Grund, die Auslieferung zu stoppen.

## Härten und erweitern

Bevor du dich in einer Umgebung mit hohen Sicherheitsanforderungen darauf verlässt:

- Fixiere Actions von Drittanbietern auf vollständige Commit-SHAs statt auf veränderliche Major-Tags.
- Setze explizite `timeout-minutes` für Jobs.
- Behalte `permissions: contents: read` bei und gewähre nur dort mehr Rechte, wo sie nötig sind.
- Lade SBOMs sowohl von Release-Branches als auch von main hoch.
- Baue Container-Images aus demselben Commit und erzeuge ein separates SBOM für das Image, einschließlich Betriebssystempaketen.

### Verwandte Anleitungen

- [So erzeugst du mit Maven ein CycloneDX-SBOM für eine Spring-Boot-App](/de/blog/generate-cyclonedx-sbom-spring-boot-maven)
- [Checkliste für die Produktionsreife von Spring Boot](/de/blog/spring-boot-production-readiness-checklist)
- [Vom SBOM zur Reaktion auf Schwachstellen](/de/blog/from-sbom-to-vulnerability-response)
- [Themen-Hub Software Supply Chain Security](/de/topics/sbom)

Für fokussierte Unterstützung bei der Umsetzung dieses Workflows lesen Sie [Beratung](/de/consulting).

## Referenzen

- [GitHub-Actions-Dokumentation](https://docs.github.com/en/actions)
- [actions/upload-artifact](https://github.com/actions/upload-artifact)
- [CycloneDX Maven Plugin](https://github.com/CycloneDX/cyclonedx-maven-plugin)
- [Dokumentation von OWASP Dependency-Track](https://dependencytrack.github.io/docs/next/)
