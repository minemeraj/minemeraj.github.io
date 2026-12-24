---
title: "Was ist eine SBOM und warum sollte sich Ihr Team dafür interessieren?"
meta_title: "Was ist eine SBOM?"
description: "Eine verständliche Einführung in Software-Stücklisten: was sie enthalten, wie Teams sie nutzen und was sie nicht beweisen."
date: 2026-12-10T09:00:00Z
image: "/images/de/tutorial-sbom-basics.svg"
categories: ["Software Supply Chain Security"]
author: "Shahriar Robbani"
tags: ["sbom", "security"]
draft: false
---

Eine SBOM, oder Software Bill of Materials, ist ein maschinenlesbares Verzeichnis der Komponenten, aus denen eine Software besteht. Man kann sie sich wie eine Zutatenliste für ein Release vorstellen.

Statt zu raten, welche Version einer Bibliothek im letzten Monat ausgeliefert wurde, kann Ihr Team sie nachschlagen.

## Was eine SBOM üblicherweise enthält

Für eine typische Anwendung hält eine SBOM Folgendes fest:

- Direkte und transitive Abhängigkeiten
- Komponentennamen und -versionen
- Paketkennungen und Lieferanteninformationen
- Beziehungen zwischen Komponenten
- Lizenz- und Hash-Informationen, sofern verfügbar

Moderne Formate wie CycloneDX und SPDX machen diese Daten zwischen Werkzeugen übertragbar.

## Wie Teams sie nutzen

Der häufigste Anwendungsfall ist die Reaktion auf Schwachstellen. Sobald eine neue Sicherheitsmeldung veröffentlicht wird, kann ein Team Komponentenverzeichnisse durchsuchen, um herauszufinden, welche Produkte und Versionen die betroffene Bibliothek möglicherweise enthalten.

SBOMs unterstützen außerdem:

- Lizenzprüfungen und Due Diligence bei Open Source
- Beschaffung und Sicherheitsfragebögen von Kunden
- Incident Response und Risikobewertungen der Lieferkette
- Reproduzierbarkeitsprüfungen über Builds hinweg

## Was eine SBOM Ihnen nicht sagt

Eine SBOM ist ein Nachweis, kein Urteil.

Sie beweist nicht, dass jede ausgelieferte Binärdatei erfasst wurde. Sie beweist nicht, dass eine verwundbare Komponente in Ihrem Produkt erreichbar oder ausnutzbar ist. Und sie trifft keine regulatorischen Entscheidungen für Sie.

Ein guter Workflow kombiniert das Verzeichnis mit Schwachstelleninformationen und menschlicher Prüfung. Das Verzeichnis grenzt die Suche ein. Ingenieure ermitteln die tatsächlichen Auswirkungen.

## Einstieg ohne großes Programm

Fangen Sie klein an:

1. Wählen Sie eine Anwendung und eine Release-Pipeline aus.
2. Erzeugen Sie eine SBOM automatisch als Teil des Builds.
3. Validieren Sie die Datei und speichern Sie sie mit den Release-Artefakten.
4. Importieren Sie sie in ein Monitoring-Werkzeug und prüfen Sie, was erscheint.
5. Halten Sie fest, wer einem Fund nachgeht und wie er geschlossen wird.

Sobald das für ein Produkt funktioniert, wiederholen Sie es. Beständigkeit ist wichtiger als ein perfektes Verzeichnis am ersten Tag.
