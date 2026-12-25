---
title: "Spring AI MCP Server Beispiel: Ein schmaler Read-only-Aufbau"
meta_title: "Spring AI MCP Server Beispiel: Schmal und read-only"
description: "Spring AI MCP Server Beispiel: ein Read-only-Tool für den Bestellstatus, verifizierte Starter, Konfiguration, Allowlist, Audit-Log und Freigabe."
date: 2026-12-25T07:00:00Z
updated: 2026-12-25T07:00:00Z
image: "/images/de/tutorial-spring-ai-mcp.svg"
categories: ["AI Engineering", "Java & Spring Boot"]
author: "Shahriar Robbani"
tags: ["spring-ai", "mcp", "spring-boot", "ai-engineering", "security"]
keywords:
  - "spring ai mcp server beispiel"
  - "spring ai mcp client"
  - "spring ai mcp sicherheit"
  - "spring ai mcp server webmvc"
draft: false
faqs:
  - question: "Brauche ich den MCP-Server- und den MCP-Client-Starter?"
    answer: "Nur wenn eine Spring-Boot-Anwendung Tools aufrufen soll, die eine andere hostet. Der Server-Starter exponiert die Tools des Dienstes, dem die Fähigkeit gehört. Die aufrufende KI-Anwendung braucht einen Client-Starter und einen Starter für ein Chat-Modell."
  - question: "Welchen Transport sollte ich für einen ersten Spring AI MCP Server nutzen?"
    answer: "Für ein lokales Tool, das der Client als Kindprozess startet, eignet sich STDIO. Wenn mehrere Clients oder Remote-Hosts sich verbinden, nutzen Sie Streamable HTTP und setzen Sie spring.ai.mcp.server.protocol=STREAMABLE explizit. Die Dokumentation kennzeichnet SSE seit Spring AI 2.0.0 als veraltet und wählt es ohne diese Eigenschaft als Standard."
  - question: "Ist ein Read-only-MCP-Tool ohne Authentifizierung sicher?"
    answer: "Nein. Read-only begrenzt, was ein Aufruf ändern kann, nicht, wer ihn ausführen darf. Laut Spring-AI-Dokumentation sind HTTP-Server-Transporte standardmäßig unauthentifiziert. Ergänzen Sie Authentifizierung, Autorisierung und Netzwerkbeschränkungen, bevor Sie einen Client verbinden."
  - question: "Wie ergänze ich eine menschliche Freigabe für zustandsändernde MCP-Tools?"
    answer: "Lassen Sie sie im ersten Server weg. Wenn Sie sie brauchen, nutzen Sie die Tool-Call-Bestätigung aus Spring AI 2.1: Sie hält die Tool-Calling-Schleife an, und ein Mensch darf den Aufruf erlauben oder ablehnen. Erzwingen Sie dieselbe Regel zusätzlich im Backend. Eine Bestätigung senkt Fehlbedienung, ersetzt aber keine Autorisierung und keine Rate Limits."
  - question: "Ist das Spring-AI-MCP-Setup aus 2.1.1 mit älteren Beispielen kompatibel?"
    answer: "Nicht immer. Spring AI 2.0 hat die Spring-Transportklassen in Spring AI verschoben und SSE als veraltet markiert. Die Protokollrevision 2026-07-28 verlangt die MCP-Java-SDK-Linie 2.2.0 und MODERN auf beiden Seiten. Prüfen Sie die Upgrade-Hinweise und bringen Sie Client und Server auf dieselbe Protokollgeneration, bevor Sie ein älteres Beispiel übernehmen."
---

> **TL;DR:** Ein guter erster Spring AI MCP Server exponiert genau ein Read-only-Tool mit expliziter Allowlist, prüft jedes Argument, protokolliert jeden Aufruf und steht hinter einer echten Authentifizierung. Spring AI 2.1.1 liefert Server- und Client-Starter für Spring Boot sowie Annotationen, aber die HTTP-Server-Transporte sind standardmäßig unauthentifiziert. Beginnen Sie read-only und ergänzen Sie menschliche Freigaben, bevor Sie Tools für Zustandsänderungen anbieten.

Ein MCP-Server lässt einen KI-Assistenten Fähigkeiten aufrufen, die Ihre Anwendung bereits besitzt. Dieses Spring AI MCP Server Beispiel bleibt bewusst klein: ein einziges Read-only-Tool, das den Status genau einer Bestellung liefert. Die Host-Anwendung nutzt einen Spring AI MCP Client, um dieses Tool zu entdecken und sein Ergebnis an das Modell zu übergeben.

Die hier genannten Starter, Eigenschaften und Versionsgrenzen wurden am 25. Dezember 2026 gegen die Spring-AI-Referenzdokumentation 2.1.1 und die offiziellen Spring-AI-Beispiele geprüft. Beim Schreiben stand keine Java- oder Maven-Umgebung zur Verfügung. Code und Konfiguration stammen daher aus der Dokumentation, wurden nicht kompiliert oder ausgeführt und bleiben versionsabhängig.

## Was das Spring AI MCP Server Beispiel leistet

Ein MCP-Server ist ein Programm, das einer KI-Anwendung Tools, Ressourcen oder Prompts über das Model Context Protocol bereitstellt. Ein MCP-Client ist der Connector in dieser Anwendung, der den Server aufruft.

Nehmen Sie einen Support-Assistenten auf Basis von Spring AI an. Ein Mitarbeiter fragt: „Wo bleibt Bestellung 1042?“ Der Assistent soll Status und Versanddatum erhalten, mehr nicht. Er soll kein beliebiges SQL ausführen, keine Kundendaten durchsuchen und keinen generischen HTTP-Endpunkt aufrufen. Diese Fähigkeiten sind in anderen Systemen nützlich und als erstes MCP-Tool gefährlich.

Das Beispiel hat deshalb ein Tool: `get_order_status`. Der Bestellservice bleibt intern. Der MCP-Server verwaltet die Allowlist, validiert die Bestell-ID, liest die Bestellung mit einem Read-only-Zugang und schreibt ein Audit-Ereignis.

```mermaid
sequenceDiagram
    actor Agent
    participant Host as Spring-AI-Host
    participant Client as MCP-Client
    participant Server as MCP-Server
    participant Orders as Bestellservice

    Agent->>Host: "Wo bleibt Bestellung 1042?"
    Host->>Client: "Verfügbare Tools auflösen"
    Client->>Server: "tools/list"
    Server-->>Client: "Nur get_order_status"
    Host->>Client: "get_order_status aufrufen"
    Client->>Server: "tools/call mit orderId 1042"
    Server->>Server: "Eingabe und Aufruferkontext prüfen"
    Server->>Orders: "Read-only-Abfrage"
    Orders-->>Server: "Status und Versanddatum"
    Server->>Server: "Audit-Ereignis schreiben"
    Server-->>Client: "Status und Versanddatum"
    Client-->>Host: "Minimales Tool-Ergebnis"
    Host-->>Agent: "Bestellung 1042 wurde am 23. Dezember versandt"
```

Das Modell entscheidet, ob es das Tool aufruft und welches Argument es sendet. Es darf die Rechte des Tools nicht erweitern. Diese Trennung ist die zentrale Designentscheidung in diesem Artikel.

## Verantwortung von Server und Client

Die MCP-Spezifikation unterscheidet drei Rollen: Host, Client und Server. In Spring AI ist der Host Ihre KI-Anwendung. Der Client-Starter erzeugt je konfigurierter Verbindung einen Client, und der Server-Starter macht aus annotierten Beans einen MCP-Server.

| Komponente | Läuft in | Zuständig für | Darf nicht annehmen |
| --- | --- | --- | --- |
| Host-Anwendung | KI-Anwendung mit `ChatClient` | Auswahl der Server, Tools für das Modell, Pflicht zur Freigabe | Dass das Modell Tool und Argumente richtig wählt |
| MCP-Client | Im Host, einer pro Verbindung | Tool-Erkennung, `tools/call`, Timeouts, Weitergabe der Aufruferidentität | Dass die Protokollsitzung eine Sicherheitsgrenze pro Nutzer ist |
| MCP-Server | Spring-Boot-Dienst neben der Fähigkeit | Registrierung nur freigegebener Tools, Argumentprüfung, Backend-Aufruf mit minimalen Rechten, Audit-Ereignisse | Dass Tool-Hinweise oder Beschreibungen Sicherheit erzwingen |
| Backend-Service | Fachsystem hinter dem Server | Autorisierung des Lesens und Rückgabe nur erlaubter Daten | Dass Aufrufer vertrauenswürdige Filter oder rohe Queries senden |

Spring AI liefert diese Starter:

- Server: `spring-ai-starter-mcp-server` für STDIO, `spring-ai-starter-mcp-server-webmvc` und `spring-ai-starter-mcp-server-webflux`.
- Client: `spring-ai-starter-mcp-client` und `spring-ai-starter-mcp-client-webflux`. Die Referenzdokumentation empfiehlt für Produktionsumgebungen den Streamable-HTTP-Transport des WebFlux-Client-Starters.

Die Tool-Implementierung gehört auf den Server. Die aufrufende Anwendung braucht nur den Client-Starter und ein Modell. Wer die Seiten verwechselt, erhält Server, die mehr Tools registrieren als geplant, und Clients, die die falschen Tools einbinden.

## Verifizierte Konfiguration für Spring AI MCP

MCP ist eine Möglichkeit, ein Modell an bestehenden Code anzubinden. Für den größeren Zusammenhang lesen Sie [LLM-Integration für eine bestehende Spring-Boot-Anwendung](/de/blog/llm-integration-existing-spring-boot-application).

Spring AI 2.1 basiert laut Upgrade-Hinweisen auf Spring Boot 4.2, Spring AI 2.0 auf Spring Boot 4.1. Wenn Ihre Anwendung noch auf Spring Boot 3.x läuft, gehen Sie die [Spring-Boot-4-Migrationscheckliste](/de/blog/spring-boot-4-migration-checklist) durch, bevor Sie die MCP-Starter aktualisieren. Prüfen Sie diese Versionen, bevor Sie ein Snippet aus einem älteren Tutorial oder aus einem snapshot-basierten Beispiel übernehmen.

Spring AI unterstützt zwei Generationen des MCP-Protokolls. Die moderne Revision 2026-07-28 ist zustandslos und hat keinen `initialize`-Handshake. Legacy umfasst 2025-11-25 und ältere Versionen und wird weiterhin unterstützt. Beide Generationen können nicht miteinander sprechen. Die moderne Revision verlangt die MCP-Java-SDK-Linie 2.2.0 oder neuer, die Spring AI standardmäßig verwendet, und beide Seiten müssen mit `protocol: MODERN` zustimmen.

Das Beispiel unten nutzt die Legacy-Generation über Streamable HTTP. Der Server setzt `STREAMABLE`, der Client behält sein Standardprotokoll `LEGACY`. Wenn Ihr Unternehmen auf 2026-07-28 setzt, stellen Sie Server und Client-Verbindung jeweils auf `MODERN` um.

Fügen Sie die Starter hinzu und lassen Sie die Spring-AI-BOM die Versionen verwalten:

```xml
<!-- Server service: Spring MVC endpoint -->
<dependency>
  <groupId>org.springframework.ai</groupId>
  <artifactId>spring-ai-starter-mcp-server-webmvc</artifactId>
</dependency>

<!-- Host application: WebFlux client transport, recommended for production -->
<dependency>
  <groupId>org.springframework.ai</groupId>
  <artifactId>spring-ai-starter-mcp-client-webflux</artifactId>
</dependency>
```

Die MCP-Starter und ihre Eigenschaften sind für Spring AI 2.1.1 dokumentiert. Server-Sent Events (SSE) ist seit 2.0.0 veraltet. Ein WebMVC- oder WebFlux-Server ohne `protocol` wählt SSE, setzen Sie das Protokoll daher explizit.

### Server-Konfiguration

```yaml
spring:
  ai:
    mcp:
      server:
        protocol: STREAMABLE
        name: orders-mcp-server
        version: 1.0.0
        type: SYNC
        capabilities:
          tool: true
          resource: false
          prompt: false
          completion: false
        streamable-http:
          mcp-endpoint: /mcp
          max-sessions: 100
          session-idle-timeout: 10m
```

`mcp-endpoint`, `max-sessions` und `session-idle-timeout` sind dokumentierte Eigenschaften des Streamable-HTTP-Servers. WebMVC- und WebFlux-MCP-Endpunkte werden von Spring AI selbst nicht authentifiziert. Setzen Sie eine Sicherheitsschicht vor `/mcp` und exponieren Sie den Endpunkt nicht direkt ins Internet.

### Client-Konfiguration

```yaml
spring:
  ai:
    mcp:
      client:
        request-timeout: 10s
        streamable-http:
          connections:
            orders:
              url: http://orders-mcp.internal:8080
              endpoint: /mcp
```

Der Client-Schlüssel `spring.ai.mcp.client.streamable-http.connections.<name>.url` und sein Suffix `endpoint`, das standardmäßig `/mcp` lautet, sind dokumentierte Transporteigenschaften. Halten Sie `request-timeout` kürzer als das Timeout des Aufrufers, damit ein hängendes Tool eine Anfrage nicht unbegrenzt offen hält.

### Tool-Skizze

Das folgende Fragment zeigt die für Spring AI 2.1.1 dokumentierte Form der Annotationen. Es ist eine Skizze: Die Fachtypen und der Reader sind illustrativ, und die Methode wurde hier nicht kompiliert oder ausgeführt.

```java
@Component
class OrderStatusTools {

    private final OrderStatusReader orders;

    OrderStatusTools(OrderStatusReader orders) {
        this.orders = orders;
    }

    @McpTool(
        name = "get_order_status",
        description = "Return status and shipping date for one order the caller may read",
        annotations = @McpTool.McpAnnotations(
            readOnlyHint = true,
            destructiveHint = false,
            idempotentHint = true))
    OrderStatusView getOrderStatus(
            @McpToolParam(description = "Order ID, 1 to 12 digits", required = true)
            String orderId) {
        return orders.readForCurrentCaller(orderId);
    }
}
```

`@McpTool`-Methoden werden automatisch erkannt. Die Hinweisattribute beschreiben das Tool für Clients; Zugriffskontrolle sind sie nicht. In der Spring-AI-Dokumentation ist `destructiveHint` standardmäßig `true`. Ein reines Lesetool mit `readOnlyHint = true` und `destructiveHint = false` gibt Clients daher zutreffende Informationen. Die MCP-Spezifikation warnt zugleich, dass Tool-Beschreibungen und Annotationen eines nicht vertrauenswürdigen Servers nicht geglaubt werden sollten.

## Ein schmales Read-only-Tool entwerfen

Behandeln Sie jedes registrierte Tool als exponierte API. Sechs Kontrollen tragen in diesem Beispiel den Großteil der Sicherheit:

1. **Tool und dahinterliegende Operation per Allowlist freigeben.** Registrieren Sie `get_order_status` und sonst nichts. Liefern Sie keine Standardfunktionen wie `run_sql`, `http_get` oder vollständiges Order-CRUD mit. Wenn dieselbe Anwendung `ToolCallback`- oder `ToolCallbackProvider`-Beans definiert, etwa `@Tool`-Methoden in einem `MethodToolCallbackProvider`, exponiert der Server-Starter auch diese als Tools, sofern `spring.ai.mcp.server.tool-callback-converter=false` nicht gesetzt ist.
2. **Argumente vor jedem Backend-Aufruf prüfen.** Akzeptieren Sie nur eine Bestell-ID nach einem strengen Muster wie `^[0-9]{1,12}$`. Weisen Sie andere Eingaben ab, bevor sie Repository oder API-Client erreichen. Nutzen Sie parametrisierte Queries oder feste API-Pfade, niemals zusammengesetztes SQL oder URLs.
3. **Identität und Scope serverseitig ableiten.** Das Modell liefert die Bestell-ID. Mandant, Kunde oder Rolle darf es nicht liefern. Lesen Sie diese Werte aus dem authentifizierten Aufrufer oder dem eigenen, eng begrenzten Zugang des Servers.
4. **Nur die nötigsten Daten zurückgeben.** Liefern Sie Status und Versanddatum statt der ganzen Bestellzeile. Lassen Sie Adressen, Zahlungsdaten, interne Notizen und Stacktraces weg. Spring AI wandelt eine `RuntimeException` aus einer `@McpTool`-Methode in ein Fehlerergebnis um, das an das Modell zurückgeht. Exception-Texte dürfen daher keine Secrets oder internen Queries enthalten.
5. **Audit-Ereignisse getrennt von Debug-Logs schreiben.** Erfassen Sie Zeitstempel, authentifizierten Principal, Tool-Name, validierte Bestell-ID, Ergebnis, Request- oder Trace-ID und Serverversion. Protokollieren Sie auch Ablehnungen und ungültige Eingaben. Loggen Sie niemals Tokens, Prompts, vollständige Tool-Ergebnisse oder Zugangsdaten.
6. **Minimale Rechte durchgängig einhalten.** Geben Sie dem Server eine Read-only-Datenbankrolle oder einen API-Zugang, der auf die Bestellstatus-Sicht begrenzt ist. Beschränken Sie ausgehende Netzwerkverbindungen, damit ein Tool-Fehler nicht zum allgemeinen Request-Forwarder wird.

| Designbereich | Schwache Wahl | Sicherere Wahl in diesem Beispiel |
| --- | --- | --- |
| Tool-Oberfläche | Generische Query-, Fetch- oder vollständige Order-CRUD-Tools | Ein benanntes Read-only-Tool, `get_order_status` |
| Eingabe | Freitext-Query oder vom Modell gelieferte Mandanten-ID | Strenges Bestell-ID-Format; Aufrufer und Mandant kommen aus dem authentifizierten Kontext |
| Datenzugriff | Gemeinsamer Admin-Zugang | Read-only-Rolle, begrenzt auf die nötige Sicht oder API-Scopes |
| Ausgabe und Fehler | Vollständige Bestellzeile, SQL-Text, Stacktraces | Nur Status und Versanddatum, mit generischen Fehlern |
| Audit | Nur Debug-Log | Eigenes Ereignis für jeden erlaubten und abgelehnten Aufruf |
| Secrets | Schlüssel in Prompts, Tool-Argumenten oder committeter Konfiguration | Secret Store oder Umgebungsinjektion, niemals in Tool-Payloads |
| Zustandsänderungen | Standardmäßig exponiert | Nicht exponiert; spätere Tools brauchen Freigabe und Backend-Regeln |

### Menschliche Freigabe für Zustandsänderungen

Nehmen Sie `cancel_order` oder `refund_order` nicht in das erste Release auf. Sobald ein echter Anwendungsfall entsteht, behandeln Sie ihn als neue Autorisierungsentscheidung. Bleiben Sie bei einem eigenen Tool mit eigenem Scope, lehnen Sie standardmäßig ab, und lassen Sie einen Menschen den konkreten Aufruf freigeben, bevor er läuft.

Spring AI 2.1 hat die Tool-Call-Bestätigung eingeführt. Die Tool-Calling-Schleife hält an, die Anwendung zeigt einer Person die wartenden Aufrufe, und danach läuft sie mit Erlauben- oder Ablehnen-Entscheidungen weiter. Für Tools von MCP-Servern benennen Sie diese über die Konfiguration:

```properties
spring.ai.tools.confirmation.tools=cancel_order,refund_order
```

Verwenden Sie die Tool-Namen, die das Modell sieht, einschließlich eines Präfixes, das Ihr Client ergänzt. Eine Bestätigung reduziert versehentliche oder durch Prompt-Injection ausgelöste Aktionen. Sie ersetzt keine Backend-Autorisierung, keine Idempotenzschlüssel, keine Betragsgrenzen und keinen zweiten Prüfer bei hochwertigen Änderungen.

## Was MCP-Sicherheit nicht löst

Es gibt kein risikofreies MCP-Setup. Ein MCP-Tool exponiert eine Fähigkeit, und ein Read-only-Tool kann dennoch Daten preisgeben, wenn der falsche Aufrufer, Mandant oder Scope es erreicht. Die MCP-Spezifikation weist Implementierern Nutzereinwilligung, Tool-Sicherheit und Datenschutz zu. Ihre Seite mit Sicherheits-Best-Practices behandelt unter anderem Confused-Deputy-, Token-Passthrough-, SSRF-, Kompromittierungs- und Scope-Minimierungsrisiken.

Vier Spring-AI-Details sind vor der Produktion wichtig:

- **HTTP-Transporte starten offen.** Der Server-Starter verdrahtet den Endpunkt, erzwingt aber keine Authentifizierung und keine Autorisierung. Standardmäßig akzeptiert `/mcp` alle Anfragen, und die `Origin`-Prüfung ist nicht aktiviert. Selbst ein localhost-Server kann von einer Browserseite über Cross-Origin- oder DNS-Rebinding-Techniken erreicht werden. Nutzen Sie Spring Security, ein Gateway oder das Community-Projekt MCP Security als Grenze.
- **MCP Security wird von der Community gepflegt.** Die dokumentierten Module heißen `org.springaicommunity:mcp-server-security` und `mcp-client-security` und bieten OAuth 2.0 sowie API-Key-Unterstützung. Die Dokumentation nennt Einschränkungen: nur WebMVC-Server, kein SSE, kein WebFlux, keine opaken Tokens und nur synchrone Clients. Das Projekt liegt außerhalb der Support- und Security-Richtlinien von Spring AI. Prüfen Sie daher das Repository, bevor Sie es einsetzen.
- **Eine Legacy-Client-Bean wird geteilt.** Automatisch konfigurierte `McpSyncClient`- und `McpAsyncClient`-Beans sind Singleton-Beans auf Anwendungsebene. `initialize` und `tools/list` laufen einmal mit der Identität, die beim Verbindungsaufbau verfügbar ist. Die Dokumentation stellt klar, dass die MCP-Sitzung keine Grenze pro Nutzer ist. Nutzen Sie Credentials pro Anfrage nur, wenn der Server jeden Aufruf autorisiert. Oder wechseln Sie zu modernem Client-Scoping, wenn Sie Isolation pro Nutzer brauchen.
- **Tool-Ausgaben sind untrusted Input für das Modell.** Ein kompromittierter oder fehlerhafter Server kann Text zurückgeben, der das Modell steuert, genau wie es ein Nutzer-Prompt kann. Behalten Sie Validierung, Autorisierung und Logging auf Ihrem Server. Zeigen Sie Menschen, welche Tools aktiv sind und was aufgerufen wird.

MCP ersetzt Ihre Betriebsbasis nicht. Die [Produktionsreife-Checkliste für Spring Boot](/de/blog/spring-boot-production-readiness-checklist) behandelt Probes, Timeouts, Secret-Handling und Release-Prüfungen, die dieser Artikel auslässt.

Gehen Sie vor dem Anbinden eines echten Assistenten diese kurze Rollout-Liste durch:

1. Prototyp über STDIO lokal oder Streamable HTTP an eine interne Schnittstelle hinter einem authentifizierten Proxy gebunden.
2. Ein Read-only-Tool registrieren und nicht genutzte Fähigkeiten deaktivieren.
3. Ungültige IDs, mandantenfremde IDs, fehlende Authentifizierung und abgelehnte Aufrufe testen. Prüfen Sie, dass jeder Fall ein sicheres Ergebnis und ein Audit-Ereignis liefert.
4. Logs und Ergebnisse auf personenbezogene Daten und Secrets prüfen, bevor Sie einen Schreibpfad aktivieren.
5. Tools für Zustandsänderungen zuletzt ergänzen, mit ausdrücklicher Bestätigung und Durchsetzung im Backend.

Wenn Sie eine zweite Meinung brauchen, bevor Sie interne Dienste über MCP exponieren, bietet Shahriar gezielte Reviews über [consulting](/de/consulting) an.

## Referenzen

- [Spring AI: Model Context Protocol im Überblick](https://docs.spring.io/spring-ai/reference/mcp/index.html)
- [Spring AI: MCP Client Boot Starter](https://docs.spring.io/spring-ai/reference/mcp/client/index.html)
- [Spring AI: MCP Client Transports](https://docs.spring.io/spring-ai/reference/mcp/client/transports.html)
- [Spring AI: MCP Server Boot Starter](https://docs.spring.io/spring-ai/reference/mcp/server/index.html)
- [Spring AI: Streamable-HTTP-MCP-Server](https://docs.spring.io/spring-ai/reference/mcp/server/streamable-http.html)
- [Spring AI: MCP Server Annotations](https://docs.spring.io/spring-ai/reference/mcp/annotations/server.html)
- [Spring AI: Using MCP Tools](https://docs.spring.io/spring-ai/reference/tools/mcp.html)
- [Spring AI: Tool Call Confirmation](https://docs.spring.io/spring-ai/reference/tools/confirmation.html)
- [Spring AI: MCP Security (Community)](https://docs.spring.io/spring-ai/reference/mcp/security.html)
- [Spring AI: Upgrading to 2.1](https://docs.spring.io/spring-ai/reference/upgrading/spring-ai-2-1.html)
- [Spring AI: MCP Changes in 2.0](https://docs.spring.io/spring-ai/reference/upgrading/mcp-2-0.html)
- [Spring AI Examples: Standard-MCP-Client-Starter](https://github.com/spring-projects/spring-ai-examples/tree/main/model-context-protocol/client-starter/starter-default-client)
- [Spring AI Examples: WebFlux-Weather-Server-Starter](https://github.com/spring-projects/spring-ai-examples/tree/main/model-context-protocol/weather/starter-webflux-server)
- [MCP-Spezifikation 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28)
- [MCP-Spezifikation: Tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)
- [MCP-Spezifikation: Security Best Practices](https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices)
- [MCP-Dokumentation: Architekturüberblick](https://modelcontextprotocol.io/docs/learn/architecture)
