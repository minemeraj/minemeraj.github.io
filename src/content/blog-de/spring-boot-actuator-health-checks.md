---
title: "Spring Boot Actuator Health Checks für die Produktion"
meta_title: "Spring Boot Actuator Health Checks: Leitfaden"
description: "Liveness- und Readiness-Probes aktivieren, Actuator-Health sicher exponieren und erfahren, was Health-Indikatoren in Spring Boot aussagen – und was nicht."
date: 2026-12-15T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/de/tutorial-actuator-health.svg"
categories: ["Java & Spring Boot", "Software Supply Chain Security"]
author: "Shahriar Robbani"
tags: ["spring-boot", "spring-boot-actuator", "health-checks", "production"]
keywords:
  - "Spring Boot Actuator Health Checks"
  - "Spring Boot Actuator Health-Check-Endpunkt"
  - "Spring Boot Liveness- und Readiness-Probe"
  - "Spring Boot eigener Health Indicator"
draft: false
faqs:
  - question: "Was ist der Health-Endpunkt von Spring Boot Actuator?"
    answer: >-
      Es ist ein von Spring Boot Actuator exponierter HTTP-Endpunkt,
      üblicherweise unter /actuator/health, der den Status registrierter
      Health-Indikatoren aggregiert. Mit aktivierten Probes liefern
      /actuator/health/liveness und /actuator/health/readiness getrennte
      Antworten für Neustart- und Traffic-Routing-Entscheidungen.
  - question: "Was ist der Unterschied zwischen Liveness und Readiness?"
    answer: >-
      Liveness beantwortet die Frage, ob der Prozess neu gestartet werden
      sollte. Readiness beantwortet, ob die Instanz Traffic erhalten sollte.
      Ein vorübergehender Ausfall einer nachgelagerten Abhängigkeit sollte eine
      Instanz normalerweise als nicht bereit markieren, während ein
      festgefahrener Prozess die Liveness-Probe fehlschlagen lassen sollte.
  - question: "Sollte ich Datenbankprüfungen in die Liveness-Probe aufnehmen?"
    answer: >-
      Meist nicht. Wenn jede Instanz die Liveness-Probe fehlschlagen lässt,
      sobald die Datenbank nicht erreichbar ist, startet der Orchestrator alle
      Instanzen neu, ohne die Datenbank zu reparieren. Legen Sie Probleme mit gemeinsamen
      Abhängigkeiten in Readiness, ins Alerting oder in einen eigenen Indikator,
      der zu Ihrem Betriebsdesign passt.
  - question: "Wie verberge ich Health-Details in der Produktion?"
    answer: >-
      Setzen Sie management.endpoint.health.show-details=when-authorized und
      sichern Sie den Endpunkt ab. Für öffentliche oder nicht authentifizierte
      Probe-Aufrufer geben Sie nur den aggregierten Status zurück, nicht
      Komponentennamen oder Fehlerdetails.
  - question: "Kann Readiness fehlschlagen, während Liveness gesund bleibt?"
    answer: >-
      Ja. Ein vorübergehendes Abhängigkeitsproblem sollte normalerweise
      Readiness fehlschlagen lassen, damit die Instanz keinen Traffic mehr
      erhält, während Liveness gesund bleibt. Wenn auch Liveness fehlschlägt,
      startet der Orchestrator gesunde Prozesse neu, ohne die Abhängigkeit zu
      beheben.
---

> **TL;DR:** Spring Boot Actuator Health Checks exponieren einen Standard-Endpunkt für Liveness- und Readiness-Entscheidungen. Liveness fragt, ob ein Prozess neu gestartet werden sollte; Readiness fragt, ob eine Instanz Traffic erhalten soll. Exponiere nur die benötigten Endpunkte, beschränke den Detailzugriff und teste Probes vor der Produktion.

Spring Boot Actuator Health Checks geben Ihrer Plattform einen Standardweg, um zu fragen, ob ein Service lebt und ob er Traffic erhalten soll. Fügen Sie `spring-boot-starter-actuator` hinzu, aktivieren Sie Probes, exponieren Sie den Health-Endpunkt und halten Sie detaillierte Health-Informationen von anonymen Aufrufern fern.

Das ist die Grundlage. Die Details sind der Ort, an dem Produktionsvorfälle lauern, besonders wenn ein Team einen einzelnen Health-Endpunkt in jede Entscheidung einbindet.

## Actuator und Probes aktivieren

Wenn Actuator nicht bereits im Classpath ist, fügen Sie es hinzu:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

Konfigurieren Sie dann den Health-Endpunkt:

```yaml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics
  endpoint:
    health:
      probes:
        enabled: true
      show-details: when-authorized
```

Die entscheidende Einstellung ist `management.endpoint.health.probes.enabled=true`. Spring Boot exponiert dann zwei dedizierte Health-Gruppen:

- `GET /actuator/health/liveness`
- `GET /actuator/health/readiness`

Der allgemeine Endpunkt `GET /actuator/health` existiert weiterhin. Sie können auch eigene Gruppen erstellen, wenn Ihre Plattform eine andere Aggregation braucht.

Ein schneller lokaler Test:

```bash
curl -s http://localhost:8080/actuator/health/liveness
curl -s http://localhost:8080/actuator/health/readiness
```

Standardmäßig bleiben Probe-Antworten bewusst knapp, was genau das ist, was ein öffentlicher Probe-Endpunkt tun sollte.

## Liveness vs. Readiness: zwei unterschiedliche Entscheidungen

Der Unterschied ist operativ, nicht kosmetisch.

| Frage | Endpunkt | Wer nutzt ihn | Typische Fehlerreaktion |
| --- | --- | --- | --- |
| Sollte dieser Prozess neu gestartet werden? | `/actuator/health/liveness` | Kubernetes-Liveness-Probe, Prozess-Supervisor | Instanz beenden und neu starten |
| Sollte diese Instanz Traffic erhalten? | `/actuator/health/readiness` | Kubernetes-Readiness-Probe, Load Balancer | Instanz aus der Rotation nehmen |
| Wie ist der Gesamtstatus? | `/actuator/health` | Dashboards, interne Prüfungen | Alarm auslösen oder untersuchen |

Readiness kann vorübergehend fehlschlagen, ohne dass etwas neu gestartet wird. Liveness sollte nur fehlschlagen, wenn ein Neustart ein sinnvolles Mittel ist.

Deshalb sind Liveness-Prüfungen bewusst knapp gehalten. Die Standard-Liveness-Gruppe spiegelt in erster Linie den internen Liveness-Zustand der Anwendung wider. Readiness kann zusätzliche Health-Beiträge enthalten, je nachdem, wie Sie Gruppen konfigurieren.

## Health-Checks entwerfen und exponieren

### Ein sicherer eigener Health-Indikator

Manchmal möchten Sie doch eine Abhängigkeitsprüfung in Readiness. Eine Anwendung, die ohne ein lokales Modell oder einen benötigten internen Service keine Anfragen bedienen kann, könnte sich beispielsweise als nicht bereit markieren, wenn diese Abhängigkeit nicht verfügbar ist.

Implementieren Sie `HealthIndicator`:

```java
import org.springframework.boot.health.contributor.Health;
import org.springframework.boot.health.contributor.HealthIndicator;
import org.springframework.stereotype.Component;

@Component("dependencyTracker")
public class DependencyTrackerHealthIndicator implements HealthIndicator {

    private final DependencyTrackerClient client;

    public DependencyTrackerHealthIndicator(DependencyTrackerClient client) {
        this.client = client;
    }

    @Override
    public Health health() {
        try {
            boolean reachable = client.ping();
            if (reachable) {
                return Health.up()
                        .withDetail("service", "dependency-track")
                        .build();
            }
            return Health.down()
                    .withDetail("service", "dependency-track")
                    .build();
        } catch (Exception exception) {
            return Health.down(exception)
                    .withDetail("service", "dependency-track")
                    .build();
        }
    }
}
```

`DependencyTrackerClient` ist Ihre kleine Client-Hülle. Halten Sie deren Timeout kurz; eine Health-Prüfung, die dreißig Sekunden wartet, verstärkt einen Ausfall.

Ordnen Sie den Indikator dann der Gruppe zu, in die er gehört. Um ihn beispielsweise nur in Readiness aufzunehmen:

```yaml
management:
  endpoint:
    health:
      group:
        readiness:
          include: readinessState,dependencyTracker
        liveness:
          include: livenessState
```

Prüfen Sie die Eigenschaftsnamen anhand der Spring-Boot-Version, die Sie verwenden, und testen Sie dann beide Endpunkte, während Sie die Abhängigkeit stoppen und starten. Ein Readiness-Endpunkt, der sich nie ändert, tut nichts Nützliches.

### Nicht jede Abhängigkeit in Liveness aufnehmen

Ein typischer Produktionsfehler sieht so aus:

1. Die gemeinsame Datenbank hat eine kurze Störung.
2. Jede Service-Instanz markiert sich als nicht gesund.
3. Der Orchestrator startet jede Instanz neu, weil die Liveness-Probe fehlschlägt.
4. Die Neustarts erzeugen mehr Last und verlängern den Ausfall.

Probleme mit gemeinsamen Abhängigkeiten gehören meist in Readiness, ins Alerting oder in einen Circuit Breaker, nicht in Liveness. Fragen Sie, was ein Neustart tatsächlich beheben würde.

Vermeiden Sie außerdem:

- **Teure Prüfungen:** vollständige Datenbankabfragen oder Remote-Aufrufe bei jeder Probe.
- **Kaskadierende Prüfungen:** mehrere Ebenen, die jeweils die Health-Endpunkte der anderen aufrufen.
- **Secret-Lecks:** detaillierte Fehlermeldungen oder Verbindungszeichenfolgen in einer anonymen Antwort.
- **Unbegrenzte Prüfungen:** Health-Prüfungen ohne Timeouts, die sich unter Last aufstauen.

### Zugriff auf Health-Details einschränken

`show-details: when-authorized` liefert Details nur an Aufrufer, die Spring Security als autorisiert betrachtet. Ohne konfigurierte Sicherheit behandeln Sie den Endpunkt als öffentlich und halten Details verborgen. Wenn nur ein Load Balancer den Endpunkt aufrufen soll, schränken Sie ihn per Netzwerkrichtlinie ein oder exponieren Sie Actuator auf einem separaten Management-Port:

```yaml
management:
  server:
    port: 8081
```

Das ist ein nützlicher Standard auf virtuellen Maschinen und in Containernetzwerken, in denen der Management-Port nicht öffentlich erreichbar gemacht wird. In Kubernetes binden Sie den Management-Port an den Pod und prüfen ihn lokal.

### Was Actuator Health Ihnen nicht sagt

Actuator Health ist ein Liveness- und Readiness-Signal für die Infrastruktur. Es ist keine vollständige Observability-Strategie:

- Es ersetzt keine Metriken zu Anfrage- und Fehlerrate sowie Latenz.
- Es beweist nicht, dass ein Service für Nutzer korrekt funktioniert.
- Es validiert keine Geschäftsinvarianten.
- Es erkennt nicht alle Abhängigkeitsfehler, wenn keine Indikatoren registriert sind.
- Es ersetzt keine Logs, Traces oder Alarme.

Kombinieren Sie Health Checks mit nützlichen Metriken und Logs. Ein gesunder Prozess kann trotzdem jedem Kunden Fehler liefern.

## Probes vor der Produktion testen

Fügen Sie Ihrer Routine vor dem Start drei einfache Tests hinzu:

1. Starten Sie die App und bestätigen Sie, dass Liveness und Readiness `UP` zurückgeben.
2. Machen Sie eine benötigte Abhängigkeit unverfügbar und bestätigen Sie, dass sich Readiness wie geplant ändert.
3. Lösen Sie ein geordnetes Herunterfahren aus und bestätigen Sie, dass die Plattform den Traffic stoppt, während laufende Arbeit noch abgeschlossen wird.

Wenn Sie Kubernetes verwenden, prüfen Sie, ob `initialDelaySeconds`, `periodSeconds`, `timeoutSeconds` und `failureThreshold` zu Ihrer tatsächlichen Startzeit passen. Zu aggressive Liveness-Probes verursachen Neustartschleifen während normaler JVM-Aufwärmung oder langsamer Datenbankmigrationen.

## Weiterführende Lektüre

- [Checkliste für die Produktionsreife von Spring Boot](/de/blog/spring-boot-production-readiness-checklist)
- [Spring Boot CI mit GitHub Actions inklusive SBOM-Veröffentlichung](/de/blog/spring-boot-github-actions-sbom)
- [Themenportal Spring Boot in der Produktion](/de/topics/spring-boot)

Für fokussierte Unterstützung bei der Umsetzung dieses Workflows lesen Sie [Beratung](/de/consulting).

## Referenzen

- [Spring Boot Actuator Endpunkte](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html)
- [Spring Boot Health-Gruppen und Probes](https://docs.spring.io/spring-boot/reference/actuator/observability.html)
- [Kubernetes Liveness-, Readiness- und Startup-Probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/)
