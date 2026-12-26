---
id: doc-16
title: Marketing-First Outreach Plan and Batch 1 Prospect Sheet
type: specification
created_date: '2026-12-26 14:11'
updated_date: '2026-12-26 15:25'
---
# Marketing-First Outreach Plan and Batch 1 Prospect Sheet

Date: 2026-12-26
Status: Batch 1 for owner review; do not send
Purpose: B2B consulting outreach for the free 30-minute Spring Boot build-file check
Related: `doc-15` (proof-lab plan; marketing gate now before Phase 1), `doc-17` (German drafts, batch 1)

## 1. Plan correction

The owner asked for marketing before building a large lab. `doc-15` now has a marketing gate before Phase 1.

Order:

1. Research 60 German companies in three batches of 20.
2. Show each batch to the owner. Continue only after approval.
3. Owner decides which prospects to contact and through which public business route. The agent never sends messages and never logs in to LinkedIn or any other account.
4. Owner decides whether outreach runs before or alongside the flagship baseline.
5. Start the flagship lab only after that decision.

Batch 1 is below. Batch 2 and batch 3 stay paused until the owner reviews this sheet and `doc-17`.

## 2. Method and limits

- Sources used: public company GitHub organisation pages, raw `pom.xml`/`build.gradle` files, public company websites, public legal pages, and official contact pages.
- Date seen for every GitHub signal: 2026-12-26.
- Signal means a public repository owned by the company organisation. It does not prove the company runs that version in production.
- Company size was not verified from a public company source in this batch. All size fields say "unverified".
- No email addresses were guessed. Contact routes are company contact forms or public legal/contact pages.
- No private persons, home addresses, or personal social profiles are included. Decision-maker titles are likely role titles only, not named people.
- `devolo/hawkbit` is a fork. It is flagged in the sheet and must not be treated as production evidence.
- GitHub organisation repository pages show only the first 30 repositories. Larger or older organisations may contain more Spring Boot repositories not scanned in this batch.
- All 20 rows are status "new".

Spring Boot OSS support context, verified from `https://spring.io/projects/spring-boot#support` as of 2026-12-26:

- 4.2.x: 2027-12
- 4.1.x: 2027-07
- 4.0.x: 2026-12
- 3.5.x: 2026-06
- 3.4.x: 2025-12
- 3.3.x: 2025-06
- 2.7.x: 2023-06

Support dates are used in drafts only for versions listed above. For older versions, drafts state the version without a support date.

## 3. Batch 1 prospect sheet

Priority order: Aachen, then Köln, Düsseldorf, then rest of NRW, then rest of Germany. Only verified public signals are shown.

| company | website | city | approx. size | signal | exact source link | version seen | date seen | likely decision-maker title | public business contact route | fit score 1-5 and one-line reason | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| devolo solutions GmbH | https://www.devolo.global/ | Aachen | unverified | Fork `devolo/hawkbit` of Eclipse hawkBit; `pom.xml` uses Spring Boot 2.7.17 | https://github.com/devolo/hawkbit/blob/HEAD/pom.xml | 2.7.17 | 2026-12-26 | CTO / Leiter Softwareentwicklung | https://www.devolo.com/en/support/direct-contact (official contact form; business route unverified) | 4 — NRW company with public fork on 2.7.17; fork origin and maintenance unclear | new |
| Qvest Digital AG | https://www.qvest.com/ | Bonn | unverified | `spring-boot2-sample-webflux` is a public Spring Boot 2 sample | https://github.com/qvest-digital/spring-boot2-sample-webflux/blob/HEAD/build.gradle | 2.0.2.RELEASE | 2026-12-26 | CTO / Head of Development | https://www.qvest.com/de/kontakt | 3 — very old 2.0.2 demo; legacy signal, not product code | new |
| predic8 GmbH | https://www.predic8.de/ | Bonn | unverified | Org `membrane` has multiple Spring Boot 2.x repos: `msa-catalogue`, `postgres-operator-monitor`, `spring-boot-starter-web-logging`, `rest-graphql-grpc-performanz` | https://github.com/membrane/msa-catalogue/blob/HEAD/pom.xml | 2.1.10.RELEASE (others: 2.5.2, 2.2.2.RELEASE, 2.6.4) | 2026-12-26 | Geschäftsführer / Technische Leitung | https://www.predic8.de/kontakt/ | 5 — API/integration consultancy with several public Spring Boot 2.x repos; direct match to upgrade offer | new |
| 52°North Spatial Information Research GmbH | https://52north.org/ | Münster | unverified | Several public modules: `sensorweb-server-db-model` uses 2.7.7; `sensorweb-server-dao-impl` 3.5.14; `sensorweb-server-helgoland-adapters` 3.5.16; `pegelonline-kafka-consumer` 4.0.6 | https://github.com/52North/sensorweb-server-db-model/blob/HEAD/pom.xml | 2.7.7 (others: 3.5.14, 3.5.16, 4.0.6) | 2026-12-26 | Technische Leitung / CTO | https://52north.org/about-us/contact-us/ | 5 — public modules on 2.7.7 and 3.5.x; both OSS lines have ended support | new |
| LVM Landwirtschaftlicher Versicherungsverein Münster a.G. | https://www.lvm.de/ | Münster | unverified | `spring-web-validation-oom` uses Spring Boot 3.5.6 | https://github.com/LVM-IT/spring-web-validation-oom/blob/HEAD/pom.xml | 3.5.6 | 2026-12-26 | CTO / Leiter Java-Entwicklung | https://www.lvm.de/service-angebote/kontakt | 5 — insurance IT with public repo on 3.5.6; OSS support ended 2026-06 | new |
| viadee Unternehmensberatung AG | https://www.viadee.de/ | Münster | unverified | `external-task-retry-aspect` uses Spring Boot 3.5.9; seminar repo `seminar-ki-tools-fuer-entwickler` uses 2.6.4 | https://github.com/viadee/external-task-retry-aspect/blob/HEAD/pom.xml | 3.5.9 (other: 2.6.4) | 2026-12-26 | Geschäftsführer / Head of Development | https://www.viadee.de/kontakt/ | 5 — NRW consultancy with public 3.5.9 repo; expired OSS line, clear upgrade angle | new |
| innoQ Deutschland GmbH | https://www.innoq.com/ | Monheim am Rhein (near Düsseldorf) | unverified | `spring-boot-testing-behind-the-curtain` uses Spring Boot 3.5.0 | https://github.com/innoq/spring-boot-testing-behind-the-curtain/blob/HEAD/pom.xml | 3.5.0 | 2026-12-26 | Geschäftsführung / Technische Leitung | https://www.innoq.com/de/kontakt/ | 3 — Java/architecture consultancy with 3.5.0 repo, but likely a competitor rather than buyer | new |
| Senacor Technologies AG | https://senacor.com/ | Bonn (Standort); HQ Nürnberg | unverified | Multiple public repos: `hibernateBasics` 3.3.2, `camunda-demo` 3.3.0, `lpt-application-service` 3.3.4, `pds-prototype` 3.2.1, `Memcached-Ui` 2.5.2 | https://github.com/senacor/hibernateBasics/blob/HEAD/pom.xml | 3.3.2 (others: 3.3.0, 3.3.4, 3.2.1, 2.5.2) | 2026-12-26 | CTO / Head of Development | https://senacor.com/kontakt/ | 4 — IT consultancy with several public 3.3.x repos; OSS support ended 2025-06 | new |
| Conciso GmbH | https://conciso.de/ | Dortmund | unverified | `reactive-coffeshop-be` 2.4.3, `atd-gatling-workshop-service` 2.5.6, `junit5-integration-test-setup-with-extensions` 3.1.1 | https://github.com/conciso/atd-gatling-workshop-service/blob/HEAD/pom.xml | 2.5.6 (others: 2.4.3, 3.1.1) | 2026-12-26 | Geschäftsführer / Technische Leitung | https://conciso.de/kontakt/ | 4 — Dortmund consultancy with several older Spring Boot repos (2.4-3.1) | new |
| itemis AG | https://www.itemis.com/ | Dortmund | unverified | `ACEVAADINXTEXT` uses Spring Boot 2.2.0.RELEASE | https://github.com/itemis/ACEVAADINXTEXT/blob/HEAD/pom.xml | 2.2.0.RELEASE | 2026-12-26 | Vorstand / Technische Leitung | https://www.itemis.com/en/contact/ | 4 — software engineering consultancy with 2.2 repo; fit for modernization, but very Java-affine | new |
| adesso SE | https://www.adesso.de/ | Dortmund | unverified | `JenkinsHue` uses 2.6.7; Parkleitsystem demos use 3.2.3 | https://github.com/adessoSE/JenkinsHue/blob/HEAD/pom.xml | 2.6.7; 3.2.3 | 2026-12-26 | CTO / Head of Development | https://www.adesso.de/de/kontakt/index.jsp | 3 — large IT services firm with old demo repos; buying centre unclear | new |
| Materna Information & Communications SE | https://www.materna.de/ | Dortmund | unverified | `fegen` and `fegen-examples` use Spring Boot Gradle plugin 2.2.4/2.2.5 | https://github.com/materna-se/fegen/blob/HEAD/build.gradle | 2.2.4.RELEASE; 2.2.5.RELEASE | 2026-12-26 | CTO / Leiter Softwareentwicklung | https://www.materna.de/kontaktformular-de/ | 4 — IT services firm with old 2.2 Gradle repo; plausible need, but sample code | new |
| communicode GmbH | https://communicode.de/ | Essen | unverified | `communikey-backend` uses Spring Boot 2.0.1.RELEASE | https://github.com/communicode/communikey-backend/blob/HEAD/build.gradle | 2.0.1.RELEASE | 2026-12-26 | Geschäftsführer / Technische Leitung | https://www.communicode.com/de-de/kontakt/ | 3 — digital agency with very old 2.0 repo; legacy signal, medium fit | new |
| Smartsquare GmbH | https://www.smartsquare.de/ | Bielefeld | unverified | `kickchain` uses 2.0.4.RELEASE; `kickway` uses 2.0.5.RELEASE | https://github.com/SmartsquareGmbH/kickchain/blob/HEAD/pom.xml | 2.0.4.RELEASE; 2.0.5.RELEASE | 2026-12-26 | Geschäftsführer | https://www.smartsquare.de/kontakt/ | 3 — custom software firm with old 2.0 repos; small team, NRW proximity | new |
| andrena objects ag | https://www.andrena.de/ | Köln (Standort); HQ Karlsruhe | unverified | `newsshop` uses Spring Boot Gradle plugin 3.4.5 | https://github.com/andrena/newsshop/blob/HEAD/build.gradle | 3.4.5 | 2026-12-26 | Geschäftsführung / Head of Development | https://www.andrena.de/kontakt | 4 — consultancy with 3.4.5 repo (OSS support ended 2025-12) and Köln presence | new |
| Zalando SE | https://corporate.zalando.com/ | Berlin (HQ); Standorte u. a. Dortmund, Mönchengladbach | unverified | `problem-spring-web` uses Spring Boot 3.0.6 | https://github.com/zalando/problem-spring-web/blob/HEAD/pom.xml | 3.0.6 | 2026-12-26 | CTO / Head of Engineering | https://corporate.zalando.com/en/legal-notice (official legal page; business contact form unverified) | 2 — large enterprise with 3.0.6 library; general contact only, long buying cycle | new |
| E. Breuninger GmbH & Co. | https://www.breuninger.com/ | Stuttgart | unverified | `interview-project` uses Spring Boot 3.3.5 | https://github.com/e-breuninger/interview-project/blob/HEAD/pom.xml | 3.3.5 | 2026-12-26 | CTO / Head of Development | https://www.breuninger.com/de/service/imprint/ (official imprint; site returned 503 to automated fetch; route unverified) | 2 — interview/demo repo only, no product signal; contact route not machine-verified | new |
| dmTECH GmbH | https://www.dmtech.tech/de/ | Karlsruhe | unverified | `retrylib-spring-boot-starter` uses 3.1.5; current repo `micrometer-metrics-wrapper` uses 4.2.0 | https://github.com/dm-drogeriemarkt/retrylib-spring-boot-starter/blob/HEAD/pom.xml | 3.1.5 (other: 4.2.0) | 2026-12-26 | CTO / Head of Development | https://www.dmtech.tech/de/impressum/ (imprint; business contact route unverified) | 3 — dm IT subsidiary; one old 3.1 repo but also current 4.2 repos | new |
| jambit GmbH | https://www.jambit.com/ | München | unverified | `Book-API` uses 2.1.9.RELEASE; `organigramm` uses 2.2.3.RELEASE | https://github.com/jambit/Book-API/blob/HEAD/pom.xml | 2.1.9.RELEASE; 2.2.3.RELEASE | 2026-12-26 | Geschäftsführer / Technische Leitung | https://www.jambit.com/kontakt/ | 4 — software consultancy with 2.x demo repos; plausible modernization topic | new |
| Holisticon AG | https://www.holisticon.de/ | Hamburg | unverified | `tl-dr` 3.5.5, `javaland-2025-demo` 3.4.4, `dddeu-recycle-kotlin` 3.0.1, `world-congress-2023-demo` 3.1.0 | https://github.com/holisticon/tl-dr/blob/HEAD/pom.xml | 3.5.5 (others: 3.4.4, 3.0.1, 3.1.0) | 2026-12-26 | Geschäftsführung / Head of Development | https://www.holisticon.de/en/contact (official contact page; HTTP 403 for automated fetch, URL from public search result; unverified) | 4 — consultancy with multiple 3.x repos (3.0-3.5); OSS support ended 2026-06 | new |

## 4. Batch 1 review notes

- Strongest NRW signals: predic8 (Bonn), 52°North (Münster), LVM (Münster), viadee (Münster), devolo (Aachen, fork caveat), Senacor (Bonn), andrena (Köln).
- Strongest non-NRW signals: Holisticon (Hamburg), jambit (München).
- Low-fit or weak-signal rows: Zalando, Breuninger, innoQ, Qvest, communicode, Smartsquare. Keep them in the 60 only if the owner wants breadth, or replace in the next pass with better-verified job-ad or product-repo signals.
- Only Aachen and Köln yielded a verified public company repo among the priority cities in this scan. Düsseldorf itself yielded no verified old Spring Boot company repo. Monheim (near Düsseldorf) was included via innoQ.
- No job-ad signal was verified for batch 1, so every row rests on a public GitHub repository signal.

## 5. German drafts

Batch 1 drafts are in `doc-17`: one LinkedIn connection note (max 300 characters), one short follow-up after acceptance, and one shared one-page description of the free check. All texts are for owner review only and are not to be sent automatically.

## 6. Sources that could not be used, and why

- GitHub Code Search API: returned 401 without authentication. GitHub web code search requires login. Skipped; used org repository lists and raw build files instead.
- GitHub REST API rate limit: unauthenticated core limit (60/hour) ran out during research; reset expected 2026-12-26 15:22 local time. Switched to public HTML org pages and `raw.githubusercontent.com`.
- Arbeitnow official job-board API: 12 pages, 2,946 jobs; only 7 matched "Spring Boot" plus old Java wording, and none was a verified German company with an old Spring Boot version. Not used as a company signal.
- Bundesagentur für Arbeit Jobsuche API: returned 403 with the documented client ID. Skipped.
- StudySmarter Talents / ERGO job ad ("Software Engineer (m/w/d)"): page text did not render in direct HTTP fetch; only a search snippet mentioned Spring Boot 2.7+. Not used as a verified signal.
- LinkedIn: no login, no scraping, no personal profiles used. Company pages were not used as the primary signal source.
- Company sites blocking automated fetch: Breuninger imprint/contact (HTTP 503), Holisticon contact/imprint (HTTP 403), ERGO homepage (HTTP 503), jobstore job page (HTTP 403). Rows using these routes are marked unverified.
- GitHub organisation pages show only the first 30 public repositories. Large organisations may have more Spring Boot repos outside this batch.
- Company size, production runtime versions, procurement contacts, and email addresses: not verified in this batch. No guessed emails.

## 7. Next step

Owner reviews batch 1 and `doc-17`. Then:

1. Confirm or remove weak rows.
2. Approve batch 2 (next 20 companies), focusing on rest of NRW and larger German cities.
3. Decide whether to add job-ad signals only through official APIs or owner-provided pages.
4. Record the marketing decision in `doc-15` before starting `TASK-4` (flagship lab).
