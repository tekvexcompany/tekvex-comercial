/**
 * TekVex Labs — Product Data
 * ---------------------------------------------------------------------------
 * Single source of truth for all TekVex Labs digital products.
 *
 * This file is intentionally framework-free and dependency-free so it can be
 * loaded on any page (home, products listing, individual product pages)
 * without a build step.
 *
 * PAYHIP CHECKOUT CONFIGURATION (IMPORTANT — READ BEFORE EDITING):
 * * Each product has a `checkoutUrl` field for its individual Payhip purchase page. Leave it empty until that exact product has a verified URL.
 * - Do NOT put payment secrets or credentials anywhere in this file or frontend assets.
 * - Do NOT build a custom card form. All payment collection happens on
 *   Payhip's own hosted checkout page.
 * - When an individual Payhip purchase URL exists for a product, set only
 *   that product's `checkoutUrl` field to the verified URL.
 *   Nothing else needs to change — every "Get Access" / "View Product"
 *   button reads from this field automatically.
 */

const TEKVEX_PRODUCTS = [
  {
    id: "qubes-starter",
    slug: "qubes-os-starter-lab",
    name: "Qubes OS Starter Lab",
    category: "Cybersecurity",
    format: "Guided technical lab",
    level: "Beginner–Intermediate",
    price: "$249.00",
    priceValue: 249,
    currency: "USD",
    featured: true, // Shown in the "Featured Lab" section on the homepage
    shortDescription:
      "A practical introduction to compartmentalization, isolation and secure workstation architecture using Qubes OS.",
    description:
      "Learn the fundamentals of compartmentalization and secure workstation architecture through a practical Qubes OS laboratory. This lab walks through the reasoning behind Qubes' security model and gives you a structured, hands-on path to building an isolated, compartmentalized computing environment — not just a list of commands to copy.",
    audience:
      "Built for people who already understand basic Linux usage and want to move into security-focused system architecture: developers, sysadmins, security-conscious professionals, and privacy-focused technical users. This is not an introductory Linux course.",
    requirements: [
      "A computer that supports hardware virtualization (Intel VT-x/VT-d or AMD-V/AMD-Vi)",
      "Comfort with the Linux command line",
      "At least 16GB of RAM recommended for a comfortable lab environment",
      "No prior Qubes OS experience required",
    ],
    learn: [
      {
        title: "Compartmentalization",
        detail: "The security model behind isolating tasks into separate domains.",
      },
      {
        title: "Qubes Architecture",
        detail: "How the Xen-based hypervisor structure underlies the whole system.",
      },
      {
        title: "AppVMs and TemplateVMs",
        detail: "How disposable and persistent VMs relate, and how to structure your own.",
      },
      {
        title: "Networking Architecture",
        detail: "How network traffic is routed and isolated between qubes.",
      },
      {
        title: "Isolation Concepts",
        detail: "Practical boundaries between identities, projects and trust levels.",
      },
      {
        title: "Practical Security Configuration",
        detail: "Hardening choices and configuration decisions, explained and justified.",
      },
    ],
    included: [
      "Technical guide (PDF)",
      "Practical laboratory walkthrough",
      "Configuration checklist",
      "Hands-on exercises",
      "Reference material and command index",
      "Future updates included",
    ],
    faq: [
      {
        q: "Do I need to be a security expert to start?",
        a: "No. You need to be comfortable in a Linux terminal. The lab explains the security reasoning as it goes, not just the steps.",
      },
      {
        q: "Does this replace official Qubes OS documentation?",
        a: "No. It's a structured, practical companion that gets you from install to a working compartmentalized setup faster, with context the official docs assume you already have.",
      },
      {
        q: "Is this a video course?",
        a: "No. It's a written technical guide and lab, designed to be followed at your own pace and referenced later.",
      },
    ],
    checkoutUrl: "https://payhip.com/b/gsdq6",
  },
  {
    id: "linux-security",
    slug: "linux-security-lab",
    name: "Linux Security Lab",
    category: "Linux / Security",
    format: "Hands-on security lab",
    level: "Intermediate",
    price: "$349.00",
    priceValue: 349,
    currency: "USD",
    featured: false,
    shortDescription:
      "Hands-on material for understanding Linux hardening, permissions, processes and system security.",
    description:
      "A structured, practical path through Linux system security: permission models, process isolation, service hardening and the reasoning behind common hardening checklists — so you understand why each step matters, not just what to run.",
    audience:
      "For Linux users who want to move from 'it works' to 'I understand why it's secure' — sysadmins, backend developers, and technically-minded privacy users.",
    requirements: [
      "Working knowledge of the Linux command line",
      "A Linux system (VM or physical) to practice on",
      "No prior formal security training required",
    ],
    learn: [
      { title: "Permission Models", detail: "Users, groups, and the principle of least privilege in practice." },
      { title: "Process Isolation", detail: "How processes are contained and what breaks that containment." },
      { title: "Service Hardening", detail: "Reducing attack surface on running services." },
      { title: "System Auditing", detail: "Identifying what's actually exposed on a running system." },
    ],
    included: [
      "Technical guide (PDF)",
      "Hardening checklist",
      "Hands-on exercises",
      "Reference material",
      "Future updates included",
    ],
    faq: [
      {
        q: "Is this distribution-specific?",
        a: "The core concepts apply across distributions; examples are shown on widely-used systems and noted where behavior differs.",
      },
    ],
    checkoutUrl: "https://payhip.com/b/9vGaM",
  },
  {
    id: "cybersecurity-foundations",
    slug: "cybersecurity-foundations-lab",
    name: "Cybersecurity Foundations Lab",
    category: "Cybersecurity",
    format: "Self-paced course + lab",
    level: "Beginner",
    price: "$149.00",
    priceValue: 149,
    currency: "USD",
    featured: false,
    shortDescription:
      "A structured practical laboratory covering fundamental security concepts, attack surfaces and defensive thinking.",
    description:
      "A ground-up laboratory covering how attack surfaces form, how defenders reason about risk, and how core security concepts fit together — built to give you a working mental model, not a list of buzzwords.",
    audience:
      "For technical beginners entering security, or developers who want a structured foundation before specializing further.",
    requirements: ["Basic computer literacy", "Curiosity about how systems fail — no prior security background required"],
    learn: [
      { title: "Attack Surface Thinking", detail: "How to identify what's actually exposed in a system." },
      { title: "Defensive Reasoning", detail: "How defenders prioritize and think about risk." },
      { title: "Core Security Concepts", detail: "The vocabulary and models used across the field." },
    ],
    included: ["Technical guide (PDF)", "Practical exercises", "Reference glossary", "Future updates included"],
    faq: [
      {
        q: "Is this a certification?",
        a: "No. This is a self-paced technical resource, not a certification or accredited course.",
      },
    ],
    checkoutUrl: "https://payhip.com/b/0I51k",
  },
  {
    id: "c-lowlevel",
    slug: "c-low-level-programming-lab",
    name: "C & Low-Level Programming Lab",
    category: "Programming / Low-Level",
    format: "Code lab + field guide",
    level: "Intermediate",
    price: "$299.00",
    priceValue: 299,
    currency: "USD",
    featured: false,
    shortDescription:
      "Practical exercises for understanding memory, pointers, compilation, processes and low-level programming concepts.",
    description:
      "A hands-on lab for developers who want to understand what's actually happening beneath high-level languages: memory layout, pointers, compilation stages, and process fundamentals.",
    audience:
      "For programmers with experience in at least one language who want to build a real mental model of how computers execute code.",
    requirements: ["Basic programming experience in any language", "A C compiler (GCC or Clang) installed locally"],
    learn: [
      { title: "Memory Layout", detail: "Stack, heap, and how data is actually organized at runtime." },
      { title: "Pointers", detail: "What a pointer actually is and how to reason about it safely." },
      { title: "Compilation Stages", detail: "From source to binary: preprocessing, compiling, linking." },
      { title: "Processes", detail: "How a program becomes a running process." },
    ],
    included: ["Technical guide (PDF)", "Code exercises", "Reference material", "Future updates included"],
    faq: [
      {
        q: "Do I need to already know C?",
        a: "No. You need general programming experience; C fundamentals are taught from the ground up in the context of the low-level concepts.",
      },
    ],
    checkoutUrl: "https://payhip.com/b/j2wED",
  },
  {
    id: "networking-fundamentals",
    slug: "networking-fundamentals-lab",
    name: "Networking Fundamentals Lab",
    category: "Networking",
    format: "Guided network lab",
    level: "Beginner–Intermediate",
    price: "$199.00",
    priceValue: 199,
    currency: "USD",
    featured: false,
    shortDescription: "Build a practical mental model of how devices find, reach and communicate with one another.",
    description: "A guided networking lab that connects core concepts to observable behavior. Work through addressing, name resolution, local network services and routing, then use a repeatable process to diagnose why a connection succeeds or fails.",
    audience: "For developers, system administrators and technical learners who want to understand network behavior before moving into security, infrastructure or cloud work.",
    requirements: ["Basic computer literacy", "A computer with a terminal or command prompt", "No previous networking course required"],
    learn: [
      { title: "IP Addressing", detail: "Read addresses and understand how hosts identify themselves on a network." },
      { title: "Subnets and Routing", detail: "Follow traffic between local networks and remote destinations." },
      { title: "DNS and DHCP", detail: "Understand how names and network configuration reach a client." },
      { title: "Troubleshooting", detail: "Use a layered workflow to isolate common connectivity failures." },
    ],
    included: ["Technical guide (PDF)", "Network mapping exercises", "Troubleshooting worksheets", "Command reference"],
    faq: [{ q: "Do I need network hardware?", a: "No. The exercises use everyday network access and standard command-line tools; optional diagrams help you map your own setup." }],
    checkoutUrl: "https://payhip.com/b/QZ9jL",
  },
  {
    id: "web-application-security",
    slug: "web-application-security-lab",
    name: "Web Application Security Lab",
    category: "Cybersecurity",
    format: "Secure engineering lab",
    level: "Intermediate",
    price: "$399.00",
    priceValue: 399,
    currency: "USD",
    featured: true,
    shortDescription: "Study the trust boundaries, request flows and defensive controls behind safer web applications.",
    description: "Explore web application security from a defensive engineering perspective. Trace data through browser, server and storage boundaries; examine authentication and session design; and practice identifying and reducing common classes of implementation risk in controlled examples.",
    audience: "For web developers and technical professionals who want a structured way to reason about application security during design and review.",
    requirements: ["Familiarity with how websites work", "Basic HTML and HTTP concepts", "A local development environment is helpful but not required"],
    learn: [
      { title: "Trust Boundaries", detail: "Map where user-controlled data enters and moves through an application." },
      { title: "Authentication and Sessions", detail: "Review identity, session lifecycle and common defensive design choices." },
      { title: "Input and Output Handling", detail: "Understand validation, encoding and safe data handling patterns." },
      { title: "Security Review", detail: "Build a repeatable checklist for evaluating application changes." },
    ],
    included: ["Technical guide (PDF)", "Controlled review exercises", "Application security checklist", "Reference glossary"],
    faq: [{ q: "Does this teach attacks against live websites?", a: "No. The material focuses on defensive understanding and controlled examples. Practice only in environments you own or are authorized to assess." }],
    checkoutUrl: "https://payhip.com/b/r9kto",
  },
  {
    id: "docker-container-security",
    slug: "docker-container-security-lab",
    name: "Docker & Container Security Lab",
    category: "Cloud / Infrastructure",
    format: "Container hardening lab",
    level: "Intermediate",
    price: "$349.00",
    priceValue: 349,
    currency: "USD",
    featured: true,
    shortDescription: "Understand container boundaries and build safer image, runtime and configuration practices.",
    description: "A hands-on guide to container security fundamentals. Follow an image from build to runtime, identify risky defaults, and apply practical hardening decisions around privileges, secrets, dependencies and exposed services.",
    audience: "For developers and infrastructure practitioners who use Docker or want a grounded security model before adopting containers in a project.",
    requirements: ["Basic command-line comfort", "Docker Engine or a compatible container runtime", "Basic familiarity with applications and services"],
    learn: [
      { title: "Image Hygiene", detail: "Reduce unnecessary packages and understand image provenance." },
      { title: "Runtime Boundaries", detail: "Review capabilities, privileges, mounts and resource limits." },
      { title: "Secrets and Configuration", detail: "Keep sensitive values out of images and source history." },
      { title: "Deployment Review", detail: "Apply a practical checklist to a containerized service." },
    ],
    included: ["Technical guide (PDF)", "Container hardening checklist", "Configuration exercises", "Command reference"],
    faq: [{ q: "Do I need a cloud account?", a: "No. The lab is designed for a local container runtime; cloud deployment is not required." }],
    checkoutUrl: "https://payhip.com/b/VBgqA",
  },
  {
    id: "git-secure-workflow",
    slug: "git-secure-development-workflow-lab",
    name: "Git & Secure Development Workflow Lab",
    category: "Software Engineering",
    format: "Developer workflow course",
    level: "Beginner–Intermediate",
    price: "$199.00",
    priceValue: 199,
    currency: "USD",
    featured: false,
    shortDescription: "Build a safer, clearer development workflow with Git, reviews and practical secret handling.",
    description: "Turn everyday version control into a dependable engineering workflow. Practice readable commits, focused branches, useful code reviews and safe handling of credentials so security fits naturally into routine development.",
    audience: "For early-career developers, solo builders and small teams who want repeatable habits for maintaining code safely.",
    requirements: ["A computer with Git installed", "Basic familiarity with files and a terminal", "No team repository required"],
    learn: [
      { title: "Branching and Commits", detail: "Create focused changes that are easier to review and maintain." },
      { title: "Code Review", detail: "Use a practical review sequence to catch defects and risky changes." },
      { title: "Secret Hygiene", detail: "Avoid committing credentials and respond appropriately if one is exposed." },
      { title: "Release Readiness", detail: "Use a lightweight checklist before changes reach users." },
    ],
    included: ["Technical guide (PDF)", "Workflow exercises", "Review checklist", "Git command reference"],
    faq: [{ q: "Can I use this on a personal project?", a: "Yes. The workflow applies to both individual projects and collaborative repositories." }],
    checkoutUrl: "https://payhip.com/b/YnkyD",
  },
  {
    id: "linux-networking-firewall",
    slug: "linux-networking-firewall-lab",
    name: "Linux Networking & Firewall Lab",
    category: "Linux / Networking",
    format: "Guided configuration lab",
    level: "Intermediate",
    price: "$299.00",
    priceValue: 299,
    currency: "USD",
    featured: false,
    shortDescription: "Inspect Linux network configuration and build understandable, testable firewall rules.",
    description: "Connect Linux networking concepts to the tools and configuration used on real systems. Inspect interfaces and routes, reason about packet filtering, and make controlled firewall changes with a clear plan for testing and recovery.",
    audience: "For Linux users, developers and administrators who want to manage host networking and firewall behavior with confidence.",
    requirements: ["Working knowledge of the Linux command line", "A Linux virtual machine or test system", "Administrator access in a disposable lab environment"],
    learn: [
      { title: "Interfaces and Routes", detail: "Read the active network configuration and trace expected paths." },
      { title: "Firewall Concepts", detail: "Understand rule order, policy and stateful traffic handling." },
      { title: "Safe Rule Changes", detail: "Plan changes with validation and a way to restore connectivity." },
      { title: "Network Diagnostics", detail: "Combine system tools to investigate a connection step by step." },
    ],
    included: ["Technical guide (PDF)", "Firewall planning worksheet", "Hands-on lab scenarios", "Command reference"],
    faq: [{ q: "Can I practice on my main computer?", a: "A virtual machine or disposable test system is recommended so firewall experiments cannot interrupt your normal connectivity." }],
    checkoutUrl: "https://payhip.com/b/QMVLs",
  },
  {
    id: "python-security-automation",
    slug: "python-security-automation-lab",
    name: "Python for Security Automation Lab",
    category: "Programming / Security",
    format: "Automation course + lab",
    level: "Beginner–Intermediate",
    price: "$249.00",
    priceValue: 249,
    currency: "USD",
    featured: true,
    shortDescription: "Use small, maintainable Python scripts to make routine defensive work more repeatable.",
    description: "Learn to build modest security automation tools with clear inputs, useful output and safe defaults. Work with files and structured data, inspect logs, make requests to documented APIs and handle errors without turning a quick script into an opaque system.",
    audience: "For technical learners with basic programming familiarity who want to automate repeatable defensive and operational tasks.",
    requirements: ["Python 3 installed", "Basic programming concepts", "A local environment for running scripts"],
    learn: [
      { title: "Reliable File Processing", detail: "Read and transform common text and structured data formats." },
      { title: "Log Analysis", detail: "Extract useful signals from records using clear, testable steps." },
      { title: "API Fundamentals", detail: "Work with documented endpoints and handle responses safely." },
      { title: "Safe Automation", detail: "Add validation, error handling and boundaries to small tools." },
    ],
    included: ["Technical guide (PDF)", "Script-building exercises", "Starter examples", "Automation checklist"],
    faq: [{ q: "Is this an offensive security toolkit?", a: "No. The examples focus on routine defensive analysis and authorized systems." }],
    checkoutUrl: "https://payhip.com/b/4sNrt",
  },
  {
    id: "digital-forensics-fundamentals",
    slug: "digital-forensics-fundamentals-lab",
    name: "Digital Forensics Fundamentals Lab",
    category: "Cybersecurity / Forensics",
    format: "Forensics fundamentals course",
    level: "Beginner–Intermediate",
    price: "$349.00",
    priceValue: 349,
    currency: "USD",
    featured: false,
    shortDescription: "Practice careful evidence handling, integrity checks and first-pass analysis of digital artifacts.",
    description: "An introductory, process-first lab for understanding digital evidence. Learn how to preserve originals, record handling steps, calculate and compare hashes, inspect metadata and interpret basic logs using supplied or self-created sample files.",
    audience: "For security learners, IT practitioners and technical professionals seeking a responsible introduction to forensic workflows.",
    requirements: ["Basic computer literacy", "A computer with a terminal or file utility", "Sample files supplied or created for practice"],
    learn: [
      { title: "Evidence Integrity", detail: "Use hashes and careful handling to detect unintended changes." },
      { title: "Documentation", detail: "Record provenance, actions and observations in a repeatable way." },
      { title: "Metadata and Logs", detail: "Inspect basic artifacts while separating observation from inference." },
      { title: "Responsible Analysis", detail: "Understand scope, authorization and limits of introductory findings." },
    ],
    included: ["Technical guide (PDF)", "Sample artifact exercises", "Evidence handling worksheet", "Reference glossary"],
    faq: [{ q: "Can this replace professional forensic training?", a: "No. It is an educational introduction and does not qualify someone to conduct formal investigations or provide expert testimony." }],
    checkoutUrl: "https://payhip.com/b/5cbB2",
  },
  {
    id: "threat-modeling",
    slug: "threat-modeling-lab",
    name: "Threat Modeling Lab",
    category: "Cybersecurity",
    format: "Architecture workshop",
    level: "Intermediate",
    price: "$499.00",
    priceValue: 499,
    currency: "USD",
    featured: false,
    shortDescription: "Turn system diagrams and product goals into prioritized, actionable security questions.",
    description: "A practical introduction to threat modeling as an engineering activity. Define assets and boundaries, map important data flows, consider realistic threat scenarios and turn findings into mitigations that teams can prioritize and revisit.",
    audience: "For developers, architects and security practitioners who want to bring structured risk reasoning into design and planning.",
    requirements: ["Familiarity with a software system or product", "No specific security framework required", "A system diagram is helpful but optional"],
    learn: [
      { title: "Scope and Assets", detail: "Agree what is being modeled and what needs protection." },
      { title: "Data Flows and Boundaries", detail: "Make trust transitions visible in a simple system model." },
      { title: "Threat Scenarios", detail: "Ask concrete questions about misuse, failure and exposure." },
      { title: "Prioritized Mitigations", detail: "Turn observations into proportionate engineering actions." },
    ],
    included: ["Technical guide (PDF)", "System modeling worksheets", "Review prompts", "Facilitator checklist", "Local threat-model validator", "Two complete synthetic labs and case study", "Versioned resource pack and update log"],
    premiumKit: {
      title: "Model the system. Validate the reasoning.",
      description: "A local appointment-service project with a data-flow diagram, structured threat model, validator script, two guided labs, and a synthetic case study. Includes a versioned changelog and three future lesson outlines; recorded video lessons are not part of this pack.",
      items: ["JSON threat model and editable Mermaid data-flow diagram", "Python validator for scope, flow, asset, and mitigation references", "Two step-by-step labs with expected outcomes and cleanup", "Tenant-boundary export case study with verification plan", "Version 1.0.0 changelog and update policy"]
    },
    faq: [{ q: "Do I need a specific threat modeling framework?", a: "No. The lab teaches a repeatable reasoning process and introduces common terminology without requiring a particular tool." }],
    checkoutUrl: "https://payhip.com/b/Ic3TH",
  },
  {
    id: "secure-home-network",
    slug: "secure-home-network-lab",
    name: "Secure Home Network Lab",
    category: "Networking / Privacy",
    format: "Practical network guide",
    level: "Beginner",
    price: "$199.00",
    priceValue: 199,
    currency: "USD",
    featured: false,
    shortDescription: "Review a home network, understand common settings and make practical, low-risk improvements.",
    description: "A guided review of the decisions that shape a home network's security and privacy. Document connected devices, inspect router settings, understand DNS choices and prioritize changes that fit your equipment and household needs.",
    audience: "For technically curious home users who want a clearer and more deliberate approach to network setup and maintenance.",
    requirements: ["Access to your own home router settings", "A phone or computer connected to the network", "No networking background required"],
    learn: [
      { title: "Network Inventory", detail: "Understand which devices connect and what needs access." },
      { title: "Router Configuration", detail: "Review updates, administration, wireless and guest network settings." },
      { title: "DNS and Privacy", detail: "Understand resolver choices and their practical tradeoffs." },
      { title: "Maintenance Routine", detail: "Create a simple plan for updates and periodic reviews." },
    ],
    included: ["Technical guide (PDF)", "Home network inventory sheet", "Configuration checklist", "Plain-language glossary"],
    faq: [{ q: "Will this work with any router?", a: "The concepts are broadly applicable, though menu names and available options vary by manufacturer and model." }],
    checkoutUrl: "https://payhip.com/b/EK49e",
  },
  {
    id: "memory-binary-analysis",
    slug: "memory-binary-analysis-lab",
    name: "Memory & Binary Analysis Lab",
    category: "Programming / Low-Level",
    format: "Low-level systems lab",
    level: "Intermediate",
    price: "$599.00",
    priceValue: 599,
    currency: "USD",
    featured: false,
    shortDescription: "Build a grounded understanding of bytes, executable structure and basic binary inspection.",
    description: "A low-level computing lab that starts with bytes and memory representation, then follows the structure of compiled programs using standard inspection tools. Build confidence reading output and understand what introductory static inspection can—and cannot—tell you.",
    audience: "For programmers and technically curious learners who want to connect source code, compiled artifacts and runtime behavior.",
    requirements: ["Basic programming experience", "A computer with a C compiler and common inspection utilities", "Comfort using a terminal"],
    learn: [
      { title: "Data Representation", detail: "Interpret bytes, integer encodings and text in hexadecimal views." },
      { title: "Executable Structure", detail: "Recognize sections, symbols and metadata in compiled programs." },
      { title: "Inspection Tools", detail: "Use standard utilities to answer focused questions about a binary." },
      { title: "Analysis Boundaries", detail: "Distinguish static observations from conclusions about runtime behavior." },
    ],
    included: ["Technical guide (PDF)", "Compiled sample exercises", "Tool command reference", "Analysis worksheet", "Read-only ELF inspection tool", "Two complete local labs and synthetic case study", "Versioned resource pack and update log"],
    premiumKit: {
      title: "Inspect known samples. Keep claims evidence-based.",
      description: "A harmless C sample, read-only ELF reporter, two reproducible labs, and a synthetic investigation case. Includes a versioned changelog and three future lesson outlines; recorded video lessons are not part of this pack.",
      items: ["C source for a fixed-output sample with no file or network actions", "Python ELF header and section reporter with input bounds", "Build-and-map and debug-versus-stripped labs", "Synthetic update-helper investigation case", "Version 1.0.0 changelog and update policy"]
    },
    faq: [{ q: "Do I need reverse engineering experience?", a: "No. The lab introduces basic binary inspection and is not a full reverse engineering or malware analysis course." }],
    checkoutUrl: "https://payhip.com/b/zmvYj",
  },
  {
    id: "ai-agents-engineering-course",
    slug: "ai-agents-engineering-course",
    name: "AI Agents Engineering Course",
    category: "AI / Automation",
    format: "Self-paced course + build labs",
    level: "Intermediate",
    price: "$1299.00",
    priceValue: 1299,
    currency: "USD",
    featured: false,
    shortDescription: "Design useful AI agents with clear tools, bounded permissions, evaluation and human oversight.",
    description: "Move beyond a chat prompt and learn how to design an AI agent as a dependable software system. This course walks through task decomposition, tool interfaces, state, retrieval, evaluation, failure handling and safety boundaries, then helps you assemble a small agent workflow you can inspect and improve.",
    audience: "For software developers, technical founders and automation builders who can read basic code and want a practical engineering foundation for tool-using AI systems.",
    requirements: ["Basic programming familiarity", "An AI provider account may be needed for optional API exercises", "No machine learning background required"],
    learn: [
      { title: "Agent System Design", detail: "Choose when an agent is useful and define a narrow, testable job." },
      { title: "Tools and Permissions", detail: "Create explicit tool contracts and limit what an agent can read or change." },
      { title: "State and Retrieval", detail: "Manage task context, memory boundaries and grounded knowledge sources." },
      { title: "Evaluation and Recovery", detail: "Measure task outcomes, inspect traces and handle timeouts or uncertain results." },
      { title: "Human Oversight", detail: "Add review gates for consequential actions and clear escalation paths." },
      { title: "Build Lab", detail: "Assemble a small documented workflow with a test plan and operating checklist." }
    ],
    included: ["Self-paced course modules", "Agent architecture workbook", "Build-lab exercises", "Evaluation scorecards", "Safety and operations checklist", "Runnable provider-free agent project", "Local evaluation harness and case pack", "Versioned resource pack and update log"],
    premiumKit: {
      title: "Build bounded agents, then measure them.",
      description: "A provider-free reference agent with validated read-only retrieval, a local evaluation harness, adversarial case material, and future lesson outlines. No API key is needed for the included project; recorded video lessons are not part of this pack.",
      items: ["Python agent reference with fixed tool boundary and source IDs", "Local evaluation runner and JSONL case set", "Guided retrieval, injection, validation, and handoff labs", "Synthetic research-assistant case study and evaluation plan", "Version 1.0.0 changelog and update policy"]
    },
    faq: [
      { q: "Does this include a hosted AI agent?", a: "No. It is a course and implementation kit for building and evaluating your own agent workflow." },
      { q: "Do I need a paid model API?", a: "The design material can be followed without one. Some optional implementation exercises may require an account with your chosen provider." }
    ],
    checkoutUrl: "https://payhip.com/b/M5akI"
  },
  {
    id: "distributed-systems-lab",
    slug: "distributed-systems-engineering-lab",
    name: "Distributed Systems Engineering Lab",
    category: "Distributed Systems",
    format: "Scenario-based systems lab",
    level: "Intermediate–Advanced",
    price: "$999.00",
    priceValue: 999,
    currency: "USD",
    featured: false,
    shortDescription: "Explore queues, retries, consistency and failure recovery by tracing realistic service scenarios.",
    description: "Learn to reason about distributed behavior under latency, partial failure and changing load. The lab guides you through service boundaries, message delivery, idempotency, consistency tradeoffs, observability and recovery using diagrams and controlled exercises that make failure modes visible before they reach production.",
    audience: "For backend engineers, platform teams and computer science learners who understand basic APIs and want stronger systems design instincts.",
    requirements: ["Basic familiarity with APIs and services", "Comfort reading simple architecture diagrams", "A local coding environment is optional for the core exercises"],
    learn: [
      { title: "Service Boundaries", detail: "Choose ownership and communication patterns that match the system's needs." },
      { title: "Queues and Delivery", detail: "Reason about at-least-once delivery, ordering and idempotent consumers." },
      { title: "Consistency Tradeoffs", detail: "Understand replication, stale reads and the choices behind data guarantees." },
      { title: "Failure and Resilience", detail: "Model timeouts, retries, backpressure and graceful degradation." },
      { title: "Observability", detail: "Connect logs, metrics and traces to system behavior across service boundaries." },
      { title: "Recovery Exercise", detail: "Work through an incident scenario and produce a practical recovery plan." }
    ],
    included: ["Guided systems lab", "Architecture and sequence diagram templates", "Failure scenario exercises", "Review checklists", "Glossary and reference guide", "Runnable event-processing simulation", "Two complete failure labs and case study", "Versioned resource pack and update log"],
    premiumKit: {
      title: "Make retries, duplicates, and uncertainty visible.",
      description: "A local order-flow simulation, queue trace tool, two guided failure labs, and a synthetic payment-timeout case. Includes future lesson outlines; recorded video lessons are not part of this pack.",
      items: ["Python event consumer and explicit reconciliation flow", "Deterministic synthetic trace for duplicate delivery", "Labs for idempotency and unknown payment outcomes", "Order-processing case study with recovery notes", "Version 1.0.0 changelog and update policy"]
    },
    faq: [
      { q: "Is this tied to a specific cloud platform?", a: "No. The core models are platform-neutral; examples focus on broadly used service patterns." },
      { q: "Will I deploy a production system?", a: "The lab develops design and operational reasoning. It does not provide hosted infrastructure or production deployment." }
    ],
    checkoutUrl: "https://payhip.com/b/wGYsD"
  },
  {
    id: "ai-agent-starter-kit",
    slug: "ai-agent-starter-kit",
    name: "AI Agent Starter Kit",
    category: "AI / Developer Tools",
    format: "Downloadable architecture and code templates",
    level: "Intermediate",
    price: "$899.00",
    priceValue: 899,
    currency: "USD",
    featured: false,
    shortDescription: "A practical blueprint pack for prototyping bounded, observable AI agents in your own stack.",
    description: "Start an agent prototype with a deliberate structure instead of a pile of prompts. This digital kit organizes tool definitions, workflow maps, evaluation cases, permission reviews and operating notes into a reusable starter blueprint. Adapt it to your framework and provider; the kit does not include a hosted agent or API usage.",
    audience: "For developers and technical teams who have a specific automation task in mind and want a consistent starting point for a controlled prototype.",
    requirements: ["Basic programming experience", "A preferred language or agent framework", "An AI provider account only if you choose to run model-backed examples"],
    learn: [
      { title: "Task Blueprint", detail: "Define the agent's job, boundaries, inputs and completion criteria." },
      { title: "Tool Contracts", detail: "Document tool schemas, validation and least-privilege access." },
      { title: "Workflow Templates", detail: "Map tool calls, approval points, retries and handoffs." },
      { title: "Evaluation Pack", detail: "Create representative cases and record quality and failure behavior." },
      { title: "Operations Notes", detail: "Plan logging, cost visibility, versioning and human escalation." }
    ],
    included: ["Agent design canvases", "Tool contract templates", "Workflow and review diagrams", "Evaluation case worksheets", "Prototype launch checklist", "Runnable host-side tool scaffold", "Two complete prototype labs and case study", "Versioned resource pack and update log"],
    premiumKit: {
      title: "Start with a bounded, reviewable agent scaffold.",
      description: "Reusable JSON design cards, a local mock tool-dispatch project, pilot checklist, evaluation materials, and future lesson outlines. No provider account is required for the scaffold; recorded video lessons are not part of this pack.",
      items: ["Task brief and tool-contract JSON templates", "Python scaffold that validates tool permissions and arguments", "Scope/contracts and mock-pilot labs", "Public-document triage case study and pilot checklist", "Version 1.0.0 changelog and update policy"]
    },
    faq: [
      { q: "Is this a ready-to-run autonomous agent?", a: "No. It is a reusable design and implementation starter kit. You adapt, build and operate the agent in your environment." },
      { q: "Are API credits included?", a: "No. Any provider usage is arranged and billed directly through the provider you select." }
    ],
    checkoutUrl: "https://payhip.com/b/gUndY"
  },
  {
    id: "distributed-architecture-course",
    slug: "distributed-architecture-design-course",
    name: "Distributed Architecture Design Course",
    category: "Software Architecture",
    format: "Self-paced architecture course",
    level: "Intermediate",
    price: "$1499.00",
    priceValue: 1499,
    currency: "USD",
    featured: false,
    shortDescription: "Turn product needs into clear service boundaries, data flows and operational tradeoffs.",
    description: "A practical design course for engineers moving from feature delivery to system-level decisions. Translate requirements into architecture views, compare synchronous and asynchronous flows, define data ownership, plan for growth and communicate tradeoffs in a reviewable design proposal.",
    audience: "For developers, tech leads and early-career architects who want a repeatable process for explaining and evaluating system designs.",
    requirements: ["Experience building or maintaining a software application", "Familiarity with APIs and databases", "No particular cloud provider required"],
    learn: [
      { title: "Requirements to Constraints", detail: "Clarify user needs, quality goals and constraints before choosing components." },
      { title: "Boundaries and Ownership", detail: "Map responsibilities, interfaces and data ownership across services." },
      { title: "Data and Communication", detail: "Compare APIs, events, queues and storage choices for a given workflow." },
      { title: "Scale and Reliability", detail: "Identify bottlenecks, failure domains and reasonable resilience patterns." },
      { title: "Design Review", detail: "Present alternatives, tradeoffs, risks and open decisions in an architecture proposal." }
    ],
    included: ["Self-paced course modules", "Architecture canvases", "Design review rubric", "Example system proposals", "Decision record templates", "Editable Mermaid architecture views", "Capacity worksheet tool and two design labs", "Versioned resource pack and update log"],
    premiumKit: {
      title: "Trace requirements into reviewable architecture.",
      description: "Editable architecture templates, a transparent workload estimator, two design labs, and a synthetic subscription-billing case. Includes future lesson outlines; recorded video lessons are not part of this pack.",
      items: ["Mermaid context view, quality-scenario CSV, and ADR template", "Python capacity estimator with explicit assumptions and exclusions", "Requirements-to-view and capacity/failure labs", "Subscription-billing case study with alternatives and failure behavior", "Version 1.0.0 changelog and update policy"]
    },
    faq: [
      { q: "Is this a certification course?", a: "No. It is practical learning material and does not issue an accredited certification." },
      { q: "Does it focus on microservices only?", a: "No. The course compares service-based and simpler architectures so the design can fit the problem." }
    ],
    checkoutUrl: "https://payhip.com/b/vf2SE"
  },
];

/**
 * Returns the product flagged as `featured: true`.
 * Falls back to the first product if none is explicitly marked, so the
 * homepage never renders empty even if the data changes.
 */
function getFeaturedProduct() {
  return TEKVEX_PRODUCTS.find((product) => product.featured) || TEKVEX_PRODUCTS[0];
}

/**
 * Looks up a single product by its URL slug.
 * Used by individual product pages (Phase 2) to know which product to render.
 */
function getProductBySlug(slug) {
  return TEKVEX_PRODUCTS.find((product) => product.slug === slug) || null;
}
