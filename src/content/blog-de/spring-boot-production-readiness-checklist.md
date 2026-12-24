---
title: "Checkliste für die Produktionsreife von Spring Boot"
meta_title: "Checkliste für die Produktionsreife von Spring Boot"
description: "Praktische Spring-Boot-Checkliste vor der Produktion: Konfiguration, Actuator-Probes, geordnetes Herunterfahren, Timeouts, Logs, Metriken, Sicherheit und CI/CD."
date: 2026-12-16T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/de/tutorial-spring-boot-production.svg"
categories: ["Java & Spring Boot"]
author: "Shahriar Robbani"
tags: ["spring-boot", "spring-boot-actuator", "production", "ci-cd"]
keywords:
  - "Checkliste für die Produktionsreife von Spring Boot"
  - "Best Practices für Spring Boot in der Produktion"
  - "Spring Boot Actuator Health Checks"
  - "Spring Boot geordnetes Herunterfahren"
draft: false
faqs:
  - question: "Was sollte jeder Spring-Boot-Produktionsservice exponieren?"
    answer: >-
      Exponieren Sie einen Health-Endpunkt für Load Balancer und Orchestratoren
      und stellen Sie Metriken für Ihr Monitoring-System bereit. Aktivieren Sie
      in Kubernetes Liveness- und Readiness-Probes, damit die Plattform einen
      festgefahrenen Prozess von einem unterscheiden kann, der noch startet.
      Exponieren Sie andere Actuator-Endpunkte nur, wenn Sie sie brauchen.
  - question: "Wie aktiviere ich geordnetes Herunterfahren in Spring Boot?"
    answer: >-
      Setzen Sie server.shutdown=graceful und geben Sie Spring genug Zeit mit
      spring.lifecycle.timeout-per-shutdown-phase. Stellen Sie sicher, dass die
      Plattform neuen Traffic nicht mehr weiterleitet, bevor der Prozess endet;
      das übernehmen normalerweise Readiness-Probes und das geordnete Entfernen
      durch den Load Balancer.
  - question: "Ist Spring Boot Actuator in der Produktion sicher zu exponieren?"
    answer: >-
      Exponieren Sie nur die Endpunkte, die Sie brauchen, beschränken Sie den
      Zugriff auf sensible Endpunkte und vermeiden Sie die Veröffentlichung von
      Details wie Umgebungsvariablen, Heap-Dumps oder vollständigen
      Stacktraces. Viele Teams exponieren Health und Metriken auf einem
      separaten Management-Port oder hinter einem geschützten Pfad.
  - question: "Ersetzt diese Checkliste Sicherheitsüberprüfungen der Anwendung?"
    answer: >-
      Nein. Sie deckt die Betriebsreife ab. Sie brauchen weiterhin
      Authentifizierung und Autorisierung, Abhängigkeits- und
      Schwachstellenmanagement, Threat Modeling, wo es angebracht ist, und
      Belege dafür, dass das Release-Artefakt getestet wurde.
  - question: "Sollte ich mit jedem Release ein SBOM aufbewahren?"
    answer: >-
      Ja. Archive das SBOM als Release-Artefakt oder Anhang für jede
      ausgelieferte Version. Es dokumentiert, was dieser Build enthielt, und du
      kannst spätere Advisories prüfen, ohne alten Quellcode neu zu bauen.
---

> **TL;DR:** Ein produktionsreifer Spring-Boot-Service externalisiert Konfiguration und Secrets, exponiert nur die benötigten Actuator-Endpunkte, verbindet Liveness und Readiness korrekt, fährt geordnet herunter und setzt explizite Timeouts. Er gibt außerdem sichere Logs und nutzbare Metriken aus, erzwingt eine Sicherheitsbasis, baut einmal über CI/CD und probt Ausfälle vor dem Start.

Ein Spring-Boot-Service ist produktionsreif, wenn er mit expliziter Konfiguration startet, seinen Health-Status über Actuator meldet, geordnet herunterfährt, nützliche Logs und Metriken ausgibt und von einer wiederholbaren Pipeline gebaut wird, die genau das Artefakt testet, das Sie deployen.

Das ist die kurze Antwort. Die Checkliste unten macht daraus konkrete Einstellungen und Fragen, die Sie vor einem Release prüfen können.

## Konfiguration, Health und Herunterfahren

### 1. Konfiguration und Secrets externalisieren

Prüfen Sie `application.yml` oder `application.properties` mit Blick auf die Produktion:

- Standardwerte sind für die lokale Entwicklung sicher und schlagen in der Produktion klar fehl, wenn erforderliche Werte fehlen.
- Umgebungsspezifische Werte kommen aus Umgebungsvariablen, eingebundenen Dateien oder einem Konfigurationsdienst, nicht aus einem Profil, das mit Produktionspasswörtern eingecheckt ist.
- Secrets wie Datenbankpasswörter, API-Schlüssel und Signaturschlüssel liegen in einem Secret Store.
- Konfigurationseigenschaften werden beim Start validiert, statt später bei der ersten Anfrage fehlzuschlagen.

Spring Boot normalisiert Umgebungsvariablennamen automatisch. `APP_DATABASE_URL` wird auf `app.database.url` abgebildet. Eine kleine validierte Properties-Klasse macht fehlende Konfiguration sofort sichtbar:

```java
@ConfigurationProperties(prefix = "app.database")
@Validated
public record DatabaseProperties(
        @NotBlank String url,
        @NotBlank String username,
        @NotBlank String password) {}
```

Registrieren Sie sie mit `@EnableConfigurationProperties(DatabaseProperties.class)` oder `@ConfigurationPropertiesScan`. Die genauen Validierungsannotationen, die Sie brauchen, hängen von Ihrem Stack ab, aber das Prinzip ist stabil: beim Start fehlschlagen, nicht mitten in der ersten Kundenanfrage.

### 2. Nur die Actuator-Endpunkte aktivieren, die Sie brauchen

Fügen Sie `spring-boot-starter-actuator` hinzu, falls es noch nicht vorhanden ist. Exponieren Sie dann Health und den Metrik-Endpunkt, den Ihr Monitoring-Stack nutzt. Ein vernünftiger Ausgangspunkt für einen von Prometheus gescrapten Service sieht so aus:

```yaml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics,prometheus
  endpoint:
    health:
      probes:
        enabled: true
      show-details: when-authorized
```

Wenn Sie Micrometer mit Prometheus verwenden, fügen Sie `io.micrometer:micrometer-registry-prometheus` hinzu. Ohne Registry hat der Endpunkt `prometheus` nichts auszuliefern.

Lesen Sie die Sicherheitshinweise der Checkliste, bevor Sie dies in einen öffentlichen Service kopieren. `/actuator` sollte keine Umgebungswerte, Konfigurationseigenschaften, Heap-Dumps oder Thread-Dumps ins Internet exponieren.

### 3. Liveness und Readiness richtig verbinden

Plattformen brauchen Antworten auf zwei verschiedene Fragen:

- **Liveness:** Ist dieser Prozess gesund genug, um weiterzulaufen, oder sollte er neu gestartet werden?
- **Readiness:** Soll diese Instanz jetzt Traffic erhalten?

Mit aktivierten Probes exponiert Spring Boot `/actuator/health/liveness` und `/actuator/health/readiness`. Die Kubernetes-Probe-Einstellungen sind kompakt:

```yaml
livenessProbe:
  httpGet:
    path: /actuator/health/liveness
    port: 8080
  initialDelaySeconds: 30
  periodSeconds: 10
readinessProbe:
  httpGet:
    path: /actuator/health/readiness
    port: 8080
  initialDelaySeconds: 5
  periodSeconds: 5
```

Legen Sie keine langsamen oder unzuverlässigen Aufrufe an Drittsysteme in den Liveness-Pfad. Ein vorübergehender Ausfall eines nachgelagerten Dienstes sollte normalerweise Readiness oder einen Alarm betreffen, nicht eine endlose Neustartschleife verursachen. Der ausführliche Leitfaden [Spring Boot Actuator Health Checks für die Produktion](/de/blog/spring-boot-actuator-health-checks) erklärt eigene Indikatoren und Probe-Design.

### 4. Geordnetes Herunterfahren konfigurieren

Wenn ein Container oder eine virtuelle Maschine ein Beendigungssignal erhält, sollten laufende Anfragen sauber abgeschlossen oder fehlschlagen. Spring Boot unterstützt geordnetes Herunterfahren auf Serverebene:

```yaml
server:
  shutdown: graceful
spring:
  lifecycle:
    timeout-per-shutdown-phase: 30s
```

Setzen Sie das Timeout so, dass es zu Ihrer langsamsten normalen Anfrage passt, und stellen Sie sicher, dass die Plattform Traffic abbaut, bevor der Prozess beendet wird. Ein Konfigurationswert allein hilft nicht, wenn der Orchestrator sofort SIGKILL sendet.

Testen Sie es: Starten Sie die App, senden Sie eine Anfrage, die ein paar Sekunden dauert, lösen Sie ein Herunterfahren aus und bestätigen Sie, dass die Anfrage abgeschlossen wird, während neue Anfragen nicht mehr an die Instanz geleitet werden.

### 5. Explizite Timeouts setzen

Standardwerte sind in der Entwicklung praktisch und in der Produktion gefährlich. Prüfen Sie:

- Verbindungs- und Lesetimeouts von HTTP-Clients.
- Größe des Datenbank-Verbindungspools und Wartezeit auf eine Verbindung.
- Verbindungs- und Anfrage-Timeouts am eingebetteten Server oder Reverse Proxy.
- Retry- und Circuit-Breaker-Richtlinien für Aufrufe nachgelagerter Systeme.

Ein Service, der unendlich auf eine nachgelagerte Abhängigkeit wartet, verbraucht Threads, Speicher und Geduld der Nutzer. Bevorzugen Sie begrenzte Wartezeiten mit klaren Fehlerantworten und Metriken.

## Observability und Sicherheit

### 6. Logs und Fehler nützlich machen, ohne Daten preiszugeben

Mindestens:

- Nach Standard Output loggen, damit die Plattform die Logs sammeln kann.
- Genug Kontext mitgeben, um eine Anfrage nachzuverfolgen, etwa eine Korrelations- oder Trace-ID.
- Niemals Passwörter, Tokens, Sitzungs-IDs oder vollständige personenbezogene Daten loggen.
- Clients eine stabile Fehlerstruktur ohne Stacktraces oder interne Klassennamen zurückgeben.
- Anwendungslogs von Audit-Ereignissen trennen, wenn Ihre Domäne Audit-Nachweise verlangt.

Für Fehlerantworten sind diese Eigenschaften eine nützliche Basis:

```yaml
server:
  error:
    include-message: never
    include-stacktrace: never
    include-binding-errors: never
```

Wenn der Support mehr Details braucht, setzen Sie eine Korrelations-ID in die Antwort, damit ein Entwickler das Ereignis in den Logs finden kann.

### 7. Metriken exponieren und Alerting ergänzen

Metriken sind nur nützlich, wenn jemand darauf reagiert. Ein guter Ausgangssatz umfasst:

- Anfrage- und Fehlerrate sowie Latenz-Perzentile.
- Auslastung von Thread-Pools und Verbindungspools.
- JVM-Heap und Pausen der Garbage Collection.
- Latenz und Fehlerzahlen externer Abhängigkeiten.
- Warteschlangentiefe oder Rückstand, wo zutreffend.

Alarmieren Sie bei Symptomen, die Nutzer spüren, nicht bei jedem CPU-Spitzenwert. Verlinken Sie Dashboards aus dem Runbook, damit Ingenieure im Bereitschaftsdienst nicht danach suchen müssen.

### 8. Service-Oberfläche absichern

Spring Boot macht Endpunkte nicht standardmäßig sicher. Prüfen Sie, dass:

- Authentifizierung und Autorisierung jeden nicht öffentlichen Endpunkt abdecken.
- Der Actuator-Zugriff durch Netzwerkrichtlinien, einen separaten Management-Port oder Spring Security eingeschränkt ist.
- CORS explizit ist und nicht weit offen, es sei denn, die API ist tatsächlich öffentlich.
- HTTP-Sicherheitsheader passen zu Ihrer Bereitstellung.
- Abhängigkeiten gescannt und nachverfolgt werden. Erzeugen Sie ein SBOM als Teil des Builds und überwachen Sie es nach dem Release.

## Bereitstellung und Ausfalltraining

### 9. Einmal bauen und dasselbe Artefakt weiterreichen

Ein Release ist leichter zu vertrauen, wenn CI es einmal baut und dasselbe JAR oder Container-Image durch die Umgebungen wandert. In der Pipeline:

1. `mvn -B clean verify` ausführen (oder das entsprechende Wrapper-Äquivalent).
2. Tests ausführen und Berichte veröffentlichen.
3. Das CycloneDX-SBOM erzeugen und archivieren.
4. Container-Images mit einer unveränderlichen Kennung wie dem Commit-SHA taggen.
5. Das getestete Artefakt deployen, nicht einen frischen Build aus demselben Branch.

Der begleitende Workflow in [Spring Boot CI mit GitHub Actions inklusive SBOM-Veröffentlichung](/de/blog/spring-boot-github-actions-sbom) zeigt die GitHub-Actions-Variante.

### 10. Ausfälle vor dem Start proben

Bevor Produktionstraffic ankommt, testen Sie diese Szenarien in einer Staging-Umgebung:

- Die Datenbank ist beim Start nicht erreichbar und der Start schlägt sauber fehl.
- Ein nachgelagerter Dienst antwortet langsam oder liefert Fehler.
- Eine Instanz erhält während einer Anfrage ein Shutdown-Signal.
- Readiness schlägt fehl und Traffic wird nicht mehr an die Instanz geleitet.
- Ein neues Advisory betrifft eine Abhängigkeit im SBOM, und jemand kann jedes betroffene Release finden.

Ein kurzer Game Day zu diesen Szenarien lehrt ein Team mehr als ein weiteres Dashboard.

## Kompakte Checkliste vor dem Start

- [ ] Erforderliche Konfiguration wird beim Start validiert
- [ ] Secrets sind externalisiert
- [ ] Health, Liveness und Readiness funktionieren und sind angemessen eingeschränkt
- [ ] Geordnetes Herunterfahren ist konfiguriert und getestet
- [ ] Timeouts bestehen für eingehende und ausgehende Aufrufe
- [ ] Logs vermeiden Secrets und enthalten Trace-Kontext
- [ ] Metriken erreichen das Monitoring und Alarme haben Zuständige
- [ ] Authentifizierung und Autorisierung sind geprüft
- [ ] Das getestete Artefakt ist das deployte Artefakt
- [ ] Ein SBOM wird erzeugt, archiviert und überwacht
- [ ] Ein Rollback-Weg wurde geübt

## Weiterlesen

- [Spring Boot Actuator Health Checks für die Produktion](/de/blog/spring-boot-actuator-health-checks)
- [Spring Boot CI mit GitHub Actions inklusive SBOM-Veröffentlichung](/de/blog/spring-boot-github-actions-sbom)
- [Themenportal Spring Boot in der Produktion](/de/topics/spring-boot)
- [Kurs Spring Boot in der Produktion](/de/courses)

Für fokussierte Unterstützung bei der Umsetzung dieses Workflows lesen Sie [Beratung](/de/consulting).

## Weiterführende Quellen

- [Spring Boot Actuator Dokumentation](https://docs.spring.io/spring-boot/reference/actuator/index.html)
- [Spring Boot Funktionen für die Produktionsreife](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html)
- [Micrometer Dokumentation](https://docs.micrometer.io/micrometer/reference/)
