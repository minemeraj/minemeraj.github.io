---
title: "Spring Boot 2.7 Support Ende: Ein realistischer Pfad zu 3.5 und 4.x"
meta_title: "Spring Boot 2.7 Support Ende: Stufenplan bis 4.x"
description: "Spring Boot 2.7 Support Ende: OSS-Support endete am 2023-06-30. Verifizierte Daten und ein Stufenpfad über 3.0 und 3.5 zu 4.x."
date: 2026-12-25T07:00:00Z
updated: 2026-12-25T07:00:00Z
image: "/images/de/tutorial-spring-boot-2-7-eol.svg"
categories: ["Java & Spring Boot"]
author: "Shahriar Robbani"
tags: ["spring-boot", "spring-boot-2.7", "migration", "security"]
keywords:
  - "spring boot 2.7 support ende"
  - "spring boot 2.7 end of life"
  - "spring boot 2.7 auf 4 migrieren"
  - "spring boot 3.0 migration"
  - "spring boot 4 migrationspfad"
draft: false
faqs:
  - question: "Wann erreichte Spring Boot 2.7 das End of Life?"
    answer: "Der Open-Source-Support für Spring Boot 2.7 endete am 2023-06-30, laut den veröffentlichten Support-Daten von Spring. Der letzte OSS-Patch war 2.7.18 und erschien im November 2023. Kommerziellen Support für 2.7.x nennt Spring bis 2029-06-30."
  - question: "Kann ein Team direkt von Spring Boot 2.7 auf 4.x springen?"
    answer: "Bei einer kleinen Anwendung kann das gelingen. Der Sprung bündelt jedoch Änderungen an Java 17, Jakarta EE, Spring Framework 7, Spring Security 7, Hibernate 7 und Jackson 3 in einem Release. Eine Basis auf 3.0.x und danach 3.5.x trennt die Fehlerbilder, sodass jedes einzeln testbar ist."
  - question: "Ist Spring Boot 3.5 noch kostenlos unterstützt?"
    answer: "Nein. Der OSS-Support für Spring Boot 3.5 endete am 2026-06-30. Nutzen Sie 3.5.16 als Migrationsbasis, nicht als langfristiges OSS-Ziel. Kommerziellen Support für 3.5.x nennt Spring bis 2032-06-30."
  - question: "Welche Java-Version sollten wir für Spring Boot 4 wählen?"
    answer: "Spring Boot 4 benötigt Java 17 oder neuer. Die Systemanforderungen von Spring für 4.1 und 4.2 nennen Kompatibilität bis Java 27. Java 21 ist eine sinnvolle LTS-Basis, wenn Ihre Bibliotheken sie unterstützen; Java 25 wird von Spring Boot 3.5 und den späteren 4.x-Linien unterstützt."
  - question: "Welche Spring-Boot-Version sollte im Dezember 2026 das Produktionsziel sein?"
    answer: "Wählen Sie 4.1.x oder 4.2.x. Der OSS-Support für Spring Boot 4.0 endet am 2026-12-31, während 4.1.x bis 2027-07-31 und 4.2.x bis 2027-12-31 läuft. Behandeln Sie 4.0 als Gate auf dem Weg zu einer dieser Linien."
---

> **TL;DR:** Der OSS-Support für Spring Boot 2.7 endete am 2023-06-30; der letzte Open-Source-Patch war 2.7.18. Ein direkter Sprung auf 4.x bündelt Breaking Changes an Java, Jakarta EE, Spring Security, Hibernate und Jackson in einem Release. Gehen Sie in Stufen vor: 2.7.18, Basis 3.0.x, 3.5.x, Gate 4.0.x und danach 4.1.x oder 4.2.x als Produktionsziel.

Das Spring Boot 2.7 Support Ende ist bereits Geschichte: Die Linie liegt seit dem 30. Juni 2023 außerhalb des OSS-Supports, und auch jede 3.x-Linie hat ihr OSS-Supportende überschritten. Teams auf 2.7 betreiben ihre Anwendungen weiter, erhalten vom Open-Source-Projekt aber keine Wartungspatches mehr.

Wirkt der Sprung auf Spring Boot 3 oder 4 zu groß, verkleinert Warten ihn nicht; die Reihenfolge der Migration liegt bei Ihnen. Dieser Leitfaden stützt sich auf veröffentlichte Support-Daten, Migrationsleitfäden und Systemanforderungen von Spring, geprüft am 2026-12-25, und beschreibt einen Stufenpfad von 2.7 zu einer unterstützten 4.x-Linie. Die Snippets stammen aus der offiziellen Dokumentation und wurden nicht ausgeführt.

## Spring Boot 2.7 Support Ende: verifizierter Support-Status

Der OSS-Support für Spring Boot 2.7 endete am 2023-06-30. Der letzte OSS-Patch 2.7.18 erschien am 23. November 2023. Die [Release-Ankündigung](https://spring.io/blog/2023/11/23/spring-boot-2-7-18-available-now) bezeichnet ihn als Ende des Open-Source-Supports für Spring Boot 2.x und verweist für Teams, die noch nicht upgraden können, auf kommerziellen Support.

| Generation | Letzter OSS-Patch | OSS-Support endete | Kommerzieller Support endet |
| --- | --- | --- | --- |
| 2.7.x | 2.7.18 | 2023-06-30 | 2029-06-30 |
| 3.5.x | 3.5.16 | 2026-06-30 | 2032-06-30 |
| 4.0.x | 4.0.11 | 2026-12-31 | 2027-12-31 |
| 4.1.x | 4.1.4 | 2027-07-31 | 2028-07-31 |
| 4.2.x | 4.2.1 | 2027-12-31 | 2028-12-31 |

Quelle: Generationsdaten von Spring Boot unter [api.spring.io](https://api.spring.io/projects/spring-boot/generations), verlinkt von der [Support-Seite von Spring Boot](https://spring.io/projects/spring-boot#support), Stand 2026-12-25. Die Daten sind die veröffentlichten Support-Daten von Spring; prüfen Sie sie vor der Budgetplanung erneut.

- Die Linien 3.0 bis 3.4 liegen ebenfalls außerhalb des OSS-Supports; keine 3.x-Version ist ein kostenloses Langfristziel.
- Der OSS-Support für Spring Boot 4.0.x endet am 2026-12-31, sechs Tage nach diesem Datenstand. 4.0 ist ein Gate, kein Endziel.
- Kommerziellen Support verkauft Spring (Broadcom) zu eigenen Bedingungen. Diese Seite bietet ihn nicht an, und er verringert den Migrationsaufwand nicht.
- Nach der Support-Richtlinie von Spring können Drittanbieter-Bibliotheken kürzer unterstützt werden als die genutzte Spring-Boot-Linie.

## Warum der direkte Sprung von 2.7 auf 4.x riskant ist

Ein direkter Sprung von 2.7 auf 4.x überspringt zwei große Spring-Generationen auf einmal. Zusammen genommen nehmen sie Ihnen das Signal, das Sie bei einem fehlgeschlagenen Test brauchen.

| Bereich | Basis 2.7.18 | Basis 4.x | Wesentliche Änderung |
| --- | --- | --- | --- |
| Java | Java 8+; unterstützt bis Java 21 | Java 17+; 4.1 und 4.2 nennen bis Java 27 | Laufzeit, Images, Agents, Bibliotheken |
| EE-Plattform | `javax.*`; Servlet-4.0-Container | `jakarta.*`; Jakarta EE 11, Servlet 6.1 | Imports, Koordinaten, Container |
| Spring Framework | 5.3.31 | 7.x; 4.2 benötigt 7.1.0 | Entfernte APIs, neue Standardwerte |
| Spring Security | 5.7.11 | 7.x | Adapter entfernt, neue Matcher, Lambda-DSL |
| Persistenz | Hibernate 5.6.15 | Hibernate 7.2 | Group ID, IDs, Abfrageverhalten |
| JSON | Jackson 2.13 | Jackson 3.0 | `tools.jackson`, Mapper, Customizer |
| Build und Tests | `spring.factories`; `@MockBean`, `@SpyBean` | `AutoConfiguration.imports`; `@MockitoBean`, `@MockitoSpyBean` | Starter, Tests, MockMvc-Setup |

- **Die Diagnose verwischt.** Ein Fehler kann aus JDK, Jakarta, Security, Hibernate oder Jackson kommen; jede Korrektur legt die nächste Schicht frei.
- **Entfernte Funktionen zeigen sich spät.** Spring Boot 4.0 entfernt unter anderem Undertow, die Spock-Integration, eingebettete Launch-Skripte sowie die direkte Spring-Session-Unterstützung für Hazelcast und MongoDB.
- **Das Review wird zu groß.** Ein Pull Request mit Änderungen an Build, Imports, Security, JPA, JSON und Tests lässt sich kaum sicher freigeben.
- **Ein Rollback wird teuer.** Je weiter der Branch auseinanderläuft, desto schwerer fällt die Rückkehr zu 2.7.18.

## Ein realistischer Stufenpfad von 2.7 auf 4.x

Die Reihenfolge trennt Breaking Changes nach Generationen und folgt den Migrationsleitfäden von Spring sowie der Empfehlung, in Phasen zu upgraden.

```mermaid
flowchart TD
  A["Start: Spring Boot 2.7.x"] --> B["Schritt 1: Basis 2.7.18, Bestand an javax-Imports, Security-Konfiguration, JPA-Abfragen und Tests erfassen"]
  B --> C["Schritt 2: Basis 3.0.x auf Java 17 oder 21, jakarta-Imports, Security 6, Hibernate 6.1"]
  C --> D{"Build, Tests und Staging bestehen?"}
  D -->|"Nein"| E["Im Branch korrigieren, Artefakt 2.7.18 deploybar halten"]
  E --> C
  D -->|"Ja"| F["Schritt 3: neuestes 3.5.x, Deprecations entfernen, Tests prüfen"]
  F --> G["Schritt 4: Gate 4.0.x, modulare Starter, Jackson 3, Security 7, Tests"]
  G --> H{"Bestehen alle Gates?"}
  H -->|"Nein"| I["Korrigieren oder zurückrollen, OSS-Support für 4.0 endet am 2026-12-31"]
  I --> G
  H -->|"Ja"| J["Schritt 5: Produktionsziel 4.1.x oder 4.2.x"]
  J --> K["Canary-Release und Monitoring nach der Freigabe"]
```

### Schritt 1: Eine Basis auf 2.7.18 einfrieren

Betreiben Sie 2.7.18 in Produktion, bestätigen Sie einen reproduzierbaren Build und halten Sie einen grünen Testlauf fest. Erfassen Sie `javax.*`-Imports, Security-Konfiguration, JPA-Abfragen, Jackson-Anpassungen, externe Container und nicht von Spring Boot verwaltete Bibliotheken. Der Bestand bestimmt den Umfang aller weiteren Stufen.

### Schritt 2: Die 3.0.x-Basis starten

Setzen Sie das Parent auf 3.0.x (3.0.13 war der letzte OSS-Patch), kompilieren Sie mit Java 17 oder 21 und ändern Sie `javax`-Imports in `jakarta`. Fügen Sie `spring-boot-properties-migrator` zur Laufzeit hinzu, um umbenannte Properties zu finden, und entfernen Sie ihn danach. Ersetzen Sie `WebSecurityConfigurerAdapter` durch eine `SecurityFilterChain`-Bean und testen Sie Hibernate-6.1-Abfragen, ID-Erzeugung und Schema-Validierung gegen Ihre Datenbank. Der [Spring Boot 3.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide) ist die Referenz.

### Schritt 3: Auf 3.5.x stabilisieren

Wechseln Sie auf 3.5.16, entfernen Sie den Migrator, beseitigen Sie Deprecation-Warnungen und ergänzen Sie Regressionstests. Der Migrationsleitfaden für 4.0 startet mit dem neuesten 3.5.x, weil 4.0 die dort veralteten APIs entfernt. Behandeln Sie 3.5.x als Stabilisierungspunkt; der OSS-Support endete am 2026-06-30.

### Schritt 4: Das 4.0.x-Gate bestehen

Arbeiten Sie den [Spring Boot 4.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide) ab: modulare Starter, Jackson 3, Spring Security 7, neue Test-Annotationen und Jakarta EE 11. Die [Checkliste für die Migration auf Spring Boot 4](/de/blog/spring-boot-4-migration-checklist) nennt die konkreten Änderungen. Planen Sie die nächste Linie jetzt ein; der OSS-Support für 4.0.x endet am 2026-12-31.

### Schritt 5: Auf 4.1.x oder 4.2.x landen

Zielen Sie auf 4.1.x oder 4.2.x; ihr OSS-Support endet am 2027-07-31 und am 2027-12-31. Halten Sie das 3.5.x-Artefakt deploybar, bis die neue Linie einen Canary besteht. Spring Boot 4.2 stuft `RestTemplate` und `TestRestTemplate` zugunsten von `RestClient` und `RestTestClient` als veraltet ein; schreiben Sie neuen Client-Code mit den neueren APIs.

Das rewrite-spring-Modul von OpenRewrite veröffentlicht ein Upgrade-Rezept pro Version, von `org.openrewrite.java.spring.boot3.UpgradeSpringBoot_3_0` über `UpgradeSpringBoot_3_5` bis `org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0`. Die Rezepte bearbeiten Build-Dateien und bekannte Code-Muster, kein Laufzeitverhalten; der [OpenRewrite- und KI-Workflow](/de/blog/openrewrite-ai-spring-boot-upgrade) behandelt Dry-Run und Review.

## Java 17, 21 oder 25 und die Code-Änderungen je Stufe

Behandeln Sie jede Änderung in der Stufe, in der sie auftritt.

### Die Java-Basis bewusst wählen

- 2.7.18 benötigt Java 8 und unterstützt bis Java 21; 3.0.13 benötigt Java 17 und unterstützt bis Java 21.
- 3.5.16 benötigt Java 17 und unterstützt bis Java 25; 4.0 bis 4.2 benötigen Java 17 und nennen Kompatibilität bis Java 27.

Java 21 ist eine pragmatische Basis für 3.0, weil 3.0.13 es unterstützt und ein weiterer JDK-Wechsel bei 3.5 oder 4.x entfällt. Java 25 passt für Teams, die über 3.5.16 zu 4.x gehen. Wenn Sie noch Java 11 nutzen, heben Sie 2.7.18 zuerst auf JDK 17 oder 21; 2.7.18 unterstützt beide, und JDK-Probleme bleiben von Jakarta-Problemen getrennt.

### javax mit den Koordinaten auf jakarta umstellen

Spring Boot 3.0 nutzt Jakarta EE 10 (Servlet 6.0, JPA 3.1), Spring Boot 4.0 Jakarta EE 11 und Servlet 6.1. Jakarta-EE-Pakete wechseln von `javax.*` zu `jakarta.*`, und auch die Koordinaten ändern sich: Aus `javax.servlet:javax.servlet-api` wird `jakarta.servlet:jakarta.servlet-api`. JDK-Pakete wie `javax.sql` und `javax.crypto` sind keine Jakarta-EE-Pakete und bleiben unverändert. Der [Spring Boot 3.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide) verweist auf das javax-to-jakarta-Rezept von OpenRewrite und IDE-Migrationswerkzeuge; alte Java-EE-Abhängigkeiten können transitiv eintreffen. Bibliotheken, die `javax.servlet`- oder `javax.persistence`-Typen exportieren, benötigen ein Jakarta-kompatibles Release, bevor der 3.0-Build kompiliert.

```xml
<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>3.0.13</version>
  <relativePath/>
</parent>

<properties>
  <java.version>17</java.version>
</properties>
```

Minimale Maven-Basis für 3.0.x mit dem letzten OSS-Patch und Java 17. Setzen Sie `java.version` auf 21 für eine LTS-Basis.

### Spring Security auf Komponentenkonfiguration umstellen

Spring Boot 2.7.18 verwaltet Spring Security 5.7.11, Spring Boot 3.0 Security 6.0 und Spring Boot 4.0 Security 7.0. Security 6 entfernt `WebSecurityConfigurerAdapter`; die Konfiguration wird zur `SecurityFilterChain`-Bean mit `authorizeHttpRequests` und `requestMatchers`. Kompilieren Sie mit `-parameters`, wenn Method-Security-Annotationen Parameternamen nutzen. Security 6.5, das letzte 6.x-Release, ergänzt Vorbereitungsschritte für 7.0.

```java
@Bean
public SecurityFilterChain web(HttpSecurity http) throws Exception {
    http
        .authorizeHttpRequests((authorize) -> authorize
            .requestMatchers("/endpoint").hasAuthority("USER")
            .anyRequest().authenticated()
        );
    return http.build();
}
```

Aus der Spring-Security-Referenz. Prüfen Sie jede Pfadregel, CSRF-Einstellung, Login-Flow und Resource-Server-Regel gegen Ihre Tests, auch Regeln, die nur im entfernten Adapter existierten.

### Persistenz mit Hibernate 6 und 7 validieren

Spring Boot 3.0 nutzt Hibernate 6.1 und die Group ID `org.hibernate.orm`; `spring.jpa.hibernate.use-new-id-generator-mappings` entfällt. Spring Boot 4.0 nutzt Hibernate 7.2 und ersetzt `hibernate-jpamodelgen` durch `hibernate-processor`. Die Kompilierung erkennt einen Teil davon; Abfrageverhalten, ID-Erzeugung und Schema-Validierung zeigen sich erst gegen eine Datenbank. Führen Sie Repository-, JPQL-, Native-Query- und Migrationstests gegen Ihre Produktionsdatenbanken aus.

### Für die APIs von Spring Boot 4 vorbereiten

Spring Boot 4.0 modularisiert die Codebasis: Module heißen `spring-boot-<technology>`, Starter `spring-boot-starter-<technology>`; `spring-boot-starter-webmvc` ersetzt `spring-boot-starter-web`. Jackson 3 wird bevorzugte JSON-Bibliothek (`tools.jackson`-Pakete; Annotationen bleiben unter `com.fasterxml.jackson.annotation`), `spring-boot-jackson2` ist nur eine veraltete Brücke. In Tests ersetzen `@MockitoBean` und `@MockitoSpyBean` die entfernten `@MockBean` und `@SpyBean`; `@SpringBootTest` liefert nicht mehr automatisch `MockMvc` oder `TestRestTemplate`. Die [Checkliste für die Migration auf Spring Boot 4](/de/blog/spring-boot-4-migration-checklist) behandelt die Details.

## Gates, Umfang und Risikotreiber

Jede Stufe endet mit einer Frage: Besteht das deploybare Artefakt diese Gates? Halten Sie das Ergebnis je Stufe fest; Nachweise machen aus einem Upgrade-Branch eine Release-Entscheidung.

1. **Build- und Abhängigkeits-Gate.** Ein sauberer Build besteht mit dem gewählten JDK; Boot-BOM, Build-Plugins und nicht verwaltete Abhängigkeiten passen zusammen. Prüfen Sie Dependency Convergence und Schwachstellen-Scans, statt sie nur zu erzeugen.
2. **Konfigurations-Gate.** Der Start zeigt keine Diagnosen des Properties-Migrators, der Migrator fehlt in den Release-Abhängigkeiten, und Staging startet mit echten Konfigurationsquellen.
3. **Security-Gate.** Pfadregeln, Method Security, CSRF, Sessions sowie OAuth2- oder SAML-Flows bestehen automatisierte Tests und ein manuelles Diff-Review.
4. **Daten-Gate.** Schema-Validierung, Migrationen und repräsentative Abfragen bestehen auf produktionsnahen Datenbanken, und die ID-Erzeugung verhält sich wie erwartet.
5. **Laufzeit-Gate.** Health, Readiness, Logs, Metriken und Traces stimmen im Staging; ein Canary beobachtet Fehlerrate und Latenz vor dem Rollout.
6. **Nachweis- und Rollback-Gate.** Der Release-Datensatz enthält Testberichte, den freigegebenen Diff, Ergebnisse der Abhängigkeits- und Schwachstellen-Scans sowie das zuvor unterstützte Artefakt als deploybaren Rollback.

Für SBOM- und Schwachstellendaten in Release-Nachweisen zeigt die [CRA-Readiness-Demo](/de/blog/cra-vulnerability-readiness-demo) einen reproduzierbaren CycloneDX- und OSV-Scanner-Workflow.

Bemessen Sie den Migrationsumfang an Risikotreibern statt an der Zeilenzahl:

- Wie breit `javax.*` in Ihrem Code und in Bibliotheken von Drittanbietern vorkommt.
- Eigene Security-Konfiguration: mehrere Filter Chains, Method Security, OAuth2, SAML oder Sessions.
- Komplexe Persistenz: Native SQL, eigene Typen, Second-Level-Cache, mehrere Datenbanken, generierte IDs.
- Abhängigkeiten außerhalb der Boot-Verwaltung, etwa ein Spring-Cloud-Release-Train; suchen Sie zuerst eine kompatible Version.
- Deployment: Smart Containers, eingebettetes Undertow, WAR auf externem Tomcat, GraalVM-Native-Images oder Java-Agents.
- Testbestand: Wie viele Tests starten einen Spring-Kontext, und wie lange läuft die Suite?

Teams, die nicht sofort migrieren können, sollten den kommerziellen Support von Spring direkt prüfen. Die aktuellen Daten nennen für 2.7.x Support bis 2029-06-30 und für 3.5.x bis 2032-06-30. Dieser Support kommt von Spring (Broadcom) zu eigenen Bedingungen; diese Seite bietet ihn nicht an, und er kauft Zeit, nicht einen kleineren Umstieg.

Brauchen Sie Unterstützung beim Zuschnitt der Stufen, bei der Prüfung eines Upgrade-Plans oder beim Aufbau der Release-Gates für einen Bestand auf 2.7 oder frühen 3.x, steht [Beratung zu Spring Boot und Java](/de/consulting) bereit.

## Referenzen

- [Spring-Boot-Projektseite zu Support](https://spring.io/projects/spring-boot#support) und [Spring-Boot-Generations-API](https://api.spring.io/projects/spring-boot/generations), Spring, Datenstand 2026-12-25; alle Online-Quellen abgerufen am 2026-12-25.
- [Spring Boot 2.7.18 available now](https://spring.io/blog/2023/11/23/spring-boot-2-7-18-available-now), Spring Blog, 2023-11-23.
- [Spring Boot 3.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide), [Spring Boot 4.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide), [Spring Boot 3.5 Release Notes](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.5-Release-Notes) und [Spring Boot 4.0 Release Notes](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Release-Notes), spring-projects/spring-boot Wiki.
- Systemanforderungen von Spring Boot: [2.7.18](https://docs.spring.io/spring-boot/docs/2.7.18/reference/html/getting-started.html), [3.0.13](https://docs.spring.io/spring-boot/docs/3.0.13/reference/html/getting-started.html), [3.5](https://docs.spring.io/spring-boot/3.5/system-requirements.html), [4.0](https://docs.spring.io/spring-boot/4.0/system-requirements.html), [4.1](https://docs.spring.io/spring-boot/4.1/system-requirements.html), [4.2](https://docs.spring.io/spring-boot/4.2/system-requirements.html).
- Release-Beiträge: [Spring Boot 3.5.0](https://spring.io/blog/2025/05/22/spring-boot-3-5-0-available-now), [4.0.0](https://spring.io/blog/2025/11/20/spring-boot-4-0-0-available-now), [4.1.0](https://spring.io/blog/2026/06/10/spring-boot-4), [4.2.0](https://spring.io/blog/2026/11/19/spring-boot-4-2-0-available-now), Spring Blog.
- [Spring Security 6 Migration](https://docs.spring.io/spring-security/reference/6.5/migration/index.html), [Spring Security 7 Migration](https://docs.spring.io/spring-security/reference/7.0/migration/index.html) und [Authorize HTTP Requests](https://docs.spring.io/spring-security/reference/6.5/servlet/authorization/authorize-http-requests.html), Spring-Security-Referenz.
- [Hibernate ORM 6.1 Migration Guide](https://docs.jboss.org/hibernate/orm/6.1/migration-guide/migration-guide.html), verlinkt im Spring Boot 3.0 Migration Guide.
- [OpenRewrite rewrite-spring Rezepte](https://github.com/openrewrite/rewrite-spring#spring-boot-upgrade-recipes), OpenRewrite auf GitHub.
- [Support-Richtlinie von Spring](https://spring.io/support-policy), Spring, und [Updates to Spring Support Policy](https://spring.io/blog/2025/02/13/support-policy-updates), Spring Blog, 2025-02-13.
