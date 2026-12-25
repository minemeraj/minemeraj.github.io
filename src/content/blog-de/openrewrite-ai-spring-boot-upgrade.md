---
title: "Spring Boot Upgrade mit KI und OpenRewrite: von 3.5 auf 4.x"
meta_title: "Spring Boot Upgrade mit KI und OpenRewrite"
description: "Spring Boot Upgrade mit KI und OpenRewrite: Was das Boot-4-Rezept ändert, wie Dry-Run und Tests laufen und wo Copilot oder Claude Skills helfen."
date: 2026-12-25T07:00:00Z
updated: 2026-12-25T07:00:00Z
image: "/images/de/tutorial-openrewrite-ai-upgrade.svg"
categories: ["Java & Spring Boot", "Developer Tools"]
author: "Shahriar Robbani"
tags: ["spring-boot", "openrewrite", "ai-coding", "migration"]
keywords:
  - "spring boot upgrade mit ki"
  - "openrewrite spring boot 4 rezept"
  - "spring boot 4 migration ki"
  - "github copilot spring boot upgrade"
  - "spring boot upgrade claude skill"
draft: false
faqs:
  - question: "Können KI-Assistenten ein Spring-Boot-3.5-Projekt automatisch auf 4.x aktualisieren?"
    answer: "Nein. Ein Assistent kann Fehler erklären, Patches vorschlagen und einen Diff prüfen, aber er belegt nicht, dass die Anwendung baut, alle Tests besteht oder sich zur Laufzeit gleich verhält. Behandeln Sie KI-Ausgaben als Entwurf; Build, Tests und eine menschliche Prüfung entscheiden, was zusammengeführt wird."
  - question: "Was ändert das OpenRewrite-Rezept org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0?"
    answer: "Das Rezept kombiniert Regeln, die Build-Dateien und Abhängigkeiten auf Spring Boot 4.0.x aktualisieren, Properties und veraltete Starter migrieren, entfernte Testannotationen wie @MockBean und @SpyBean ersetzen, AutoConfigure-Annotationen ergänzen und Web-Server-Klassen verschieben. Prüfen Sie den Dry-Run-Patch, um zu sehen, welche Regeln in Ihrem Projekt greifen; entfernte Funktionen brauchen weiterhin eine menschliche Entscheidung."
  - question: "Ist das OpenRewrite-Rezept für Spring Boot 4 kostenlos nutzbar?"
    answer: "Der OpenRewrite-Kern sowie das Maven- und Gradle-Plugin stehen unter Apache 2.0. Für das Rezept UpgradeSpringBoot_4_0 zeigte der Rezeptkatalog am 25. Dezember 2026 jedoch die Moderne Source Available License. Diese erlaubt die Ausführung auf eigenem Code, nicht den Weiterverkauf. Plugin und Rezepte werden über das Code-Genome-Project-Repository geladen, das ein Konto und ein Download-Token verlangt."
  - question: "Wie nutze ich GitHub Copilot oder einen Claude-Skill sicher für ein Spring Boot Upgrade?"
    answer: "Lassen Sie zuerst OpenRewrite laufen und setzen Sie den Assistenten danach für eine klar begrenzte Aufgabe ein, etwa das Erklären eines Kompilierfehlers oder das Prüfen des Patches. Repository-Anweisungen und Skills gehören unter Versionskontrolle; Secrets und Produktionsdaten bleiben draußen. Der Assistent darf weder zusammenführen noch Tests abschwächen. Community-Skills für Upgrades sind fremde Prompts und sollten vor der Nutzung gelesen werden."
  - question: "Sollte ich vor dem Sprung auf 4.x zuerst Spring Boot 3.5 aktualisieren?"
    answer: "Ja. Der offizielle Spring Boot 4.0 Migration Guide verlangt zunächst das neueste 3.5.x-Release, eine Prüfung veralteter APIs und Abhängigkeiten sowie Java 17 oder neuer mit den Baselines Jakarta EE 11 und Spring Framework 7.x. Das OpenRewrite-Rezept nutzt zwar ebenfalls die 3.5-Upgrade-Regeln, doch eine saubere 3.5-Basis macht Fehler leichter isolierbar."
---

> **TL;DR:** Nutzen Sie OpenRewrite für die wiederholbaren Schritte eines Spring Boot Upgrades von 3.5 auf 4.x und setzen Sie einen KI-Assistenten danach ein, um Fehler zu erklären, kleine Korrekturen zu entwerfen und den Diff zu prüfen. Das Rezept `org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0` arbeitet deterministisch, kann aber weder Ersatz für entfernte Funktionen auswählen noch Laufzeitverhalten beweisen. Build, Tests und eine menschliche Prüfung entscheiden, was ausgeliefert wird.

Ein Spring Boot Upgrade mit KI funktioniert, wenn jedes Werkzeug die Aufgabe bekommt, die es zuverlässig lösen kann. OpenRewrite wendet regelbasierte Änderungen an Build-Dateien, Konfiguration und Java-Quelltext an. Ein KI-Coding-Assistent liest Kompilierfehler und erklärt unbekannte APIs. Keines der beiden Werkzeuge belegt, dass der aktualisierte Service in Produktion gleich bleibt.

Dieser Leitfaden trennt diese Aufgaben für den Wechsel von Spring Boot 3.5 auf 4.x. Er behandelt das offizielle OpenRewrite-Rezept, seinen Community-Edition-Status, einen Ablauf mit Trockenlauf und die Prüfregeln, die verhindern, dass ein Assistent Tests abschwächt oder ungeprüfte Änderungen zusammenführt.

## Was das OpenRewrite-Rezept für Spring Boot 4 abdeckt

Das OpenRewrite-Rezept für Spring Boot 4 ist eine deterministische Regelmenge und kein Planer: Es schreibt bekannte Build-Einträge, Starter, Properties und veraltete API-Aufrufe auf die Basis von Spring Boot 4.0 um.

Der Migration-Engineering-Leitfaden von OpenRewrite verweist Spring-Boot-3.x-Projekte auf `org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0` aus dem Modul `rewrite-spring`. Bei der Prüfung am 25. Dezember 2026 beschrieb der Rezeptkatalog das Rezept als "Migrate to Spring Boot 4.0" und listete `org.openrewrite.recipe:rewrite-spring` in Version 6.91.0. Die Dokumentations-URL endet weiterhin auf `upgradespringboot_4_0-community-edition` und leitet auf diesen Katalogeintrag um; der Katalog zeigte dort jedoch ein Abzeichen für die Moderne Source Available License (MSAL), nicht Apache 2.0. Legen Sie die Rezeptversion fest, die Sie tatsächlich testen, und klären Sie die Lizenz mit Recht oder Plattformteam.

Die Rezeptdeklaration in `rewrite-spring` kombiniert mehrere Unterrezepte. Zur Liste gehören die Upgrade-Kette auf Spring Boot 3.5, die JUnit-5-zu-6-Migration, Spring Cloud 2025.1, Spring Framework 7.0, Spring Security 7.0, die Migration der Spring-Boot-Properties, der Ersatz von `@MockBean` und `@SpyBean`, das Verschieben von Web-Server-Klassen, Hibernate 7.1, Testcontainers 2, modulare Starter und umbenannte veraltete Starter. Die Regeln sind konkret. Eine Spring-Boot-3-Überschreibung von `jackson-bom.version` wird zum Beispiel in `jackson-2-bom.version` umbenannt, weil diese Property in Spring Boot 4 Jackson 3 steuert.

Der offizielle Spring Boot 4.0 Migration Guide beschreibt den Rahmen, den kein Rezept allein klären kann:

- Aktualisieren Sie zuerst auf das neueste 3.5.x-Release und prüfen Sie dann Deprecations und entfernte APIs.
- Spring Boot 4.0 verlangt Java 17 oder neuer, eine Basis aus Jakarta EE 11 und Servlet 6.1 sowie Spring Framework 7.x.
- Die Unterstützung für Undertow, Pulsar Reactive, eingebettete Launch-Skripte und Spock sowie die direkte Unterstützung für Spring Session Hazelcast und MongoDB wurden entfernt. Jede dieser Änderungen braucht eine Entscheidung über den Ersatz.
- Spring Boot 4 ist modular aufgebaut. Abhängigkeiten, die zuvor transitiv kamen, benötigen daher möglicherweise explizite Starter-POMs.

Die vollständige Liste der Release-Änderungen finden Sie in der [Checkliste für die Spring-Boot-4-Migration](/de/blog/spring-boot-4-migration-checklist). Teams auf 2.7 sollten vor einem Sprung in zwei Schritten außerdem lesen, warum [Spring Boot 2.7 das Ende der OSS-Unterstützung erreicht hat](/de/blog/spring-boot-2-7-end-of-oss-support).

### OpenRewrite, KI-Assistent und manuelle Prüfung im Vergleich

| Aufgabe | OpenRewrite-Rezept | KI-Assistent | Menschliche Prüfung |
| --- | --- | --- | --- |
| Boot-, BOM- und Plugin-Versionen anheben | Wendet deterministische Versionsregeln auf Maven- und Gradle-Dateien an | Übersieht Dateien, erfindet Versionen oder mischt Spring-Cloud-Releases | Bestätigt das Ziel 4.0.x und die Kompatibilitätstabellen Dritter |
| Starter, Properties und bekannte APIs umbenennen | Schreibt abgedeckte Muster um und erzeugt Patch oder Änderungsprotokoll | Schlägt plausible Änderungen vor, die auf nicht vorhandene APIs verweisen können | Prüft den Diff, kompiliert und bewertet Verhaltensänderungen |
| Entfernte Funktion behandeln | Kann nur ändern oder melden, was seine Regeln abdecken | Schlägt eine Alternative vor, ohne sie zu testen | Entscheidet über den Ersatz und den Testplan |
| Konflikte bei Drittanbieter-Abhängigkeiten lösen | Einige Regeln existieren, etwa für Spring Cloud, die Abdeckung variiert | Hilft beim Lesen von Fehlermeldungen, ist bei Versionsfragen schwach | Prüft Versionen anhand der Herstellerdokumentation |
| Belegen, dass das Upgrade funktioniert | Kein Laufzeitnachweis | Kein Laufzeitnachweis | Verantwortet grüne Builds, Tests, Sicherheitsprüfung und Release-Nachweise |

## Trockenlauf, Anwendung und Prüfung: der sichere Ablauf

Der folgende Ablauf trennt Erzeugung, Anwendung und Abnahme. Konfigurieren Sie den Build, sehen Sie sich den Patch an, wenden Sie ihn auf einem sauberen Branch an und beziehen Sie erst danach einen Assistenten ein. Repository-Konfiguration, Namen der Plugin-Ziele, Rezeptkoordinaten und Pfade der Artefakte stammen aus den offiziellen Referenzen für das OpenRewrite-Maven- und -Gradle-Plugin, geprüft am 25. Dezember 2026. Sie wurden für diesen Artikel nicht ausgeführt, weil in der Autorenumgebung kein JDK und kein Maven installiert ist. Behandeln Sie sie daher als dokumentierten Prüfplan und nicht als getestetes Protokoll.

```mermaid
flowchart TD
    A["Basis: Spring Boot 3.5.x, sauberer Branch, Tests grün"] --> B["Trockenlauf: mvn rewrite:dryRun oder gradlew rewriteDryRun"]
    B --> C["Erzeugten Patch und Rezeptabdeckung prüfen"]
    C --> D["Anwenden: mvn rewrite:run oder gradlew rewriteRun"]
    D --> E["Build und Tests: Kompilierung, Unit-Tests, Integrationstests"]
    E -->|Fehler| F["KI-Assistent erklärt Fehler und entwirft gezielte Korrekturen"]
    F --> E
    E -->|Bestanden| G["Menschliche Prüfung: Diff, Konfiguration, Sicherheit, Versionspins"]
    G --> H["Nachweise: grüne CI, Testbericht, SBOM, freigegebener PR"]
```

### 1. Saubere Ausgangslage herstellen

Arbeiten Sie auf einem eigenen Branch mit sauberem Arbeitsverzeichnis, damit jede Rezeptänderung in `git diff` sichtbar wird. Aktualisieren Sie zuerst auf das neueste 3.5.x-Release, bestätigen Sie JDK 17 oder neuer und halten Sie einen grünen Testlauf als Basis fest. OpenRewrite lädt Plugins und Rezepte aus dem Maven-Repository des Code Genome Project (`https://artifacts.codegenomeproject.org/maven`), das eine Authentifizierung verlangt. Erstellen Sie das Download-Token gemäß dem offiziellen Quickstart, hinterlegen Sie es in `settings.xml` oder in Gradle-Properties und halten Sie es aus Versionskontrolle und CI-Protokollen heraus.

### 2. Plugin ergänzen und Patch Vorschau ansehen

Die Maven-Plugin-Referenz nennt Version 6.100.0 und das Ziel `rewrite:dryRun`. Es schreibt einen Patch nach `target/rewrite/rewrite.patch`, ohne Quelldateien zu ändern. Eine minimale Konfiguration sieht so aus:

```xml
<plugin>
  <groupId>org.openrewrite.maven</groupId>
  <artifactId>rewrite-maven-plugin</artifactId>
  <version>6.100.0</version>
  <configuration>
    <activeRecipes>
      <recipe>org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0</recipe>
    </activeRecipes>
    <failOnDryRunResults>false</failOnDryRunResults>
  </configuration>
  <dependencies>
    <dependency>
      <groupId>org.openrewrite.recipe</groupId>
      <artifactId>rewrite-spring</artifactId>
      <version>6.91.0</version>
    </dependency>
  </dependencies>
</plugin>
```

Führen Sie den Trockenlauf aus und prüfen Sie den Patch, bevor Sie Quelldateien anfassen:

```bash
mvn rewrite:dryRun
git apply --stat target/rewrite/rewrite.patch
```

Gradle nutzt die Aufgabe `rewriteDryRun` und schreibt den Patch nach `build/reports/rewrite/rewrite.patch`; die Gradle-Plugin-Referenz beschreibt das nötige `pluginManagement`-Repository und die `rewrite`-Konfiguration. Achten Sie im Patch auf drei Dinge: Dateien, die Sie erwartet haben, Versionsänderungen im Build und unerwartete Änderungen an Tests oder Sicherheitskonfiguration. `failOnDryRunResults` kann später als CI-Gate dienen, während der eigentlichen Migration sollten Sie die Option ausgeschaltet lassen.

### 3. Rezeptänderungen anwenden und prüfen

Führen Sie `mvn rewrite:run` aus (oder `./gradlew rewriteRun` mit konfiguriertem Plugin) und sehen Sie sich danach `git diff` an. Committen Sie die Rezeptausgabe getrennt von späteren manuellen Änderungen. Diese Trennung hilft: Wenn Tests im nächsten Schritt fehlschlagen, erkennen Sie, ob das Rezept oder eine manuelle Korrektur die Ursache ist. Mischen Sie Rezeptausgabe und Assistentenänderungen nicht in einem großen Commit.

### 4. Bauen, testen und kleinschrittig korrigieren

Starten Sie einen vollständigen Build- und Testlauf mit Ihrem üblichen Befehl, zum Beispiel `mvn -B clean verify`. Rechnen Sie mit Kompilierfehlern durch entfernte APIs, fehlschlagenden Testkontexten und Fehlern beim Binden der Konfiguration. Geben Sie einem Assistenten jeweils eine fehlerhafte Datei oder ein Fehlerprotokoll. Verlangen Sie einen Patch, der alle Tests aktiv lässt und Zusicherungen mindestens so streng hält wie zuvor. Muss ein Test angepasst werden, sollte der Pull Request erklären, warum die alte Erwartung nicht mehr zum Verhalten von Spring Boot 4 passt.

## Spring Boot Upgrade mit KI: wo Assistenten nach OpenRewrite helfen

Suchanfragen wie "spring boot upgrade using ai", "github copilot spring boot upgrade" und "spring boot upgrade claude skill" laufen auf dieselbe praktische Frage hinaus: Welchen Teil der Migration kann ein Assistent übernehmen? Die ehrliche Antwort lautet Erklären, Entwerfen und Prüfen, nicht Garantie.

### Was offizielle KI-Werkzeuge tatsächlich bieten

Die GitHub-Dokumentation beschreibt Repository-Anweisungen in `.github/copilot-instructions.md`, pfadspezifische Dateien unter `.github/instructions` und `AGENTS.md`-Dateien für Agenten. Diese Anweisungen prägen das Verhalten von Copilot, prüfen aber nicht Ihre Migration. Microsoft Learn dokumentiert zusätzlich GitHub Copilot Modernization für Java im Copilot Cloud Agent. Dieses Setup ergänzt einen MCP-Server und einen Custom Agent namens `modernize-java`, der einen Plan erstellt, ihn vom Benutzer bestätigen lässt, Kompilierung und Tests prüft, nach CVEs sucht und eine Zusammenfassung erzeugt. Der Beispieltext auf dieser Seite weist den Agenten an, Automatisierungswerkzeuge wie OpenRewrite zu nutzen und deren Ausgabe zu prüfen. Das ist ein dokumentierter Ablauf mit Prüfpunkten und kein Versprechen, dass jedes Repository sauber migriert.

Claude-Code-Skills sind Ordner mit einer Datei `SKILL.md`, die Claude bei Bedarf oder auf direkten Aufruf lädt. Projekt-Skills liegen unter `.claude/skills/` und lassen sich für ein Team committen. Wer nach einem "spring boot upgrade claude skill" sucht, findet von der Community gepflegte Skills und Beiträge, keine von Anthropic zertifizierte Migrationsmaschine für Spring Boot. Lesen Sie einen Community-Skill wie ein Skript, das Ihr Repository ändert: Wer pflegt es, welche Befehle führt es aus, pinnt es Versionen, und kann es Tests abschwächen? Dieselbe Regel gilt für Copilot-Anweisungsdateien, die aus einem Blog kopiert wurden.

### Gute Aufgaben für einen Assistenten

- Einen Kompilierfehler oder einen fehlschlagenden Spring-Kontext nach dem Rezept erklären.
- Einen kleinen Patch für eine Datei entwerfen, der nur APIs und Versionen aus dem aktualisierten Abhängigkeitsbaum verwendet.
- Den Rezept-Diff mit der Liste entfernter Funktionen im offiziellen Migration Guide abgleichen.
- Testfehler in eine Triage-Liste mit Datei, Fehler und vorgeschlagenem Verantwortlichen überführen.
- Die Pull-Request-Beschreibung, das Migrationsprotokoll und Hinweise zum Rollback entwerfen.

### Aufgaben, die bei den Entwicklern bleiben

- Versionen nicht verwalteter Abhängigkeiten wählen oder entscheiden, wie Undertow ersetzt wird.
- Tests umschreiben, indem Zusicherungen gelöscht, `@Disabled` ergänzt oder Mocks gelockert werden, nur damit der Build durchläuft.
- Secrets, Produktionskonfiguration, Kundendaten oder private Schlüssel lesen.
- Pull Requests zusammenführen, die eigene Ausgabe freigeben oder in Produktion ausliefern.
- Bestätigen, dass das Laufzeitverhalten unverändert ist.

## Sicherheitsgrenzen, Prüfregeln und eine ehrliche Checkliste

Ein KI-Assistent erhält den Code und den Kontext, die Sie senden, zu den Bedingungen des Anbieters. Behandeln Sie das als Datenweitergabe und nicht als lokales Refactoring. Nutzen Sie ein vom Team freigegebenes Werkzeug mit freigegebenem Konto, prüfen Sie Aufbewahrung und Trainingsnutzung und halten Sie Zugangsdaten, Tokens, Kundendaten und Produktionskonfiguration aus Prompts heraus. Auch Repository-Dateien können nicht vertrauenswürdige Anweisungen enthalten; begrenzen Sie, was ein Agent ausführen darf, und verlangen Sie menschliche Freigabe für jeden Schreibzugriff und jedes Merge. KI-Ausgaben sind Vorschläge ohne Sicherheitsautorität.

Typische Fehler bei einer Migration:

- Mit einem alten 3.x-Release statt dem neuesten 3.5.x beginnen und dadurch verschiedene Upgradefehler vermischen.
- `rewrite:run` auf einem unsauberen Branch ausführen und Rezeptausgabe später nicht mehr von manuellen Änderungen trennen können.
- Einen sauberen Trockenlauf als Vollständigkeitsnachweis werten. Der Patch zeigt, welche Regeln gegriffen haben, nicht, was sie übersehen haben.
- Einen Assistenten ohne Einschränkung bitten, "die Tests zum Laufen zu bringen", und dann deaktivierte Tests oder schwächere Zusicherungen akzeptieren.
- Code-Genome-Project-Tokens committen oder in einen Chat einfügen.
- Einen Cloud-Agenten seinen eigenen Pull Request zusammenführen lassen oder die Prüfung überspringen, weil die Änderung von einem Migrationstool stammt.
- Annehmen, dass das Rezept entfernte Funktionen, eigene Starter oder interne Bibliotheken abdeckt.

Nutzen Sie diese nummerierte Checkliste als Prüfregel:

1. Bestätigen Sie, dass das Projekt das neueste 3.5.x-Release und Java 17 oder neuer nutzt und der Basis-Testlauf grün ist.
2. Prüfen Sie Rezeptversion, aktuelle Lizenz und den Zugang zum Code Genome Project, bevor Sie das Rezept ausführen.
3. Führen Sie `mvn rewrite:dryRun` oder `./gradlew rewriteDryRun` aus und lesen Sie den vollständigen Patch.
4. Wenden Sie das Rezept an, committen Sie nur die Rezeptänderungen und starten Sie dann Kompilierung und Tests.
5. Nutzen Sie einen Assistenten nur für begrenzte Erklärungen und kleine Patches; prüfen Sie jede von ihm geänderte Zeile.
6. Prüfen Sie entfernte Funktionen, Versionen Dritter, Sicherheitskonfiguration und Abhängigkeitspins von Hand.
7. Stellen Sie sicher, dass alle Tests laufen, Zusicherungen nicht abgeschwächt wurden und der CI-Lauf grün ist.
8. Archivieren Sie Nachweise: CI-Protokolle, Testberichte, den Abhängigkeits-Diff und ein SBOM vor dem Release, und gehen Sie dann die [Checkliste für die Produktionsreife von Spring Boot](/de/blog/spring-boot-production-readiness-checklist) durch.

Es gibt keine belastbaren allgemeinen Zahlen dazu, welchen Anteil einer Migration eines der Werkzeuge erledigt. Das Ergebnis hängt vom Codebestand, eigenen Startern, der Testqualität und davon ab, ob Drittanbieter-Bibliotheken Spring Boot 4 bereits unterstützen. Das Rezept ist für die enthaltenen Regeln deterministisch; es testet kein Laufzeitverhalten. Ein Assistent kann APIs erfinden, wenn Kontext fehlt. Beide brauchen den offiziellen Migration Guide als Referenz und einen Menschen, der die Release-Entscheidung verantwortet.

Für gezielte Unterstützung bei Planung und Prüfung einer Spring-Boot-4-Migration lesen Sie [Beratung](/de/consulting).

## Referenzen

- [OpenRewrite-Rezept: Migrate to Spring Boot 4.0](https://codegenomeproject.org/recipes/org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0)
- [OpenRewrite Migration Engineering Guide: Upgrade to Spring Boot 4.0](https://openrewrite.github.io/migration-engineering-with-openrewrite/docs/upgrade-your-projects/upgrade-spring-boot-4)
- [OpenRewrite Maven-Plugin-Konfiguration](https://docs.openrewrite.org/reference/rewrite-maven-plugin)
- [OpenRewrite Gradle-Plugin-Konfiguration](https://docs.openrewrite.org/reference/gradle-plugin-configuration)
- [OpenRewrite-Lizenzierung](https://docs.openrewrite.org/licensing/openrewrite-licensing)
- [Spring Boot 4.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide)
- [GitHub Copilot: Repository custom instructions](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions)
- [Microsoft Learn: Modernize Java apps with GitHub Copilot modernization in the cloud agent](https://learn.microsoft.com/en-us/azure/developer/java/migration/github-copilot-app-modernization-for-java-coding-agent)
- [Claude Code Skills-Dokumentation](https://docs.claude.com/en/docs/claude-code/skills)
