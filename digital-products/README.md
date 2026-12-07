# TekVex Digital Product Guides

Expanded, English-language A4 field guides generated for the TekVex product catalog. Each guide now contains product-specific core material, three advanced modules, two original vector diagrams, a guided lab, a worked engineering scenario with a model analysis, verification matrices, troubleshooting, a capstone project, a technical glossary, and linked references.

## Catalog and validation status

Status for each file: **Expanded edition generated; automated local PDF checks passed; specialist editorial/technical review pending.** Each guide is 11 pages and approximately 3,000–3,300 words. Automated checks confirm that the PDF opens, has extractable text, embedded fonts, non-empty pages, expected product identity, two original diagrams, and clickable reference annotations. These checks do not replace a subject-matter review or testing commands against every supported platform/version.

| # | Product | Catalog price | PDF | Description | Status |
|---:|---|---:|---|---|---|
| 1 | Qubes OS Starter Lab | US$ 249 | [`01-qubes-os-starter-lab.pdf`](01-qubes-os-starter-lab.pdf) | Compartment design, Qubes architecture, networking and a three-zone workstation lab. | Generated; automated checks passed; specialist review pending |
| 2 | Linux Security Lab | US$ 349 | [`02-linux-security-lab.pdf`](02-linux-security-lab.pdf) | Linux identity, permissions, services, network exposure and hardening baseline. | Generated; automated checks passed; specialist review pending |
| 3 | Cybersecurity Foundations Lab | US$ 149 | [`03-cybersecurity-foundations-lab.pdf`](03-cybersecurity-foundations-lab.pdf) | Security concepts, attack-surface mapping, risk scenarios and defensive priorities. | Generated; automated checks passed; specialist review pending |
| 4 | C & Low-Level Programming Lab | US$ 299 | [`04-c-low-level-programming-lab.pdf`](04-c-low-level-programming-lab.pdf) | C compilation, object lifetime, pointers, diagnostics and memory-safe exercises. | Generated; automated checks passed; specialist review pending |
| 5 | Networking Fundamentals Lab | US$ 199 | [`05-networking-fundamentals-lab.pdf`](05-networking-fundamentals-lab.pdf) | Addressing, routes, DNS, transport and layered troubleshooting. | Generated; automated checks passed; specialist review pending |
| 6 | Web Application Security Lab | US$ 399 | [`06-web-application-security-lab.pdf`](06-web-application-security-lab.pdf) | Trust boundaries, sessions, authorization, safe data handling and local review. | Generated; automated checks passed; specialist review pending |
| 7 | Docker & Container Security Lab | US$ 349 | [`07-docker-container-security-lab.pdf`](07-docker-container-security-lab.pdf) | Image provenance, container boundaries, runtime hardening and secret handling. | Generated; automated checks passed; specialist review pending |
| 8 | Git & Secure Development Workflow Lab | US$ 199 | [`08-git-secure-development-workflow-lab.pdf`](08-git-secure-development-workflow-lab.pdf) | Reviewable Git history, secret response, CI checks and release practice. | Generated; automated checks passed; specialist review pending |
| 9 | Linux Networking & Firewall Lab | US$ 299 | [`09-linux-networking-firewall-lab.pdf`](09-linux-networking-firewall-lab.pdf) | Linux routes, forwarding, stateful policy, verification and rollback. | Generated; automated checks passed; specialist review pending |
| 10 | Python for Security Automation Lab | US$ 249 | [`10-python-for-security-automation-lab.pdf`](10-python-for-security-automation-lab.pdf) | Safe parsing, bounded automation, timeouts, testing and reporting. | Generated; automated checks passed; specialist review pending |
| 11 | Digital Forensics Fundamentals Lab | US$ 349 | [`11-digital-forensics-fundamentals-lab.pdf`](11-digital-forensics-fundamentals-lab.pdf) | Authorized evidence handling, hashes, timelines and careful reporting. | Generated; automated checks passed; specialist review pending |
| 12 | Threat Modeling Lab | US$ 499 | [`12-threat-modeling-lab.pdf`](12-threat-modeling-lab.pdf) | Scope, assets, data flows, threat scenarios, mitigations and ownership. | Generated; automated checks passed; specialist review pending |
| 13 | Secure Home Network Lab | US$ 199 | [`13-secure-home-network-lab.pdf`](13-secure-home-network-lab.pdf) | Household device inventory, router/Wi-Fi review, DNS and recovery planning. | Generated; automated checks passed; specialist review pending |
| 14 | Memory & Binary Analysis Lab | US$ 599 | [`14-memory-binary-analysis-lab.pdf`](14-memory-binary-analysis-lab.pdf) | Byte representation, executable structures, process memory and analysis limits. | Generated; automated checks passed; specialist review pending |
| 15 | AI Agents Engineering Course | US$ 1,299 | [`15-ai-agents-engineering-course.pdf`](15-ai-agents-engineering-course.pdf) | Agent architecture, bounded tools, retrieval, evaluation and human oversight. | Generated; automated checks passed; specialist review pending |
| 16 | Distributed Systems Engineering Lab | US$ 999 | [`16-distributed-systems-engineering-lab.pdf`](16-distributed-systems-engineering-lab.pdf) | Delivery semantics, idempotency, consistency, failure and observability. | Generated; automated checks passed; specialist review pending |
| 17 | AI Agent Starter Kit | US$ 899 | [`17-ai-agent-starter-kit.pdf`](17-ai-agent-starter-kit.pdf) | Fillable design blueprint, tool contracts, evaluation pack and pilot checklist. | Generated; automated checks passed; specialist review pending |
| 18 | Distributed Architecture Design Course | US$ 1,499 | [`18-distributed-architecture-design-course.pdf`](18-distributed-architecture-design-course.pdf) | Requirements, boundaries, data ownership, tradeoffs and architecture proposal. | Generated; automated checks passed; specialist review pending |

## Build and local quality checks

The PDFs were generated with `build_materials.py`, `deep_content.py`, `worked_examples.py` and ReportLab 5.1.3, using A4 pages and embedded Open Sans/DejaVu Sans Mono fonts. Product-specific expanded modules, acceptance checks, diagrams and worked examples live in the two content modules. The build expects ReportLab in `/tmp/tekvex-pdf-deps` and the listed system fonts.

```sh
PYTHONPATH=/tmp/tekvex-pdf-deps python3 digital-products/build_materials.py
```

Local validation used `pdfinfo`, `pdftotext`, `pdffonts` and `pdfinfo -url` on all 18 files. All generated files are 11 pages, contain selectable text, have no blank pages, include embedded fonts and have clickable reference links. Cover, diagram, table and body-page renders were visually inspected for clipping and layout issues.

Cybersecurity activities are limited to systems, networks, accounts and data owned by the learner or explicitly authorized for assessment. Examples use local/synthetic material. No certification, accreditation, partnership or guaranteed outcome is claimed.
