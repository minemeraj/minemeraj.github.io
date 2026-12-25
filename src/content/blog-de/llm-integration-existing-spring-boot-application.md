---
title: "LLM-Integration in bestehende Spring-Boot-Anwendungen: Architektur vor der Demo"
meta_title: "LLM-Integration mit Spring Boot: Architektur zuerst"
description: "LLM-Integration mit Spring Boot: Checkliste für Gateway, RAG, Tool Calling, Freigaben, Daten und Audit, bevor Sie KI integrieren."
date: 2026-12-25T07:00:00Z
updated: 2026-12-25T07:00:00Z
image: "/images/de/tutorial-llm-existing-app.svg"
categories: ["AI Engineering"]
author: "Shahriar Robbani"
tags: ["spring-boot", "llm", "ai-engineering", "rag", "architecture"]
keywords:
  - "llm integration spring boot"
  - "ki in bestehende anwendung integrieren"
  - "spring ai architektur"
  - "rag oder tool calling"
  - "llm gateway"
draft: false
faqs:
  - question: "Wie lange dauert die LLM-Integration in eine bestehende Spring-Boot-Anwendung?"
    answer: "Ein schmaler Read-only-Pilot passt für einen Workflow und ein kleines Team in zwei bis drei Wochen. Produktionsreife hängt von Datenschutzprüfung, Freigabe-Design, Evaluierungsqualität und Betriebsverantwortung ab; behandeln Sie das Pilotfenster deshalb als Planungseinheit und nicht als Liefergarantie."
  - question: "Sollen LLM-Aufrufe über den Browser oder über das Spring-Boot-Backend laufen?"
    answer: "Über das Backend. Es schützt Provider-Credentials, erzwingt Nutzer- und Tenant-Berechtigungen, wendet Retry- und Fallback-Regeln an und schreibt einen Audit-Trail. Ein direkter Browser-Aufruf legt den Key offen und entfernt diese Kontrollen."
  - question: "Brauche ich für mein erstes Spring-Boot-KI-Feature RAG oder Tool Calling?"
    answer: "RAG passt, wenn Nutzer Antworten auf Basis eines Dokumentensatzes brauchen. Read-only Tool Calling passt, wenn Antworten von aktuellen Anwendungsdaten wie Konto- oder Ticketstatus abhängen. Viele Piloten starten mit einem von beidem oder mit reinem Prompting und strukturierter Ausgabe und ergänzen mehr nur, wenn das Evaluierungs-Set eine Lücke zeigt."
  - question: "Macht EU-Hosting die LLM-Integration DSGVO- oder AI-Act-konform?"
    answer: "Nein. EU-Hosting kann einige Übermittlungs- und Exponierungsrisiken senken, ersetzt aber weder Rechtsgrundlage, Auftragsverarbeitungsvertrag nach Artikel 28, gegebenenfalls Übermittlungsprüfung, Aufbewahrungs- und Löschregeln noch die Prüfung der AI-Act-Risikoklasse. Compliance ist eine rechtliche und organisatorische Bewertung, kein Hosting-Feature."
  - question: "Welche Spring-AI-Version sollte ein Spring-Boot-4-Team nutzen?"
    answer: "Stand 25. Dezember 2026 ist Spring AI 2.1.1 das aktuelle Release auf Maven Central, und die Spring-AI-2.1-Dokumentation verlangt Java 17 oder neuer und Spring Boot 4.2.x. Pinnen Sie die BOM-Version, lesen Sie die Upgrade Notes und halten Sie Modell- und Prompt-Versionen unter Change Control."
---

> **TL;DR:** LLM-Integration in eine bestehende Spring-Boot-Anwendung gehört ins Backend, hinter die eigene Orchestrierung und Policy-Prüfung. Starten Sie read-only, führen Sie jeden Modellaufruf über ein Gateway mit klaren Timeout- und Retry-Budgets und verlangen Sie menschliche Freigabe vor Schreib-, Versand- oder Löschaktionen. EU-Hosting senkt Risiken, ersetzt aber keine Datenschutzprüfung.

## Warum die Architektur vor der Demo kommt

Eine Demo, die einen Prompt aus einem Controller an einen Modellanbieter schickt, ist in Minuten gebaut. Die LLM-Integration in eine bestehende Anwendung dauert länger, weil die schwierigen Fragen neben dem Modell liegen: Welche Daten dürfen das System verlassen? Wer darf eine Aktion auslösen? Was passiert bei einem Timeout? Und wie belegen Sie später, was das Modell gesehen und erzeugt hat? Spring AI ruft ein Modell in wenigen Zeilen auf. Die Architektur um diesen Aufruf entscheidet, ob ein Pilot Security-, Rechts- und Betriebsprüfung übersteht.

Dieser Leitfaden ist eine Architektur-Checkliste für die LLM-Integration mit Spring Boot, wenn Sie KI in eine bestehende Anwendung integrieren wollen. Er setzt eine bestehende Anwendung mit Benutzern, Rollen, Transaktionsdaten und einem Production-Runbook voraus. Referenz ist Spring AI 2.1; Quellenstand ist der 25. Dezember 2026. Snippets sind illustrativ, aus der Referenz übernommen und weder kompiliert noch ausgeführt.

Spring AI 2.1.x setzt Java 17 oder neuer und Spring Boot 4.2.x voraus, laut [Projekt-Setup-Dokumentation](https://docs.spring.io/spring-ai/reference/get-started/project-setup.html). Teams auf Spring Boot 3.x sollten zuerst das Upgrade planen; die [Spring Boot 4 Migration Checkliste](/de/blog/spring-boot-4-migration-checklist) deckt diese Arbeit ab.

## Referenzarchitektur für eine bestehende Spring-Boot-Anwendung

Die bestehende Anwendung bleibt die einzige Vertrauensgrenze. Der Client spricht mit Ihrem Backend, und das Backend entscheidet, was das Modell und was Ihre Daten erreicht.

```mermaid
flowchart TD
    C["Client in the existing application"] --> B["Backend orchestration: ChatClient and advisors"]
    B --> P{"Policy and approval gate"}
    P -->|"model call allowed"| G["Model gateway: timeouts, retry budget, fallback"]
    P -->|"data access allowed"| R["Retrieval and tools: RAG advisor, allowlisted tools, MCP"]
    P -->|"write, send, delete"| H["Human approval queue"]
    H -->|"approved"| R
    H -->|"denied"| B
    G --> L["LLM provider: EU-hosted where required"]
    L --> B
    R -->|"scoped query or approved command"| D[("Application data: database, search index, documents")]
    D --> R
    R --> B
    B --> A["Audit and evaluation record: prompt version, model, sources, decision"]
    A --> E["Evaluation suite and cost and latency review"]
    B --> O["Micrometer metrics and traces"]
```

Der Anfragepfad folgt vier Regeln:

1. Die Backend-Orchestrierung baut den Prompt aus versionierten Templates und ruft das Modell über `ChatClient` auf. Provider-Keys bleiben serverseitig.
2. Das Policy-Gate prüft Rolle, Tenant, Datenklasse und Aktion. Read-only-Arbeit läuft durch; Schreib-, Versand- und Löschaktionen warten auf eine Person.
3. Das Modell-Gateway besitzt Credentials, Timeouts, Retry-Budgets, Circuit Breaking und freigegebene Fallbacks.
4. Retrieval und Tools erreichen Daten über abgegrenzte Schnittstellen: RAG-Advisors injizieren Dokumente; Tools rufen allowlistete Services mit validierten Argumenten auf. Audit-Einträge erfassen Prompt-Version, Modell, Quellen, Freigaben, Tokens und Latenz.

Spring AI deckt drei Teile ab. [`ChatClient`](https://docs.spring.io/spring-ai/reference/api/chatclient.html) stellt die Fluent-API für Modellaufrufe und die Advisor-Kette bereit. [RAG-Advisors](https://docs.spring.io/spring-ai/reference/api/retrieval-augmented-generation.html) injizieren abgerufene Dokumente. [Tool Calling](https://docs.spring.io/spring-ai/reference/api/tools.html) läuft über `ToolCallingAdvisor`, und die Anwendung führt jeden Aufruf selbst aus; das Modell erhält nie direkten Zugriff auf die APIs hinter Ihren Tools.

Tool-Quellen können interne Services oder MCP-Server sein. Die [MCP-Spezifikation 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28) definiert JSON-RPC-Kommunikation zwischen Hosts, Clients und Servern, die Tools, Ressourcen und Prompts bereitstellen, und verlangt ausdrückliche Zustimmung der Nutzer, bevor ein Host ein Tool aufruft. Behandeln Sie jeden MCP-Server als Supply-Chain-Abhängigkeit; [Spring AI MCP Server und Client Beispiel](/de/blog/spring-ai-mcp-server-client-example) zeigt ein konkretes Setup.

## Architektur-Checkliste für die LLM-Integration

Klären Sie fünf Bereiche, bevor Sie Produktionscode schreiben. Jeder davon kann ein Pilot-Review spät stoppen.

### Ein Modell-Gateway zwischen Anwendung und Anbieter setzen

Leiten Sie Modell-Traffic über eine interne Schnittstelle: eine Spring-Bean um `ChatClient`, einen separaten Service oder ein verwaltetes Gateway. Microsofts [Gateway-Leitfaden](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/generative-ai-gateway-multiple-models) behandelt Zuverlässigkeit, Sicherheitssegmentierung, Observability und Quotas; das [GenAI-Gateway-Playbook](https://learn.microsoft.com/en-us/ai/playbook/solutions/generative-ai/genai-gateway) ergänzt Authentifizierung, Rate Limiting und Datenschutz-Kontrollen.

- Provider-Credentials bleiben serverseitig, pro Umgebung getrennt und rotiert.
- Setzen Sie ein Timeout pro Versuch und eine Gesamtfrist pro Anfrage.
- Begrenzen Sie Retries mit Backoff und Jitter, beachten Sie `Retry-After` bei HTTP 429 und wiederholen Sie nicht-idempotente Aktionen nie blind.
- Nutzen Sie einen Circuit Breaker und explizite Fallbacks: ein günstigeres Modell, eine gecachte Antwort oder ein Fehler. Vermeiden Sie Failover zwischen Modellversionen.
- Begrenzen Sie Tokens und Anfragen pro Nutzer, Tenant und Feature ([OWASP LLM06:2026](https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/)).

Spring-AI-Retry-Einstellungen hängen vom Anbieter ab. [`spring.ai.retry`](https://docs.spring.io/spring-ai/reference/resilience/retry.html) gilt nur für Integrationen, die Springs Retry-Unterstützung nutzen, und erlaubt standardmäßig 10 Retries nach dem ersten Aufruf. OpenAI nutzt `spring.ai.openai.max-retries` (Standard 3); Anthropic nutzt `spring.ai.anthropic.max-retries` (SDK-Standard 2). Legen Sie diese Budgets explizit fest; Defaults können Latenz und Kosten vervielfachen.

### RAG, Tool Calling oder keins von beidem wählen

RAG setzt abgerufene Dokumentpassagen in den Prompt. Tool Calling lässt das Modell eine benannte Anwendungsfunktion anfordern, und Ihr Code entscheidet, ob sie läuft. RAG liefert Kontext; Tool Calling kann zusätzlich eine Aktion auslösen, aber nur, weil Ihre Anwendung sie ausführt.

| Bedarf | Beste Wahl | Warum und worauf achten |
| --- | --- | --- |
| Antworten aus Dokumenten | RAG | Belegte Passagen mit Quell-IDs; auf Berechtigungsfilter, veraltete Inhalte und Prompt Injection achten |
| Live-Daten wie Konto- oder Ticketstatus | Read-only Tool Calling | Aktuelle Werte und auditierbare Aufrufe; auf Tool-Berechtigungen, Argumentvalidierung und Rate Limits achten |
| Faktenwissen plus Live-Daten | RAG plus Read-only-Tools | Kontext plus aktuelle Fakten; mehr Pfade zu testen |
| Klassifikation, Extraktion oder Zusammenfassung | Prompt mit strukturierter Ausgabe | Oft ohne Retrieval oder Tools; auf Schema-Validierung und Qualitätsmessung achten |
| Verhalten, das Prompting nicht erreicht | Fine-Tuning | Ändert Verhalten, nicht den Datenzugriff; auf Lifecycle-Kosten und Evaluierungsaufwand achten |

In Spring AI hängt `QuestionAnswerAdvisor` ein Ähnlichkeits-Suchergebnis an den Prompt an; `RetrievalAugmentationAdvisor` ergänzt modulare Flows mit Query Rewriting, Filtering und Post-Processing. Beide legen die verwendeten Dokumente in den `ChatResponse`-Metadaten für Zitate ab. Die Standard-Ablehnung bei leerem Kontext sollten Sie beibehalten, solange die Evaluation keinen Grund zur Änderung zeigt.

### Berechtigungen und menschliche Freigabe vor Nebenwirkungen erzwingen

Gehen Sie davon aus, dass das Modell manipuliert werden kann. OWASP [LLM01:2026](https://genai.owasp.org/llm2026/llm012026-prompt-injection/) findet heute keine zuverlässige Prävention gegen Prompt Injection und empfiehlt architektonische Schutzmaßnahmen; [LLM03:2026](https://genai.owasp.org/llm2026/llm032026-excessive-agency/) nennt übermäßige Funktionalität, Berechtigungen und Autonomie als Ursachen.

- Starten Sie read-only. Das erste Release bietet keine Create-, Update-, Delete-, Send- oder Execute-Tools.
- Erzwingen Sie Autorisierung für den authentifizierten Nutzer, Tenant und Rolle in Anwendungscode und Downstream-Systemen. Fragen Sie das Modell nicht, ob eine Aktion erlaubt ist; OWASP nennt das Complete Mediation.
- Halten Sie Tools schmal, mit festen Schemas und Allowlists, führen Sie sie mit Least-Privilege-Credentials aus und loggen Sie jeden Aufruf. Stellen Sie nie ein generisches SQL-, HTTP-, Shell- oder Datei-Tool bereit.
- Verlangen Sie menschliche Freigabe vor jeder Schreib-, Versand-, Lösch- oder extern sichtbaren Aktion. Zeigen Sie die exakte Aktion und ihre Argumente, keine vom Modell geschriebene Zusammenfassung.

Spring AI 2.1 unterstützt die Freigabe direkt. Ein mit `@Tool(requiresConfirmation = true)` markiertes Tool pausiert die Tool-Calling-Schleife, bevor ein Aufruf aus dieser Antwort läuft; offene Aufrufe gehen an Ihre Anwendung zurück, die Allow- oder Deny-Entscheidungen sammelt und mit den Ergebnissen fortsetzt. `ToolCallConfirmationPolicy` kann die Bestätigung per Tool-Namen verlangen, etwa für MCP-Tools, die Sie nicht besitzen. Eingabe-Guardrails wie [`SafeGuardAdvisor`](https://docs.spring.io/spring-ai/reference/resilience/guardrails.html) sind nur einfache Substring-Filter, keine primäre Kontrolle.

### Datengrenzen ziehen und Quellen zitieren

Klassifizieren Sie Daten, bevor sie einen Prompt erreichen: Prompts, abgerufene Dokumente, Tool-Ergebnisse und Gesprächsspeicher können personenbezogene, vertrauliche oder regulierte Daten enthalten. Legen Sie pro Feature fest, welche Datenklassen welches Deployment erreichen dürfen, was geloggt wird, wie lange es aufbewahrt wird und wie Löschungen Gespräche, Evaluierungs-Sets und Vektorindizes erreichen.

Wo personenbezogene Daten im Spiel sind, bevorzugen Sie EU-gehostete Deployments mit Vertragsbedingungen, die zu Ihrer Auftragsverarbeitung passen. EU-Hosting allein ist keine rechtliche Garantie: Nach DSGVO müssen Verantwortliche Auftragsverarbeiter einsetzen, die ausreichende Garantien bieten, und sie an dokumentierte Weisungen binden ([Artikel 28](https://eur-lex.europa.eu/eli/reg/2016/679)), und Übermittlungen außerhalb des EWR brauchen eine gültige Grundlage nach Kapitel V ([Artikel 44](https://eur-lex.europa.eu/eli/reg/2016/679)). Der Hosting-Standort klärt weder Rechtsgrundlage noch Rollen von Verantwortlichem und Auftragsverarbeiter, Unterauftragsverhältnisse, Aufbewahrung oder die Frage, ob eine Datenschutz-Folgenabschätzung nötig ist. Der [EU AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) ergänzt einen risikobasierten Rahmen mit gestufter Zeitachse. Dies ist keine Rechtsberatung und keine Compliance-Garantie; lassen Sie den Pilot von Rechtsberatung und Ihrem DPO prüfen.

Verlangen Sie Quellenangaben, wenn eine Antwort auf abgerufenen Dokumenten beruht. Zeigen Sie Dokument-IDs, Titel, Versionen und Links neben der Antwort an und prüfen Sie, ob zitierte IDs im abgerufenen Set vorkommen. Ein Zitat belegt, dass ein Dokument abgerufen wurde, nicht dass der Satz daraus folgt; leiten Sie kritische oder unbelegte Antworten an einen Menschen weiter.

### Prompts, Evaluation, Audit, Kosten und Latenz explizit machen

Versionieren Sie Prompts, Modellversionen und Tool-Schemas in der Versionsverwaltung und hängen Sie eine Versions-ID an jede Interaktion. Microsofts [Baseline-Chat-Referenzarchitektur](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/architecture/baseline-microsoft-foundry-chat) wendet dieselbe Regel auf Agenten an.

Protokollieren Sie pro Interaktion einen Audit-Eintrag: Prompt- und Modellversion, Feature, Tenant- und Nutzer-ID, abgerufene Dokument-IDs, Tool-Namen und Argumente, Freigabeentscheidung und Freigeber, Tokens, Latenz und Ergebnis. Rohe Prompts und Completions gehören nicht in allgemeine Logs, es sei denn, ein dokumentierter, zugriffsgeschützter Bedarf besteht. [Spring AI Observability](https://docs.spring.io/spring-ai/reference/observability/index.html) erfasst Micrometer-Observations und `gen_ai.client.token.usage` und lässt Prompt-, Completion- und Tool-Inhalte standardmäßig weg.

Bauen Sie vor dem Pilot ein Evaluierungs-Set: ein paar Dutzend echte Fragen mit bekannten Antworten, erwarteten Quellen sowie Fällen mit fehlenden Daten, falschem Tenant, Prompt Injection und Provider-Fehlern. Lassen Sie es bei jeder Änderung an Prompt, Modell oder Retrieval laufen. Die [Spring-AI-Evaluation](https://docs.spring.io/spring-ai/reference/evaluation/index.html) enthält ein `Evaluator`-Interface, Evaluatoren für Relevanz und faktische Genauigkeit sowie LLM-as-a-Judge. Kombinieren Sie Scores mit menschlicher Prüfung; auch ein Judge-Modell kann falsch liegen.

Setzen Sie Kosten- und Latenzziele pro Feature, bevor Sie ein Modell wählen. Verfolgen Sie Tokens pro Feature, Tenant und Modell und messen Sie Retries, Fallbacks, Tool-Aufrufe und Freigabe-Wartezeit getrennt. Begrenzen Sie Output-Tokens und Kontextgröße und rechnen Sie Stückkosten mit Pilot-Traffic neu, bevor Sie skalieren. Die [Spring Boot Production Readiness Checkliste](/de/blog/spring-boot-production-readiness-checklist) deckt den Betrieb ab.

## Einen zwei- bis dreiwöchigen Pilot durchführen

Ein schmaler Pilot beantwortet eine Frage: Erreicht dieser Workflow eine messbare Qualitätslatte innerhalb der oben genannten Grenzen? Die Schritte passen in zwei bis drei Wochen für ein Team aus zwei bis vier Engineers, mit Security, Legal und Product für kurze Reviews.

1. Wählen Sie einen Read-only-Workflow mit benannter Nutzergruppe, vorhandener Baseline und messbarem Ergebnis. Gute Kandidaten beantworten Policy-Fragen aus kontrollierten Dokumenten, fassen einen Fall mit Quellenlinks zusammen oder entwerfen eine Antwort zur menschlichen Bearbeitung.
2. Schreiben Sie eine einseitige Datenlandkarte und bestätigen Sie die Plattform-Baseline: Datenklassen, Quellen, Aufbewahrung, Provider-Standort, Review-Owner, Java 17+ und Spring Boot 4.2.x. Stoppen Sie, wenn personenbezogene Daten nicht rechtmäßig an das Deployment gehen dürfen; planen Sie ein Upgrade, wenn die Plattform älter ist.
3. Bauen Sie ein Walking Skeleton: ein Endpoint, ein Backend-`ChatClient`, ein versionierter Prompt, ein Gateway-Interface, strukturierte Logs sowie Token- und Latenz-Metriken.
4. Ergänzen Sie Retrieval oder Read-only-Tools nur, wo sie nötig sind. Bevorzugen Sie vorhandene berechtigungsbewusste Suche; fügen Sie einen Vector Store nur hinzu, wenn die Evaluation zeigt, dass einfacheres Retrieval scheitert.
5. Implementieren Sie Policy-Gate und Freigabepfad vor jeder Nebenwirkung. Deaktivieren Sie Write-, Send- und Delete-Tools für den ganzen Pilot, wenn möglich.
6. Testen Sie Fehlerfälle: Provider-Timeout, HTTP 429, leeres Retrieval, überlange Eingaben, fehlerhafte Tool-Argumente, Cross-Tenant-Anfragen und Prompt Injection in abgerufenem Text oder Tool-Output. Prüfen Sie, dass das System fail-closed reagiert und keine Freigabe umgangen werden kann.
7. Frieren Sie ein Evaluierungs-Set mit erwarteten Antworten und Quellen ein und erfassen Sie eine Baseline, bevor Sie Prompts tunen. Bewerten Sie Qualität, Groundedness, Zitatkorrektheit, Verweigerungsverhalten und Latenz bei jeder Änderung.
8. Setzen Sie Token-, Request- und Ausgabenbudgets mit Alerts und legen Sie Retries, Fallbacks und Freigabezeit auf dasselbe Dashboard wie Modell-Latenz.
9. Halten Sie ein Mid-Pilot-Review mit Security, Legal oder der Datenschutzbeauftragten und Operations ab. Schließen Sie mit einer Go-, Iterate- oder Stop-Entscheidung, einem Architecture Decision Record, einem Runbook und benannten Ownern.

Zwei kurze Snippets zeigen die Konfigurationspunkte, die diese Checkliste explizit verlangt. Beide sind illustrativ, aus der Spring-AI-2.1-Dokumentation übernommen und für diesen Artikel weder kompiliert noch ausgeführt.

```xml
<dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>org.springframework.ai</groupId>
      <artifactId>spring-ai-bom</artifactId>
      <version>2.1.1</version>
      <type>pom</type>
      <scope>import</scope>
    </dependency>
  </dependencies>
</dependencyManagement>

<dependencies>
  <dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-starter-model-openai</artifactId>
  </dependency>
  <dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-vector-store-advisor</artifactId>
  </dependency>
</dependencies>
```

```properties
# Example budget: short retry window, no blind retry storm.
spring.ai.retry.max-attempts=2
spring.ai.retry.backoff.initial-interval=1s
spring.ai.retry.backoff.multiplier=2
spring.ai.retry.backoff.max-interval=8s
spring.ai.openai.max-retries=1

# Keep prompt and completion content out of telemetry by default.
spring.ai.chat.client.observations.log-prompt=false
spring.ai.chat.client.observations.log-completion=false
```

```java
class AccountTools {

    @Tool(description = "Read the current account status for a customer")
    String accountStatus(String customerId) {
        return accountService.status(customerId);
    }

    @Tool(description = "Send a payment reminder email to the customer",
          requiresConfirmation = true)
    String sendReminder(String customerId) {
        return mailService.sendReminder(customerId);
    }
}
```

Die Properties folgen den Anbieterregeln von oben: `spring.ai.retry.*` deckt nur Integrationen mit Springs Retry-Unterstützung ab, während OpenAI seinen eigenen `max-retries`-Key nutzt. Das Tool-Beispiel zeigt die Trennung, die das Policy-Gate erzwingt: Der Read-only-Lookup läuft, die Versandaktion pausiert für einen Menschen.

## Was Sie vermeiden sollten

- Rufen Sie einen Modellanbieter nicht aus dem Browser auf und stellen Sie MCP-Tools nicht dem Client bereit.
- Senden Sie keine ganzen Tabellen oder Dokumentensammlungen als Kontext.
- Fügen Sie Write-, Send- oder Delete-Tools nicht hinzu, weil sie die Demo verkürzen.
- Behandeln Sie abgerufenen Text oder Tool-Output nicht als vertrauenswürdige Anweisungen.
- Loggen Sie vollständige Prompts, Completions oder Tool-Ergebnisse nicht standardmäßig.
- Verstecken Sie Retries nicht bis zum Ablauf der Frist und wechseln Sie nicht still auf eine andere Modellversion.
- Stellen Sie EU-Hosting oder eine Anbieter-Zertifizierung nicht als Nachweis rechtlicher Compliance dar.

Für ein Review der Architektur oder der Pilot-Exit-Kriterien siehe [Consulting](/de/consulting).

## Referenzen

Quellen wurden am 25. Dezember 2026 geprüft. Die Spring-AI-Dokumentation entspricht Version 2.1.1.

1. [Spring AI: ChatClient](https://docs.spring.io/spring-ai/reference/api/chatclient.html)
2. [Spring AI: Retrieval Augmented Generation](https://docs.spring.io/spring-ai/reference/api/retrieval-augmented-generation.html)
3. [Spring AI: Tool Calling](https://docs.spring.io/spring-ai/reference/api/tools.html)
4. [Spring AI: Tool Call Confirmation](https://docs.spring.io/spring-ai/reference/tools/confirmation.html)
5. [Spring AI: Retry](https://docs.spring.io/spring-ai/reference/resilience/retry.html)
6. [Spring AI: Guardrails](https://docs.spring.io/spring-ai/reference/resilience/guardrails.html)
7. [Spring AI: Observability](https://docs.spring.io/spring-ai/reference/observability/index.html)
8. [Spring AI: Evaluation and Testing](https://docs.spring.io/spring-ai/reference/evaluation/index.html)
9. [Spring AI: Project Setup](https://docs.spring.io/spring-ai/reference/get-started/project-setup.html)
10. [MCP Specification 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28)
11. [Microsoft: Gateway in front of model deployments](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/generative-ai-gateway-multiple-models)
12. [Microsoft: GenAI gateway solution](https://learn.microsoft.com/en-us/ai/playbook/solutions/generative-ai/genai-gateway)
13. [Microsoft: Baseline Foundry chat architecture](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/architecture/baseline-microsoft-foundry-chat)
14. [OWASP LLM01:2026 Prompt Injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)
15. [OWASP LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/)
16. [OWASP LLM06:2026 Unbounded Consumption](https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/)
17. [GDPR, Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679)
18. [European Commission: AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
19. [Maven Central: spring-ai-bom metadata](https://repo.maven.apache.org/maven2/org/springframework/ai/spring-ai-bom/maven-metadata.xml)
