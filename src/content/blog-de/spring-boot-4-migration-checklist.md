---
title: "Spring Boot 3.5 auf 4 migrieren: Checkliste für Produktions-Upgrades"
meta_title: "Spring Boot 4 Migration Guide: 3.5 auf 4 migrieren"
description: "Verifizierter Spring Boot 4 Migration Guide: 3.5 auf 4 migrieren mit Java-Basis, modularen Startern, Jackson 3, Tests, Property Migrator und Release-Gates."
date: 2026-12-25T07:00:00Z
updated: 2026-12-25T07:00:00Z
image: "/images/de/tutorial-spring-boot-4-migration.svg"
categories: ["Java & Spring Boot"]
author: "Shahriar Robbani"
tags: ["spring-boot", "spring-boot-4", "migration", "java"]
keywords:
  - "spring boot 3.5 auf 4 migrieren"
  - "spring boot 4 migration guide"
  - "spring boot 4 breaking changes"
  - "spring boot 4 jackson 3"
  - "spring boot 4 mockitobean"
draft: false
faqs:
  - question: "Welche Java-Version benötigt Spring Boot 4?"
    answer: "Spring Boot 4 benötigt Java 17 oder neuer, und der Migrationsleitfaden empfiehlt die neueste LTS-Version. Die Systemanforderungen von Spring Boot 4.2 nennen Kompatibilität bis Java 27. GraalVM-Native-Images benötigen GraalVM 25 oder neuer."
  - question: "Ist Jackson 2 in Spring Boot 4 weiterhin unterstützt?"
    answer: "Jackson 3 ist die bevorzugte JSON-Bibliothek in Spring Boot 4, und das Dependency Management für Jackson 2 bleibt für Bibliotheken erhalten, die es benötigen. Das Modul spring-boot-jackson2 ist eine veraltete Übergangslösung und kein langfristiges Ziel; planen Sie die Migration auf Jackson 3."
  - question: "Wurde JUnit 4 in Spring Boot 4 entfernt?"
    answer: "Nein. Die Testdokumentation von Spring Boot 4.1 nennt die JUnit-Vintage-Engine als Weg, JUnit-4-Tests auszuführen; JUnit selbst bezeichnet sie als temporäre Migrationshilfe. Neue und migrierte Tests sollten JUnit Jupiter verwenden."
  - question: "Was ersetzt @MockBean und @SpyBean in Spring Boot 4?"
    answer: "Verwenden Sie @MockitoBean und @MockitoSpyBean aus Spring Framework. Sie funktionieren auf Feldern von Testklassen, aber nicht in @Configuration-Klassen. Für gemeinsame Mocks deklarieren Sie die Annotationen an der Testklasse oder an einer eigenen zusammengesetzten Annotation."
  - question: "Muss ich Spring Boot 3.5 sofort verlassen?"
    answer: "Der OSS-Support für Spring Boot 3.5 endete am 2026-06-30; die Linie erhält keine kostenlosen OSS-Wartungsreleases mehr. Der OSS-Support für Spring Boot 4.0 endet am 2026-12-31. Deshalb ist 4.1.x oder 4.2.x das bessere Ziel für ein längeres Support-Fenster."
---

> **TL;DR:** Dieser Spring Boot 4 Migration Guide beschreibt den Wechsel von 3.5 auf 4.x in einer Reihenfolge, die einen Produktionsservice wiederherstellbar hält. Beginnen Sie mit dem neuesten 3.5.x-Release, setzen Sie Java 17 als Basis, wechseln Sie auf modulare Starter, migrieren Sie Jackson 3 und die Test-Annotationen und bestehen Sie danach Build-, Serialisierungs- und Staging-Gates. Der OSS-Support für Spring Boot 3.5 endete am 2026-06-30; behandeln Sie das Upgrade daher als geplante Wartungsarbeit.

Wer Spring Boot 3.5 auf 4 migrieren will, wechselt die Generation: Spring Framework 7, Jakarta EE 11, Jackson 3 und eine modulare Codebasis. Die meisten Anwendungen lassen sich mit Anpassungen an Abhängigkeiten, Package-Imports und Tests umstellen. Der Aufwand wächst, wenn Sie eigene Starter pflegen, verwaltete Abhängigkeiten überschreiben oder entfernte Funktionen nutzen.

Dieser Leitfaden stützt sich auf den offiziellen Migrationsleitfaden für Spring Boot 4.0, die Release Notes, die Referenzdokumentation und die Projekt-Supportseite, geprüft am 2026-12-25. Versionsabhängige Snippets stammen aus diesen Quellen und müssen im Projekt validiert werden. Eine Java- oder Maven-Toolchain stand hier nicht zur Verfügung, um sie auszuführen.

## Was Spring Boot 4 für eine 3.5-Anwendung ändert

Spring Boot 4.0 ist das erste Release auf Basis von Spring Framework 7 und Jakarta EE 11. Es benötigt Java 17 oder neuer, hält Jackson 2 nur als Kompatibilitätspfad vor und ersetzt das monolithische Auto-Configuration-Jar durch fokussierte Module. Die Basis steht im [Spring Boot 4.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide) und auf der Seite [System Requirements](https://docs.spring.io/spring-boot/system-requirements.html).

| Anforderung | Basis für Spring Boot 4.x |
| --- | --- |
| Java | Mindestens 17; neueste LTS empfohlen; die Dokumentation für 4.2 nennt Kompatibilität bis Java 27 |
| Spring Framework | 7.x; Spring Boot 4.2 benötigt Spring Framework 7.1.0 oder neuer |
| Build-Werkzeuge | Maven 3.6.3 oder neuer; Gradle 8.14 oder neuer beziehungsweise Gradle 9.x |
| Servlet-Container | Servlet-6.1-Basis; eingebettetes Tomcat 11.0.x oder Jetty 12.1.x |
| GraalVM-Native-Image | GraalVM 25 oder neuer mit Native Build Tools 1.1.18 oder neuer |

Der Support-Status bestimmt, wie viel Zeit das Upgrade gewinnt. Die Daten unten stammen von der [Spring-Boot-Projektseite zu Support](https://spring.io/projects/spring-boot#support), Stand 2026-12-25.

| Generation | Letztes OSS-Release | OSS-Support endet |
| --- | --- | --- |
| 2.7.x | 2.7.18 | 2023-06-30 |
| 3.5.x | 3.5.16 | 2026-06-30 |
| 4.0.x | 4.0.11 | 2026-12-31 |
| 4.1.x | 4.1.4 | 2027-07-31 |
| 4.2.x | 4.2.1 | 2027-12-31 |

Daraus folgen zwei Punkte. Eine Anwendung auf 3.5 liegt bereits außerhalb des OSS-Supports. Das Ziel 4.0 läuft nur wenige Tage nach diesem Artikel ab; planen Sie für Produktionssysteme daher 4.1.x oder 4.2.x ein. Wenn Sie noch auf 2.7 sind, lesen Sie zuerst [Spring Boot 2.7: Ende des OSS-Supports](/de/blog/spring-boot-2-7-end-of-oss-support) und gehen Sie über eine unterstützte 3.x-Basis, bevor Sie 4.x angehen.

## Spring Boot 4 Migration Guide: die Reihenfolge des Upgrades

Der offizielle Migrationsleitfaden und der Blogbeitrag des Spring-Teams zur Modularisierung beschreiben eine Reihenfolge. Halten Sie sich daran, damit jeder Fehler eine klare Ursache hat.

```mermaid
flowchart TD
  A["Upgrade to latest 3.5.x and remove deprecated API calls"] --> B["Set Java 17+ and Spring Framework 7 baseline"]
  B --> C["Review managed and unmanaged dependencies"]
  C --> D["Switch to modular starters and test starters"]
  D --> E["Add properties migrator and fix configuration"]
  E --> F["Migrate Jackson 2 code and settings to Jackson 3"]
  F --> G["Update tests for MockitoBean, MockMvc and REST clients"]
  G --> H["Run full build and test gates"]
  H --> I{"All gates pass?"}
  I -->|"No"| J["Fix defects or roll back the branch"]
  J --> H
  I -->|"Yes"| K["Remove properties migrator"]
  K --> L["Canary release and monitor"]
  L --> M["Move to latest 4.x maintenance release"]
```

### 1. Auf dem neuesten 3.5.x-Release vorbereiten

Aktualisieren Sie zuerst auf den neuesten 3.5.x-Patch. Er baut gegen die aktuellsten Abhängigkeiten dieser Linie und zeigt Deprecation-Warnungen, bevor die APIs verschwinden. Entfernen Sie Aufrufe von Methoden, die in 3.x veraltet waren, denn Spring Boot 4 entfernt sie. Vergleichen Sie die verwalteten Abhängigkeiten von 3.5.x mit denen von 4.0.x, wenn Sie Versionen überschreiben.

### 2. Java- und Framework-Basis setzen

Installieren und bauen Sie mit Java 17 oder neuer, bevor Sie die Spring-Boot-Version ändern. Der Migrationsleitfaden empfiehlt die neueste LTS-Version; Spring Boot 4.0.0 führte erstklassige Unterstützung für Java 25 ein und behielt die Kompatibilität mit Java 17. Wenn Sie Abhängigkeiten direkt verwalten, wechseln Sie auf Spring Framework 7.x, Jakarta EE 11 und eine Servlet-6.1-Laufzeit. Undertow wird in Spring Boot 4 nicht unterstützt.

### 3. Auf modulare Starter wechseln

Spring Boot 4 benennt Module als `spring-boot-<technology>` und Starter als `spring-boot-starter-<technology>`. Mehrere Starter wurden umbenannt oder ergänzt. Häufige Wechsel sind `spring-boot-starter-web` zu `spring-boot-starter-webmvc` und `spring-boot-starter-aop` zu `spring-boot-starter-aspectj`. Flyway und Liquibase benötigen jetzt `spring-boot-starter-flyway` oder `spring-boot-starter-liquibase`, statt sich nur auf das Drittanbieter-Jar zu verlassen.

Fügen Sie für jede getestete Technologie den passenden Test-Starter hinzu. Test-Starter bringen `spring-boot-starter-test` transitiv mit; der offizielle Hinweis lautet daher, die Test-Starter für die getesteten Module aufzuführen. Der Spring-Blog zeigt dieses Vorher und Nachher für eine Webanwendung:

```xml
<!-- Before: Spring Boot 3 style -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security</artifactId>
</dependency>
<dependency>
  <groupId>org.flywaydb</groupId>
  <artifactId>flyway-core</artifactId>
</dependency>

<!-- After: Spring Boot 4 style -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-flyway</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-webmvc-test</artifactId>
  <scope>test</scope>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security-test</artifactId>
  <scope>test</scope>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-flyway-test</artifactId>
  <scope>test</scope>
</dependency>
```

Wenn der Wechsel für ein Release zu groß ist, behält Spring Boot 4 klassische Starter bei: `spring-boot-starter-classic` und `spring-boot-starter-test-classic`. Nutzen Sie sie, um die Anwendung zum Laufen zu bringen und Package-Imports zu korrigieren, und wechseln Sie danach auf gezielte Starter. Eigene Starter und gemeinsame Bibliotheken benötigen ein Spring-Boot-4-Release; das Spring-Team rät davon ab, 3.x und 4.x im selben Artefakt zu unterstützen, weil sich Modul- und Package-Namen geändert haben.

### 4. Konfigurationsproperties migrieren

Viele Properties wurden umbenannt oder verschoben. Fügen Sie `spring-boot-properties-migrator` mit Runtime-Scope hinzu, starten Sie die Anwendung und lesen Sie die Diagnosen. Das Modul analysiert die Umgebung und ordnet alte Properties zur Laufzeit vorübergehend zu. Benennen Sie die Properties in Ihren Konfigurationsdateien um oder entfernen Sie sie und löschen Sie danach die Migrator-Abhängigkeit vor dem Release. Beispiele aus dem Migrationsleitfaden und den Release Notes sind `spring.dao.exceptiontranslation.enabled` zu `spring.persistence.exceptiontranslation.enabled`, `management.tracing.enabled` zu `management.tracing.export.enabled` und `spring.session.redis.*` zu `spring.session.data.redis.*`.

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-properties-migrator</artifactId>
  <scope>runtime</scope>
</dependency>
```

### 5. Von Jackson 2 auf Jackson 3 wechseln

Spring Boot 4 verwendet Jackson 3 als bevorzugte JSON-Bibliothek. Jackson 3 nutzt Packages unter `tools.jackson`, während `jackson-annotations` in `com.fasterxml.jackson.annotation` bleibt. Spring Boot konfiguriert jetzt automatisch einen `JsonMapper` für JSON und einen `XmlMapper` für XML. Eine `ObjectMapper`-Bean reicht nicht mehr aus, um den JSON-Mapper zu ersetzen; definieren Sie stattdessen eine `JsonMapper`-Bean.

Benennen Sie betroffene Klassen um: `JsonObjectSerializer` wird zu `ObjectValueSerializer`, `JsonValueDeserializer` wird zu `ObjectValueDeserializer` und `Jackson2ObjectMapperBuilderCustomizer` wird zu `JsonMapperBuilderCustomizer`. `@JsonComponent` wird zu `@JacksonComponent` und `@JsonMixin` zu `@JacksonMixin`. Property-Schlüssel unter `spring.jackson.read.*` und `spring.jackson.write.*` wechseln zu `spring.jackson.json.read` und `spring.jackson.json.write`. Jackson 3 registriert alle Module, die es im Classpath findet; mit `spring.jackson.find-and-add-modules=false` deaktivieren Sie diese automatische Registrierung. Für einen schrittweisen Wechsel gleicht `spring.jackson.use-jackson2-defaults=true` den automatisch konfigurierten `JsonMapper` an die 3.x-Standardwerte an. Bibliotheken, die noch Jackson 2 benötigen, können das veraltete Modul `spring-boot-jackson2` nutzen; Jersey-4-Anwendungen benötigen es für die JSON-Verarbeitung, weil Jersey 4 Jackson 3 noch nicht unterstützt. Behandeln Sie dieses Modul als Übergangslösung.

### 6. Tests für Spring Boot 4 anpassen

Die Testunterstützung hat sich an mehreren Stellen geändert, sodass Kompilierung oder Beans fehlschlagen können. Prüfen Sie diese Punkte:

- `@MockBean` und `@SpyBean` wurden entfernt. Ersetzen Sie sie durch `@MockitoBean` und `@MockitoSpyBean` aus Spring Framework.
- Die neuen Annotationen funktionieren auf Feldern in Testklassen, aber nicht in `@Configuration`-Klassen. Für gemeinsame Mocks setzen Sie `@MockitoBean` an die Testklasse oder erstellen eine zusammengesetzte Annotation.
- `@SpringBootTest` stellt keine `MockMvc`-, `WebClient`- oder `TestRestTemplate`-Beans mehr bereit. Fügen Sie `@AutoConfigureMockMvc` für MockMvc hinzu. Für `TestRestTemplate` ergänzen Sie `@AutoConfigureTestRestTemplate` sowie die Abhängigkeiten `spring-boot-resttestclient` und `spring-boot-restclient`; der Wechsel zu `RestTestClient` mit `@AutoConfigureRestTestClient` ist die neuere Option.
- `MockitoTestExecutionListener` wurde entfernt. Wenn `@Mock`- oder `@Captor`-Felder nicht mehr funktionieren, verwenden Sie Mockitos `MockitoExtension`.
- `@PropertyMapping` wurde in das Package `org.springframework.boot.test.context` verschoben, und sein Attribut `skip` verwendet jetzt `PropertyMapping.Skip` aus diesem Package.
- Sicherheits-Testannotationen wie `@WithMockUser` benötigen `spring-boot-starter-security-test` im Test-Classpath.

```java
@SpringBootTest
class ApplicationTests {

    @MockitoBean
    private GreetingService greetingService;

    @Test
    void check() {
        // test code
    }
}
```

Spring Boot 4 dokumentiert keine vollständige Entfernung der JUnit-4-Testunterstützung. Die [Testdokumentation von Spring Boot 4.1](https://docs.spring.io/spring-boot/4.1/reference/testing/index.html) stellt klar, dass JUnit-4-Tests über die JUnit-Vintage-Engine laufen können, die als `org.junit.vintage:junit-vintage-engine` im Test-Scope hinzugefügt wird. Der Migrationsleitfaden von JUnit bezeichnet Vintage als temporären Weg; planen Sie daher den Wechsel auf JUnit Jupiter, statt sich darauf festzulegen.

### 7. Entfernte Funktionen vor dem Release-Zweig prüfen

Der Migrationsleitfaden nennt Entfernungen ohne direkten Ersatz. Die Unterstützung für Undertow entfällt. Die Verwaltung und Auto-Konfiguration des reaktiven Pulsar-Clients entfällt. Eingebettete Launch-Skripte für vollständig ausführbare Jars wurden entfernt; starten Sie das Jar mit `java -jar` oder nutzen Sie eine andere Verpackungsoption. Spring Session Hazelcast und Spring Session MongoDB wurden an die jeweiligen Projekte übergeben. Die Spock-Integration entfällt. Der klassische Uber-Jar-Loader entfällt. Wenn Sie ein WAR in Tomcat deployen, ersetzen Sie `spring-boot-starter-tomcat` durch `spring-boot-starter-tomcat-runtime`. Wenn Sie Spring Batch mit Datenbank nutzen, wechseln Sie von `spring-boot-starter-batch` zu `spring-boot-starter-batch-jdbc`; der reguläre Batch-Starter läuft jetzt ohne Datenbank.

## Checkliste für Breaking Changes in Spring Boot 4

Ordnen Sie die Verantwortlichkeiten anhand dieser Tabelle zu, bevor der Upgrade-Zweig wächst.

| Bereich | Änderung in Spring Boot 4 | Erforderliche Aktion |
| --- | --- | --- |
| Sprache und Plattform | Java 17 als Minimum, Spring Framework 7, Jakarta EE 11 | JDK, CI-Images, Container-Basisimages und überschriebene Abhängigkeiten aktualisieren |
| Starter | Modulare Starter, umbenannte Starter `webmvc` und `aspectj`, neue Starter für Flyway, Liquibase und REST-Clients | Abhängigkeiten gegen die Starter- und Modultabellen im Migrationsleitfaden abgleichen |
| Test-Starter | Jede Technologie hat einen passenden `-test`-Starter | Test-Starter für die getesteten Module im Test-Scope ergänzen |
| Jackson | Jackson 3 als Standard, `JsonMapper`- und `XmlMapper`-Beans, neue Property-Namen | Imports, Customizer, Bean-Definitionen und JSON-Konfiguration aktualisieren |
| Tests | `@MockBean` und `@SpyBean` entfernt, `@SpringBootTest` liefert keine Web-Test-Beans mehr | Annotationen ersetzen, Auto-Configure-Annotationen und Abhängigkeiten ergänzen |
| HTTP-Converter | `HttpMessageConverters` ist veraltet; direkte `HttpMessageConverter`-Beans werden nicht mehr unterstützt | `ClientHttpMessageConvertersCustomizer`- oder `ServerHttpMessageConvertersCustomizer`-Beans deklarieren |
| Actuator | Liveness- und Readiness-Probes sind standardmäßig aktiv; optionale Endpunkt-Parameter akzeptieren `org.springframework.lang.Nullable` nicht mehr | Exponierte Health-Gruppen prüfen und `org.jspecify.annotations.Nullable` verwenden |
| Persistenz | Exception-Translation-Property umbenannt; MongoDB-Properties verschoben; Hibernate-Module umbenannt | Konfiguration und Abhängigkeitskoordinaten aktualisieren |
| Packaging | Optionale Abhängigkeiten fehlen in Uber-Jars, Launch-Skripte entfernt, CycloneDX-Gradle-Plugin mindestens 3.0.0 | Plugin-Konfiguration und Packaging-Prüfungen aktualisieren |
| Entfernte Unterstützung | Undertow, Pulsar Reactive, eingebettete Launch-Skripte, Spock, klassischer Loader | Prüfen, dass kein Service davon abhängt, bevor Sie upgraden |

## Verifikations-Gates und optionale Automatisierung

Eine Migration ist erst abgeschlossen, wenn jedes Gate für das Artefakt besteht, das Sie deployen. Diese Gates entsprechen den Risiken aus den Änderungen oben.

1. **Build-Gate:** Ein sauberer Build mit den Java-, Maven- oder Gradle-Versionen des Projekts besteht, und Warnungen sind geprüft. Stellen Sie sicher, dass keine entfernten Klassen oder Methoden in eigenem Code oder gemeinsamen Bibliotheken übrig sind.
2. **Konfigurations-Gate:** Die Startlogs enthalten keine Diagnosen des Properties-Migrators, und Staging startet mit den echten Konfigurationsquellen. Der Migrator fehlt in den Release-Abhängigkeiten.
3. **Serialisierungs-Gate:** JSON- und XML-Vertragstests vergleichen Antwortkörper mit bekannten Payloads. Prüfen Sie Daten, Enums, Null-Behandlung und polymorphe Typen, weil Jackson-3-Standardwerte und die Modul-Erkennung die Ausgabe ändern können.
4. **Test-Gate:** Unit-, Slice- und Integrationstests bestehen mit den neuen Test-Startern. Prüfen Sie, ob gemockte Beans, Sicherheitsannotationen und MockMvc-Setup wie erwartet funktionieren.
5. **Laufzeit-Gate:** Actuator-Health und Readiness antworten wie von Ihrer Plattform erwartet, und Logs verwenden den vorgesehenen Zeichensatz. Ein Canary-Deployment beobachtet Fehlerrate, Latenz und Startzeit vor dem vollständigen Rollout.
6. **Rollback-Gate:** Halten Sie das letzte 3.5.x-Artefakt deploybar, bis der Canary besteht. Danach bleiben Sie auf dem neuesten Wartungsrelease Ihrer gewählten 4.x-Linie.

Automatisierung kann die mechanische Arbeit verringern. OpenRewrite veröffentlicht das Rezept [`org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0`](https://docs.openrewrite.org/recipes/java/spring/boot4/upgradespringboot_4_0-community-edition), „Migrate to Spring Boot 4.0“, das Build-Dateien und veraltete APIs aktualisiert und zugehörige Migrationen für Spring Framework und Spring Data verkettet. Führen Sie es in einem Branch aus, prüfen Sie den Diff und schicken Sie das Ergebnis durch die Gates oben. Der [OpenRewrite- und KI-Workflow für Spring-Boot-Upgrades](/de/blog/openrewrite-ai-spring-boot-upgrade) behandelt diese Option ausführlicher.

## Migration nach Risiken planen

Die offizielle Empfehlung ist eindeutig, dass der Migrationsaufwand je nach Anwendung schwankt. Anwendungen mit Standard-Startern benötigen meist Anpassungen an Abhängigkeiten, Imports, Jackson und Tests. Eigene Auto-Konfiguration, direkte Aufrufe von Boot-Interna, entfernte Server und umfangreiche Jackson-Anpassungen erzeugen zusätzlichen Entwurfsaufwand. Planen Sie diese Bereiche zuerst ein.

Nehmen Sie diese Begleitartikel in denselben Plan auf. Die [Checkliste für die Produktionsreife von Spring Boot](/de/blog/spring-boot-production-readiness-checklist) behandelt die operativen Gates nach einem Versionsupgrade. Teams, die von 2.7 kommen, sollten vor der Wahl des Weges [Spring Boot 2.7: Ende des OSS-Supports](/de/blog/spring-boot-2-7-end-of-oss-support) lesen. Wenn Sie Unterstützung bei der Planung oder Prüfung des Upgrades benötigen, steht [Spring-Boot-Beratung](/de/consulting) zur Verfügung.

## Referenzen

- [Spring Boot 4.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide), spring-projects/spring-boot Wiki, abgerufen am 2026-12-25.
- [Spring Boot 4.0 Release Notes](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Release-Notes), spring-projects/spring-boot Wiki, abgerufen am 2026-12-25.
- [Spring Boot System Requirements](https://docs.spring.io/spring-boot/system-requirements.html), Referenz für Spring Boot 4.2.0, abgerufen am 2026-12-25.
- [Testing: Test Modules and JUnit support](https://docs.spring.io/spring-boot/4.1/reference/testing/index.html), Referenz für Spring Boot 4.1, abgerufen am 2026-12-25.
- [Spring Boot 4.0.0 available now](https://spring.io/blog/2025/11/20/spring-boot-4-0-0-available-now), Spring Blog, 2025-11-20.
- [Modularizing Spring Boot](https://spring.io/blog/2025/10/28/modularizing-spring-boot), Spring Blog, 2025-10-28.
- [Spring Boot project support](https://spring.io/projects/spring-boot#support), Spring, Datenstand 2026-12-25.
- [Migrate to Spring Boot 4.0 recipe](https://docs.openrewrite.org/recipes/java/spring/boot4/upgradespringboot_4_0-community-edition), OpenRewrite-Dokumentation, abgerufen am 2026-12-25.
- [OpenRewrite recipe source: spring-boot-40.yml](https://github.com/openrewrite/rewrite-spring/blob/main/src/main/resources/META-INF/rewrite/spring-boot-40.yml), openrewrite/rewrite-spring auf GitHub, abgerufen am 2026-12-25.
