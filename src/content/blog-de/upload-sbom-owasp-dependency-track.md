---
title: "So lädst du eine SBOM in OWASP Dependency-Track hoch (UI und API)"
meta_title: "SBOM in OWASP Dependency-Track hochladen"
description: "Erstelle ein Projekt und lade eine CycloneDX-SBOM per UI oder REST-API in OWASP Dependency-Track hoch. Prüfe die Verarbeitung und verstehe, was danach passiert."
date: 2026-12-14T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/de/tutorial-dependency-track.svg"
categories: ["Software Supply Chain Security"]
author: "Shahriar Robbani"
tags: ["sbom", "dependency-track", "cyclonedx", "api"]
keywords:
  - "Dependency-Track Tutorial"
  - "OWASP Dependency-Track Tutorial"
  - "SBOM in Dependency-Track hochladen"
  - "Dependency-Track SBOM Upload API"
  - "Dependency-Track SBOM Upload curl"
draft: false
faqs:
  - question: "Was ist OWASP Dependency-Track?"
    answer: >-
      OWASP Dependency-Track ist eine Open-Source-Plattform, die
      Software-Stücklisten (SBOMs) einliest, die darin enthaltenen Komponenten
      verfolgt und diese Komponenten auf neue Schwachstelleninformationen
      überwacht. Sie ist für kontinuierliche Komponentenanalyse ausgelegt, nicht
      für einmalige Projekt-Scans.
  - question: "Welche SBOM-Formate kann Dependency-Track einlesen?"
    answer: >-
      Dependency-Track unterstützt die Formate CycloneDX und SPDX. CycloneDX
      JSON ist die häufigste Wahl für Teams, die bereits das CycloneDX Maven
      Plugin oder andere CycloneDX-Generatoren nutzen.
  - question: "Bedeutet ein erfolgreicher Upload, dass die SBOM analysiert wurde?"
    answer: >-
      Nicht sofort. Die API nimmt die SBOM zur Verarbeitung an, und die Analyse
      läuft asynchron. Prüfe das Projekt in der UI oder frage es über die API
      ab, nachdem der Server Zeit hatte, die Datei zu verarbeiten.
  - question: "Brauche ich einen API-Schlüssel, um eine SBOM per API hochzuladen?"
    answer: >-
      Ja. Erstelle in Dependency-Track einen API-Schlüssel mit der Berechtigung,
      BOMs hochzuladen, und, falls du autoCreate=true nutzt, Projekte anzulegen.
      Sende ihn im Anfrage-Header X-Api-Key und bewahre ihn in einem Secret
      Store auf.
  - question: "Welche Berechtigungen sollte ein Dependency-Track-API-Schlüssel haben?"
    answer: >-
      Erteile nur die Berechtigungen, die der Workflow braucht, üblicherweise
      BOM-Upload und Projekterstellung bei autoCreate=true. Vermeide einen
      Administratorschlüssel, bewahre den Schlüssel sicher auf und rotiere ihn,
      wenn sich der Zugriff ändert.
---

> **TL;DR:** Um eine SBOM in OWASP Dependency-Track hochzuladen, erstellst oder wählst du ein Projekt und nutzt dann die UI oder sendest eine Multipart-POST-Anfrage an `/api/v1/bom` mit einem API-Schlüssel. Der Upload ist asynchron: Bestätige, dass das BOM verarbeitet wurde, bevor du Befunde prüfst, und bewahre den API-Schlüssel in einem Secret Store auf.

Um eine SBOM in OWASP Dependency-Track hochzuladen, erstellst oder wählst du ein Projekt und nutzt dann entweder die Aktion „BOM hochladen“ in der UI oder sendest eine Multipart-`POST`-Anfrage an `/api/v1/bom` mit deinem API-Schlüssel und der SBOM-Datei. Der Upload wird asynchron verarbeitet; eine erfolgreiche Anfrage bedeutet also nur, dass Dependency-Track die Datei angenommen hat.

Dieser Leitfaden verwendet eine von Maven erzeugte CycloneDX-SBOM, etwa `target/bom.json` aus [So erzeugst du eine CycloneDX-SBOM für eine Spring-Boot-App mit Maven](/de/blog/generate-cyclonedx-sbom-spring-boot-maven).

## Was Dependency-Track mit der SBOM macht

Dependency-Track speichert die Komponenten aus deiner SBOM und bewertet sie fortlaufend anhand von Schwachstelleninformationen. Dadurch unterscheidet es sich von einem einmaligen Scanner:

- Das Projekt bleibt in der Plattform, nachdem der Build beendet ist.
- Neue Sicherheitsmeldungen können Komponenten betreffen, die vor Monaten hochgeladen wurden.
- Mehrere Versionen desselben Produkts können als separate Projekte verfolgt werden.
- Befunde können innerhalb der Plattform bewertet und dokumentiert werden.

Ein nützliches Denkmodell: Dein Build erzeugt das Inventar, und Dependency-Track behält es im Blick. Es beweist nicht, dass eine verwundbare Komponente in deiner Anwendung erreichbar oder ausnutzbar ist. Dieses Urteil braucht weiterhin eine Entwicklerin oder einen Entwickler mit Nachweisen.

## Upload-Methoden und Prüfung

### Option 1: Über die UI hochladen

Das ist der schnellste Weg, den Workflow auf einer lokalen Instanz kennenzulernen.

1. Starte Dependency-Track mit deiner üblichen Bereitstellung. Für eine kleine lokale Demo reicht ein Docker-Compose-Setup mit den Containern für Frontend und API.
2. Melde dich mit den für deine Instanz konfigurierten Zugangsdaten an.
3. Erstelle ein Projekt für die Anwendung. Verwende einen stabilen Projektnamen und eine aussagekräftige Version wie `1.0.0` oder einen Release-Tag.
4. Öffne das Projekt und finde die Aktion zum Hochladen eines BOM in der Ansicht „Komponenten“ (Components).
5. Wähle `bom.json` und lade sie hoch.
6. Warte auf die Verarbeitung und aktualisiere dann das Projekt, um das Komponenteninventar und mögliche Befunde zu prüfen.

Wenn die UI die Datei ablehnt, prüfe, ob die SBOM gültiges XML oder JSON ist und ob du das richtige Projekt ausgewählt hast. Eine Datei, die für ein anderes Projekt erzeugt wurde, kann technisch erfolgreich sein und trotzdem am falschen Produkt landen; wähle Namen und Versionen daher mit Bedacht.

### Option 2: Über die REST-API hochladen

Für CI-Pipelines nutzt du die API. Du brauchst die Basis-URL deiner Dependency-Track-Instanz und einen API-Schlüssel.

Erstelle einen API-Schlüssel in der Dependency-Track-UI. Stelle sicher, dass sein Team die Berechtigung hat, BOMs hochzuladen. Wenn du `autoCreate=true` nutzen willst, braucht es außerdem die Berechtigung, Projekte anzulegen.

Setze die Werte als Umgebungsvariablen, damit der Schlüssel nicht in der Shell-Historie oder in committeten Dateien landet:

```bash
export DT_URL="http://localhost:8080"
export DT_API_KEY="<your-api-key>"
```

Dann lädst du die SBOM hoch:

```bash
curl \
  --fail \
  --show-error \
  --silent \
  --retry 3 \
  --retry-delay 2 \
  --connect-timeout 10 \
  --max-time 120 \
  -X POST "${DT_URL%/}/api/v1/bom" \
  -H "X-Api-Key: $DT_API_KEY" \
  -F "projectName=spring-boot-demo" \
  -F "projectVersion=1.0.0" \
  -F "autoCreate=true" \
  -F "bom=@target/bom.json"
```

Die Multipart-Felder sind der Teil, den es zu verstehen gilt:

- **`projectName`** identifiziert das Produkt. Halte den Namen über Releases hinweg stabil.
- **`projectVersion`** identifiziert dieses bestimmte Release oder diesen Build.
- **`autoCreate=true`** legt das Projekt und die Version an, falls sie noch nicht existieren. Setze es auf `false`, wenn ein Release-Manager sie zuerst anlegen soll.
- **`bom`** ist die SBOM-Datei selbst.

Eine Antwort im `200`-Bereich bedeutet, dass die Anfrage zur Verarbeitung angenommen wurde. Sie bedeutet nicht, dass bereits jede Komponente analysiert wurde. Gib dem Server Zeit und prüfe das Projekt dann in der UI oder über die API.

### Prüfen, ob der Upload funktioniert hat

Prüfe nach dem ersten Upload drei Dinge:

1. **Das Projekt existiert** mit dem erwarteten Namen und der erwarteten Version.
2. **Die Komponentenanzahl ist plausibel.** Vergleiche sie mit der Anzahl der Komponenten in der SBOM. Manche Plattformen normalisieren Duplikate, daher ist exakte Gleichheit nicht garantiert; eine große Abweichung verdient aber eine Untersuchung.
3. **Die Analyse ist abgeschlossen.** Aktualisiere die Befundansicht oder frage das Projekt nach der Verarbeitungszeit ab.

Wenn du eine Trainings- oder Testumgebung betreibst, lösche Testprojekte, wenn du fertig bist. Lege für die Produktion vorab fest, welches Team für welches Projekt und welche Version verantwortlich ist.

## Automatisieren und Fehlerbehebung

### Den Upload in die CI einbinden

Manuelle Uploads sind zum Lernen in Ordnung. Eine Pipeline sollte die SBOM automatisch veröffentlichen. Zwei Regeln halten das sicher:

- Speichere `DT_URL` und `DT_API_KEY` als CI-Secrets, niemals in der Workflow-Datei.
- Führe Upload-Schritte nur auf vertrauenswürdigen Branches aus, nicht bei Pull Requests aus Forks.

Ein vollständiges GitHub-Actions-Beispiel steht in [Spring-Boot-CI mit GitHub Actions, die eine SBOM veröffentlicht](/de/blog/spring-boot-github-actions-sbom).

### Nach dem Upload: vom Befund zur Entscheidung

Sobald Dependency-Track einen Befund meldet, widerstehe der Versuchung, die Warnung als Schlussfolgerung zu behandeln. Eine praktische Untersuchung fragt:

1. Ist die betroffene Komponente im veröffentlichten Artefakt und in der Version vorhanden?
2. Wird der verwundbare Codepfad von unserer Anwendung genutzt?
3. Gibt es eine korrigierte Version, und können wir sicher aktualisieren?
4. Gibt es Hinweise auf eine aktive Ausnutzung in unserer Umgebung?
5. Muss eine verantwortliche Person eine Melde- oder Benachrichtigungsentscheidung treffen?

Halte Verantwortliche, Nachweise, Entscheidung und Korrekturversion schriftlich fest. Der Trainings-Workflow in [Von der SBOM zur Reaktion auf Schwachstellen](/de/blog/from-sbom-to-vulnerability-response) zeigt, wie man Erkennung und Beurteilung getrennt hält.

### Häufige Upload-Fehler beheben

- **`401` oder `403`:** Der API-Schlüssel fehlt, wurde widerrufen oder hat keine Berechtigung für den BOM-Upload oder das Anlegen von Projekten.
- **`400` oder Formatfehler:** Die Datei ist keine gültige SBOM oder das Upload-Feld ist falsch. Prüfe die Datei erneut mit einem JSON-Parser oder einem CycloneDX-Validierungswerkzeug.
- **Projekt nicht sichtbar:** Prüfe `projectName`, `projectVersion` und `autoCreate`. Bei `autoCreate=false` muss die Projektversion bereits existieren.
- **Keine Befunde nach dem Upload:** Die Analyse dauert etwas, und „keine Befunde“ kann ein gültiges Ergebnis sein. Bestätige, dass das Komponenteninventar gefüllt ist, bevor du annimmst, das Scannen sei defekt.
- **Upload funktioniert lokal, aber nicht in der CI:** Prüfe Secrets, Netzwerkzugriff auf die Dependency-Track-URL und Dateipfade.

## Verwandte Leitfäden

- [Was ist eine SBOM und warum sollte sich dein Team darum kümmern?](/de/blog/what-is-an-sbom)
- [So erzeugst du eine CycloneDX-SBOM für eine Spring-Boot-App mit Maven](/de/blog/generate-cyclonedx-sbom-spring-boot-maven)
- [Dependency-Track vs. Dependency-Check](/de/blog/dependency-track-vs-dependency-check)
- [Themenhub SBOM und Sicherheit der Software-Lieferkette](/de/topics/sbom)

Für fokussierte Unterstützung bei der Umsetzung dieses Workflows lesen Sie [Beratung](/de/consulting).

## Referenzen

- [OWASP Dependency-Track Dokumentation](https://dependencytrack.github.io/docs/next/)
- [OWASP Dependency-Track Projekt](https://owasp.org/www-project-dependency-track/)
- [CycloneDX-Spezifikation](https://cyclonedx.org/specification/overview/)
