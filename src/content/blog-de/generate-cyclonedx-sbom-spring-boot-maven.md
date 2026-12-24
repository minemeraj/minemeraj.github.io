---
title: "So erzeugst du eine CycloneDX-SBOM für eine Spring-Boot-App mit Maven"
meta_title: "CycloneDX-SBOM für Spring Boot mit Maven"
description: "Füge das CycloneDX Maven Plugin zu einem Spring-Boot-Projekt hinzu, erzeuge target/bom.json im Build und prüfe die SBOM vor der Auslieferung."
date: 2026-12-12T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/de/tutorial-cyclonedx-maven.svg"
categories: ["Software Supply Chain Security", "Java & Spring Boot"]
author: "Shahriar Robbani"
tags: ["sbom", "cyclonedx", "spring-boot", "maven"]
keywords:
  - "CycloneDX Maven Plugin Spring Boot"
  - "CycloneDX SBOM Spring Boot"
  - "SBOM mit Maven erzeugen"
  - "SBOM Beispiel JSON"
draft: false
faqs:
  - question: "Wohin schreibt das CycloneDX Maven Plugin die SBOM?"
    answer: >-
      Wenn outputName auf bom und outputFormat auf json gesetzt ist, schreibt
      das Plugin target/bom.json. Wenn du XML bevorzugst, ändere outputFormat
      auf xml. Du kannst das Plugin auch so konfigurieren, dass es beide Formate
      schreibt.
  - question: "Enthält makeAggregateBom auch transitive Abhängigkeiten?"
    answer: >-
      Ja. Das Ziel makeAggregateBom erstellt ein aggregiertes Inventar, das
      direkte und transitive Abhängigkeiten enthält, die Maven auflöst. Mit
      includeTestScope auf false bleiben reine Testabhängigkeiten außen vor.
  - question: "Sollte die SBOM in package oder verify erzeugt werden?"
    answer: >-
      Binde das Ziel an die Phase package und führe mvn clean verify aus. Der
      Befehl verify führt package aus, daher entsteht die SBOM im selben Build,
      der deine Tests ausführt. Du kannst es direkt an verify binden, wenn du
      sie erst nach allen Prüfungen haben willst.
  - question: "Beweist eine SBOM, dass meine Spring-Boot-App sicher ist?"
    answer: >-
      Nein. Eine SBOM ist ein Inventar dessen, was der Build erfasst hat. Sie
      beweist nicht, dass jede ausgelieferte Datei inventarisiert wurde oder
      dass eine aufgeführte Komponente erreichbar oder ausnutzbar ist.
      Kombiniere sie mit Schwachstellenüberwachung und menschlicher Prüfung.
  - question: "Sollte ich die SBOM in Git committen?"
    answer: >-
      Normalerweise nicht. Archiviere sie als Release- oder CI-Artefakt
      zusammen mit dem Build, den sie beschreibt. Ein Commit fügt generierte
      Daten zur Versionsverwaltung hinzu und kann bei jeder
      Abhängigkeitsänderung unruhige Diffs erzeugen.
---

> **TL;DR:** Füge das CycloneDX Maven Plugin zu `pom.xml` hinzu, binde `makeAggregateBom` an die Phase `package` und führe `mvn clean verify` aus. Der Build schreibt `target/bom.json`; du kannst diese Datei prüfen, mit dem Release archivieren und an ein Überwachungstool senden. Eine SBOM ist ein Inventar, kein Sicherheitsnachweis.

Um eine CycloneDX-SBOM für eine Spring-Boot-Anwendung zu erzeugen, fügst du das CycloneDX Maven Plugin zu `pom.xml` hinzu, bindest `makeAggregateBom` an die Phase `package` und führst `mvn clean verify` aus. Das Plugin schreibt `target/bom.json`; du kannst diese Datei mit dem Release archivieren und an ein Überwachungstool senden.

Das ist die Kurzfassung. Der Rest dieses Leitfadens erklärt die genaue Konfiguration, wie du die Ausgabe prüfst und wo die SBOM in einen Release-Workflow passt.

## Warum die SBOM während des Builds erzeugen?

Eine von Hand geschriebene SBOM veraltet sofort. Abhängigkeiten ändern sich, wenn sich eine Parent-Version ändert, wenn eine Bibliothek eine transitive Abhängigkeit hinzufügt oder wenn ein Build-Profil eine andere Laufzeitbibliothek einbindet.

Wenn du die SBOM aus Maven erzeugst, bleibt das Inventar nah an der Instanz, die die Abhängigkeiten tatsächlich auflöst. Die SBOM wird zu einem weiteren Build-Artefakt, neben dem Jar und den Testberichten.

Das macht den Workflow außerdem wiederholbar. Jedes Release, jeder Branch-Build und jeder CI-Lauf erzeugt dieselbe Art von Nachweis.

## Schritt für Schritt: SBOM erstellen und prüfen

### Schritt 1: Plugin zu pom.xml hinzufügen

Dies ist der Plugin-Block aus einem Spring-Boot-4-Projekt mit dem CycloneDX Maven Plugin:

```xml
<plugin>
    <groupId>org.cyclonedx</groupId>
    <artifactId>cyclonedx-maven-plugin</artifactId>
    <version>2.9.3</version>

    <executions>
        <execution>
            <id>generate-sbom</id>
            <phase>package</phase>
            <goals>
                <goal>makeAggregateBom</goal>
            </goals>
        </execution>
    </executions>

    <configuration>
        <outputFormat>json</outputFormat>
        <outputName>bom</outputName>
        <includeTestScope>false</includeTestScope>
    </configuration>
</plugin>
```

Einige Entscheidungen sind hier wichtig:

- **Plugin-Version festnageln.** Lasse `2.9.3` nicht schweben, wenn du reproduzierbare Ausgaben willst.
- **`makeAggregateBom` verwenden.** Es erstellt ein aggregiertes Inventar über Module hinweg und enthält aufgelöste Abhängigkeiten. `makeBom` ist auf das aktuelle Modul beschränkt.
- **An `package` binden.** Das Ziel läuft während des normalen `verify`-Lebenszyklus, den die meisten CI-Pipelines nutzen.
- **Test-Scope ausschließen.** Wenn du `includeTestScope` auf `false` setzt, bleiben reine Testbibliotheken aus dem ausgelieferten Inventar heraus. Aktiviere die Option, wenn deine Richtlinie auch Testabhängigkeiten verlangt.
- **Ein Format oder beide wählen.** JSON lässt sich leicht vergleichen und teilen. Manche Konsumenten bevorzugen XML.

### Schritt 2: Build ausführen

Vom Projektstamm aus:

```bash
mvn -B clean verify
```

`clean` entfernt alte Ausgaben, damit du niemals versehentlich eine veraltete SBOM veröffentlichst. Wenn der Build die Phase `package` erreicht, schreibt das Plugin:

```text
target/bom.json
```

Wenn die Datei fehlt, prüfe die Maven-Ausgabe auf die Plugin-Ausführung und bestätige, dass du den Abschnitt für Build-Plugins in dem Modul bearbeitet hast, das das Artefakt erzeugt.

### Schritt 3: SBOM prüfen und verifizieren

Bestätige zuerst, dass sich die Datei parsen lässt und Komponenten enthält:

```bash
python3 - <<'PY'
import json
data = json.load(open("target/bom.json", encoding="utf-8"))
assert data.get("bomFormat") == "CycloneDX"
components = data.get("components") or []
assert components, "No components found"
missing = [c for c in components if not c.get("name") or not c.get("version")]
assert not missing, f"{len(missing)} components missing name or version"
print(f"SBOM validated: {len(components)} components")
PY
```

Die Prüfung ist absichtlich kurz gehalten. Sie erkennt eine leere SBOM, ein falsches Format oder eine Komponente ohne die grundlegenden Felder für Name und Version, bevor die Datei ein anderes System erreicht.

Eine CycloneDX-JSON-SBOM ist ungefähr so aufgebaut:

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "version": 1,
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

Die echte Datei enthält viel mehr Metadaten und deutlich mehr Komponenten. Die Spec-Version hängt von deiner Plugin-Version ab; lies den Wert daher aus der erzeugten Datei ab, statt ihn anzunehmen.

Prüfe als Nächstes stichprobenartig eine Komponente, von der du weißt, dass sie in deiner Anwendung enthalten ist, darunter auch eine transitive Bibliothek. Wenn diese Komponente fehlt, prüfe Abhängigkeitsausschlüsse, optionale Abhängigkeiten und die Test-Scope-Einstellungen, bevor du dem Inventar vertraust.

### Schritt 4: SBOM mit dem Release speichern

Behandle die SBOM wie jedes andere Release-Artefakt:

1. Lade `target/bom.json` aus der CI hoch, damit sie an einen bestimmten Commit oder Release-Tag gebunden ist.
2. Bewahre das Jar und die SBOM aus demselben Build auf. Mische keine SBOM von letzter Woche mit dem heutigen Artefakt.
3. Gib dem Artefakt eine Aufbewahrungsfrist, die zu deiner Support-Richtlinie passt.
4. Signiere sie optional oder speichere ihre Prüfsumme, wenn dein Release-Prozess Integritätsnachweise verlangt.

Ein typischer GitHub-Actions-Schritt verwendet `actions/upload-artifact` mit `target/bom.json`. Den vollständigen Workflow beschreibe ich in [Spring-Boot-CI mit GitHub Actions, die eine SBOM veröffentlicht](/de/blog/spring-boot-github-actions-sbom).

### Schritt 5: Die SBOM an einen Ort senden, der weiter überwacht

Eine SBOM in einer Zip-Datei sagt dir nicht, wenn eine neue Sicherheitsmeldung eine Komponente betrifft. Wenn du die SBOM in eine Plattform wie OWASP Dependency-Track importierst, wird aus dem statischen Inventar etwas, das über die Zeit überwacht wird.

Der Upload kann zunächst ein manueller Schritt in der UI sein. Für eine wiederholbare Pipeline nutze die Dependency-Track-API. Die vollständige Anfrage steht in [So lädst du eine SBOM in OWASP Dependency-Track hoch](/de/blog/upload-sbom-owasp-dependency-track).

## Was diese SBOM abdeckt und was nicht

Das Plugin inventarisiert Maven-Abhängigkeiten, die für das Projekt aufgelöst werden. Das ist wertvoll, hat aber Grenzen:

- **Reine Testbibliotheken sind ausgeschlossen**, wenn `includeTestScope` auf `false` steht.
- **Zur Laufzeit hinzugefügte oder nicht verwaltete Dateien** werden nicht automatisch erkannt.
- **Container-Basisimages, Betriebssystem-Pakete und native Binärdateien** benötigen ein eigenes Inventar.
- **Erreichbarkeit und Ausnutzbarkeit werden nicht bewertet.** Eine verwundbare Bibliothek in der SBOM braucht trotzdem eine Entwicklerin oder einen Entwickler, der prüft, ob der betroffene Code vorhanden und in Verwendung ist.

Darum ist eine SBOM ein Nachweis, kein Urteil. Eine Gegenüberstellung findest du in [SBOM vs. Schwachstellenscan](/de/blog/sbom-vs-vulnerability-scan).

## Eine kurze Checkliste zur Fehlersuche

- **Keine SBOM erscheint:** Prüfe, ob das Plugin innerhalb von `<build><plugins>` steht, die Phase `package` ist und du `verify` oder `package` ausgeführt hast.
- **Komponenten fehlen:** Prüfe Ausschlüsse im Abhängigkeitsbaum mit `mvn dependency:tree`.
- **Der Build ist langsam:** Das aggregierte Ziel löst Abhängigkeiten auf; diese Kosten gehören in die CI. Halte die Plugin-Version fest.
- **Die JSON-Ausgabe hat sich unerwartet geändert:** Vergleiche `specVersion` und Plugin-Version zwischen Builds. Ein Upgrade des Plugins kann die SBOM-Ausgabe ändern.

## Nächste Schritte

- [SBOM in OWASP Dependency-Track hochladen](/de/blog/upload-sbom-owasp-dependency-track)
- [Den vollständigen Workflow von der SBOM zur Reaktion auf Schwachstellen ansehen](/de/blog/from-sbom-to-vulnerability-response)
- [CycloneDX vs. SPDX vergleichen](/de/blog/cyclonedx-vs-spdx)
- [Themenhub SBOM und Sicherheit der Software-Lieferkette durchsuchen](/de/topics/sbom)

Für fokussierte Unterstützung bei der Umsetzung dieses Workflows lesen Sie [Beratung](/de/consulting).

## Referenzen

- [CycloneDX Maven Plugin](https://github.com/CycloneDX/cyclonedx-maven-plugin)
- [CycloneDX-Spezifikation](https://cyclonedx.org/specification/overview/)
- [Einführung in den Maven-Build-Lebenszyklus](https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html)
