import type { PortfolioData } from '../../core/types/portfolio';

const assetUrl = (relativePath: string): string =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

/**
 * Single centralized configuration for the entire portfolio.
 * Update profile metadata, editorial manifesto, architecture process,
 * projects, skills-in-practice evidence, and links here without editing UI code.
 */
export const PORTFOLIO_CONFIG: PortfolioData = {
  profile: {
    brandMark: 'ALEX.NGUYEN',
    monogram: 'AN.',
    greetingPrefix: 'Architecting',
    greetingHighlight: 'resilient systems.',
    firstName: 'Alex',
    lastName: 'Nguyen',
    roles: [
      'Backend & Cloud Systems Architect',
      'Distributed Infrastructure Lead',
      'High-Throughput Go & Rust Engineer',
    ],
    focusAreas: [
      'Low-latency Go & Rust backends',
      'Multi-region Kubernetes & Cloud',
      'Event-driven financial ledgers',
    ],
    heroBio:
      'Designing low-latency distributed backends, multi-region cloud platforms, and resilient event-driven architectures engineered for nine-nines clarity and scale.',
    aboutBadge: 'PRINCIPAL ARCHITECT · EDITORIAL PROFILE',
    aboutHeadlinePrefix: "Hi, I'm",
    aboutHeadlineName: 'Alex Nguyen.',
    aboutParagraphs: [
      'I design and lead fault-tolerant backend platforms and cloud-native infrastructure—turning high-concurrency bottlenecks into calm, observable systems built to endure.',
      'From sub-5ms Rust edge gateways and Go microservices to multi-region Kubernetes clusters and Kafka event backbones, my work pairs mechanical sympathy with quiet architectural simplicity.',
    ],
    hudCalloutLabel: 'Editorial studio portrait · Ho Chi Minh City',
    hudMetrics: [
      { label: 'CLUSTER', value: 'MULTI-REGION' },
      { label: 'P99 LATENCY', value: '4.2ms' },
      { label: 'SLA TARGET', value: '99.99%' },
    ],
    portraitDefaultUrl: assetUrl('assets/portrait-lanyard.jpg'),
    portraitHudUrl: assetUrl('assets/portrait-about.jpg'),
    availabilityLabel: 'Available for Principal & Advisory Roles',
    location: 'Ho Chi Minh City',
    timezoneLabel: 'Ho Chi Minh City · GMT+7',
    email: 'alex.nguyen@archsystems.dev',
    badge: {
      strapText: 'ALEX NGUYEN  ·  CLOUD & SYSTEMS ARCHITECT  ·  ',
      organization: 'ARCHSYSTEMS LAB',
      department: 'CLOUD INFRASTRUCTURE',
      roleTitle: 'SYSTEMS ARCHITECT',
      fullName: 'ALEX NGUYEN',
      clearanceCode: 'ID // SYS-042',
      domainTags: 'BACKEND · CLOUD · DISTRIBUTED',
      motto: 'Clarity. Resilience. Sub-10ms Precision.',
      backHeadline: 'ARCHITECTURAL CREDENTIALS',
      backSpecs: [
        'PRIMARY: GO · RUST · TYPESCRIPT',
        'PLATFORM: KUBERNETES · AWS · GCP',
        'DATA: POSTGRESQL · KAFKA · REDIS',
        'FOCUS: ZERO-DOWNTIME MULTI-REGION',
      ],
      accentHex: '#050505',
    },
    socials: [
      {
        id: 'github',
        platform: 'github',
        label: 'GitHub',
        handle: '@alexnguyen-arch',
        href: 'https://github.com',
      },
      {
        id: 'linkedin',
        platform: 'linkedin',
        label: 'LinkedIn',
        handle: 'in/alexnguyen-systems',
        href: 'https://linkedin.com',
      },
      {
        id: 'x',
        platform: 'x',
        label: 'X / Twitter',
        handle: '@alex_sysarch',
        href: 'https://x.com',
      },
      {
        id: 'email',
        platform: 'email',
        label: 'Direct Email',
        handle: 'alex.nguyen@archsystems.dev',
        href: 'mailto:alex.nguyen@archsystems.dev',
        copyValue: 'alex.nguyen@archsystems.dev',
      },
    ],
  },
  manifesto: {
    eyebrow: 'ENGINEERING MANIFESTO',
    statement:
      'Great backend architecture is invisible. It turns chaotic distributed scale into calm, observable, sub-10ms precision — engineered to stay clear and resilient long after launch.',
    footnote: 'Built on Inversion of Control, mechanical sympathy, and measurable production SLAs.',
  },
  processSteps: [
    {
      index: '01',
      title: 'Understand',
      subtitle: 'Domain Invariants & Failure Modes',
      description:
        'Deconstruct throughput profiles, consistency boundaries, tail-latency budgets, and organizational constraints before writing a single line of infrastructure code.',
      deliverables: ['SLA / SLO Budget', 'Threat & Failure Matrix', 'Capacity Model'],
    },
    {
      index: '02',
      title: 'Architect',
      subtitle: 'Decoupled Contracts & Trade-Offs',
      description:
        'Author clear RFCs with explicit Inversion of Control boundaries, storage partitioning strategies, and zero-trust network topologies validated against cost targets.',
      deliverables: ['System RFC', 'IoC Port Contracts', 'Multi-Region Topology'],
    },
    {
      index: '03',
      title: 'Build',
      subtitle: 'Deterministic High-Throughput Execution',
      description:
        'Implement idiomatic Go and Rust services, declarative Terraform/GitOps modules, and isolated unit + chaos test suites with reproducible benchmarks.',
      deliverables: ['Go / Rust Services', 'GitOps IaC', 'Load & Chaos Benchmarks'],
    },
    {
      index: '04',
      title: 'Operate',
      subtitle: 'Observability, FinOps & Smooth Hand-Off',
      description:
        'Ship OpenTelemetry tracing, actionable alerting runbooks, automated DR drills, and lean documentation so teams operate confidently at scale.',
      deliverables: ['OTel Telemetry', 'Zero-Downtime Runbooks', 'FinOps Dashboards'],
    },
  ],
  education: [
    {
      id: 'edu-1',
      title: 'B.S. in Computer Science & Distributed Systems',
      organization: 'University of Technology',
      location: 'Honors Program',
      period: '2016 — 2020',
      summary:
        'Focused on operating systems internals, consensus algorithms (Raft/Paxos), database storage engines, and computer networking.',
      highlights: ['Thesis on Lock-Free In-Memory Indexing', 'GPA 3.88 / 4.0'],
      category: 'education',
    },
    {
      id: 'edu-2',
      title: 'Cloud-Native Architecture & Kubernetes Mastery',
      organization: 'CNCF & Linux Foundation',
      location: 'Global Certification Track',
      period: '2021 — 2024',
      summary:
        'Deep specialization in production Kubernetes cluster operations, service mesh security, eBPF observability, and GitOps automation.',
      highlights: ['CKA & CKS Certified', 'Multi-Cluster Federation'],
      category: 'education',
    },
    {
      id: 'edu-3',
      title: 'AWS & GCP Enterprise Cloud Architecture',
      organization: 'Amazon Web Services & Google Cloud',
      location: 'Professional Track',
      period: '2022 — 2025',
      summary:
        'Architected zero-trust landing zones, FinOps cost optimization strategies, and active-active disaster recovery topologies.',
      highlights: ['Solutions Architect Pro', 'FinOps Certified'],
      category: 'education',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      title: 'Principal Backend & Cloud Architect',
      organization: 'VeloCloud Financial Systems',
      location: 'Singapore / Remote',
      period: '2024 — Present',
      summary:
        'Leading core platform architecture for a real-time payment ledger serving 12M+ active accounts across 3 cloud regions.',
      highlights: ['Sustained 140K RPS @ 4.2ms P99', 'Cut Cloud Infra Spend by 41%'],
      category: 'experience',
    },
    {
      id: 'exp-2',
      title: 'Senior Distributed Systems Engineer',
      organization: 'AetherScale Infrastructure',
      location: 'Remote',
      period: '2022 — 2024',
      summary:
        'Designed multi-tenant event streaming pipelines in Go and Rust, automated Terraform modules, and zero-downtime PostgreSQL sharding.',
      highlights: ['99.995% Multi-Region Uptime', 'Zero-Downtime DB Migration'],
      category: 'experience',
    },
    {
      id: 'exp-3',
      title: 'Backend Software Engineer',
      organization: 'CoreMesh Technologies',
      location: 'Ho Chi Minh City',
      period: '2020 — 2022',
      summary:
        'Built high-concurrency gRPC APIs, Redis caching tiers, and OpenTelemetry tracing pipelines for enterprise logistics platforms.',
      highlights: ['6x Throughput Improvement', 'Full OTel Observability'],
      category: 'experience',
    },
  ],
  metrics: [
    {
      id: 'metric-systems',
      value: 24,
      suffix: '+',
      label: 'Production Systems Shipped',
      watermark: '24+',
    },
    {
      id: 'metric-uptime',
      value: 99.99,
      suffix: '%',
      label: 'Multi-Region SLA',
      watermark: '99.9',
      decimals: 2,
    },
    {
      id: 'metric-years',
      value: 6,
      suffix: '+',
      label: 'Years Architecture XP',
      watermark: '06+',
    },
    {
      id: 'metric-rps',
      value: 140,
      suffix: 'K',
      label: 'Peak RPS Sustained',
      watermark: '140K',
    },
  ],
  projects: [
    {
      id: 'proj-aethermesh',
      slug: 'aethermesh-control-plane',
      title: 'AetherMesh Control Plane',
      category: 'Cloud Infrastructure',
      status: 'PRODUCTION',
      summary:
        'Multi-region service mesh control plane with adaptive circuit breaking, canary traffic shaping, and zero-trust mTLS rotation.',
      description:
        'Engineered an ultra-lightweight xDS control plane in Go that coordinates routing policies, automatic regional failover, and ephemeral SPIFFE certificates across 420+ Kubernetes microservices with sub-second config propagation.',
      architectureHighlights: [
        'Custom Envoy xDS snapshot compiler with incremental delta updates',
        'Automated mTLS identity issuance backed by HashiCorp Vault PKI',
        'Active-active geo-steering with automatic unhealthy-region draining',
      ],
      impactMetrics: [
        { label: 'Config Propagation', value: '180ms' },
        { label: 'Managed Services', value: '420+' },
        { label: 'Failover Recovery', value: '< 2.5s' },
      ],
      technologies: ['Go', 'Envoy Proxy', 'Kubernetes', 'gRPC', 'SPIFFE/SPIRE', 'OpenTelemetry'],
      previewImageUrl: assetUrl('assets/project-aethermesh.jpg'),
      liveUrl: 'https://example.com/aethermesh',
      repositoryUrl: 'https://github.com',
    },
    {
      id: 'proj-pulsestream',
      slug: 'pulsestream-event-ledger',
      title: 'PulseStream Event Ledger',
      category: 'Distributed Systems',
      status: 'PRODUCTION',
      summary:
        'Idempotent double-entry financial ledger powered by Kafka, Go workers, and partitioned PostgreSQL with strict serializability.',
      description:
        'Designed a deterministic event-sourced transaction engine capable of clearing high-volume settlement workloads with end-to-end idempotency keys, outbox pattern delivery, and real-time audit snapshots.',
      architectureHighlights: [
        'Transactional outbox relay guaranteeing exactly-once ledger postings',
        'Lock-free hot-account batching eliminating row contention spikes',
        'Automated reconciliation pipeline verifying 100% invariant parity hourly',
      ],
      impactMetrics: [
        { label: 'Peak Throughput', value: '140K TPS' },
        { label: 'P99 Write Latency', value: '6.8ms' },
        { label: 'Data Loss Events', value: '0' },
      ],
      technologies: ['Go', 'Apache Kafka', 'PostgreSQL', 'Redis Cluster', 'Protobuf', 'Prometheus'],
      previewImageUrl: assetUrl('assets/project-pulsestream.jpg'),
      liveUrl: 'https://example.com/pulsestream',
      repositoryUrl: 'https://github.com',
    },
    {
      id: 'proj-vaultedge',
      slug: 'vaultedge-api-gateway',
      title: 'VaultEdge API Gateway',
      category: 'Edge & Security',
      status: 'OPEN_SOURCE',
      summary:
        'Sub-5ms zero-trust edge gateway written in Rust with token-bucket distributed rate limiting and WASM policy plugins.',
      description:
        'Built a memory-safe, Tokio-powered reverse proxy engineered to absorb burst traffic while enforcing JWT/OIDC verification, adaptive sliding-window rate limits, and custom WebAssembly request filters.',
      architectureHighlights: [
        'Zero-copy HTTP/3 and gRPC proxying built on Rust Tokio & Hyper',
        'CRDT-synced edge rate limiter with graceful Redis fallback',
        'Hot-reloadable WebAssembly plugin sandbox for tenant auth rules',
      ],
      impactMetrics: [
        { label: 'Edge Overhead', value: '1.9ms' },
        { label: 'Memory Footprint', value: '28MB' },
        { label: 'GitHub Stars', value: '4.8K+' },
      ],
      technologies: ['Rust', 'Tokio', 'WebAssembly', 'Redis', 'HTTP/3', 'eBPF'],
      previewImageUrl: assetUrl('assets/project-vaultedge.jpg'),
      liveUrl: 'https://example.com/vaultedge',
      repositoryUrl: 'https://github.com',
    },
    {
      id: 'proj-kubezero',
      slug: 'kubezero-gitops-platform',
      title: 'KubeZero GitOps Platform',
      category: 'Cloud Infrastructure',
      status: 'PRODUCTION',
      summary:
        'Self-service internal developer platform provisioning ephemeral preview environments and hardened EKS/GKE clusters in minutes.',
      description:
        'Created a declarative infrastructure control plane combining Terraform modules, ArgoCD ApplicationSets, and Crossplane compositions so product teams deploy compliant services without manual cloud tickets.',
      architectureHighlights: [
        'Policy-as-code guardrails with OPA Gatekeeper and Kyverno',
        'Karpenter spot-instance orchestration cutting compute costs by 41%',
        'Automated drift detection and immutable blue/green rollouts',
      ],
      impactMetrics: [
        { label: 'Cluster Spin-Up', value: '7 mins' },
        { label: 'Cloud Cost Saved', value: '41%' },
        { label: 'Deploy Frequency', value: '60/day' },
      ],
      technologies: ['Kubernetes', 'Terraform', 'ArgoCD', 'AWS EKS', 'Crossplane', 'OPA'],
      previewImageUrl: assetUrl('assets/project-kubezero.jpg'),
      liveUrl: 'https://example.com/kubezero',
    },
    {
      id: 'proj-chronotrace',
      slug: 'chronotrace-observability',
      title: 'ChronoTrace Observability',
      category: 'Observability & Data',
      status: 'ACTIVE_RND',
      summary:
        'High-cardinality OpenTelemetry trace ingestion pipeline backed by ClickHouse with real-time tail-based anomaly scoring.',
      description:
        'Architected a columnar telemetry storage and query layer that ingests billions of spans daily, automatically correlating p99 latency regressions with recent Git commits and infrastructure autoscaling events.',
      architectureHighlights: [
        'Dynamic tail-based sampling retaining 100% of error and slow traces',
        'ClickHouse materialized views for instant sub-second service dependency maps',
        'Automated root-cause alerting integrated with Slack and PagerDuty',
      ],
      impactMetrics: [
        { label: 'Spans / Day', value: '2.4B' },
        { label: 'Query Speed', value: '320ms' },
        { label: 'MTTR Reduction', value: '-64%' },
      ],
      technologies: ['ClickHouse', 'OpenTelemetry', 'Go', 'Kafka', 'Grafana', 'TypeScript'],
      previewImageUrl: assetUrl('assets/project-chronotrace.jpg'),
      repositoryUrl: 'https://github.com',
    },
    {
      id: 'proj-stratadb',
      slug: 'stratadb-shard-orchestrator',
      title: 'StrataDB Shard Orchestrator',
      category: 'Distributed Systems',
      status: 'OPEN_SOURCE',
      summary:
        'Kubernetes operator automating PostgreSQL logical sharding, live rebalancing, and point-in-time recovery across zones.',
      description:
        'Developed a Go Kubernetes operator that manages stateful PostgreSQL clusters with automated streaming replication, zero-downtime shard splitting via logical decoding, and encrypted S3/GCS WAL archiving.',
      architectureHighlights: [
        'Automated online shard rebalancing using PostgreSQL logical replication',
        'Continuous WAL verification with automated weekly DR restore drills',
        'Built-in connection pooling orchestration via PgBouncer sidecars',
      ],
      impactMetrics: [
        { label: 'Max Cluster Size', value: '48 TB' },
        { label: 'Failover RPO', value: '0 sec' },
        { label: 'Failover RTO', value: '14 sec' },
      ],
      technologies: ['PostgreSQL', 'Go', 'Kubernetes Operator', 'PgBouncer', 'WAL-G', 'Docker'],
      previewImageUrl: assetUrl('assets/project-stratadb.jpg'),
      repositoryUrl: 'https://github.com',
    },
  ],
  skillsInPractice: [
    {
      id: 'practice-pulsestream',
      shortLabel: 'PulseStream',
      projectTitle: 'PulseStream Financial Event Ledger',
      role: 'Principal Systems Architect · End-to-End Platform',
      summary:
        'Eliminated hot-row lock contention on high-velocity settlement accounts by combining transactional outbox relays with partitioned write queues.',
      outcome: '140K TPS sustained · 6.8ms P99 write latency · 0 data loss events',
      columns: [
        {
          heading: 'Core Services',
          items: ['Go (Lock-free batching)', 'gRPC + Protobuf contracts', 'Idempotency key middleware'],
        },
        {
          heading: 'Data & Streaming',
          items: ['Apache Kafka (48 partitions)', 'Sharded PostgreSQL 16', 'Redis Cluster rate guard'],
        },
        {
          heading: 'Reliability & Ops',
          items: ['OpenTelemetry spans', 'Prometheus SLO alerts', 'Hourly invariant verifier'],
        },
      ],
    },
    {
      id: 'practice-aethermesh',
      shortLabel: 'AetherMesh',
      projectTitle: 'AetherMesh Multi-Region Control Plane',
      role: 'Cloud Infrastructure Lead · Service Mesh & Security',
      summary:
        'Unified traffic steering and zero-trust identity rotation across 420+ production Kubernetes workloads spanning 3 geographic regions.',
      outcome: '180ms global config push · <2.5s automatic regional failover',
      columns: [
        {
          heading: 'Control Plane',
          items: ['Go xDS Delta Compiler', 'Envoy Proxy sidecars', 'Adaptive circuit breakers'],
        },
        {
          heading: 'Zero-Trust Infra',
          items: ['Kubernetes Federation', 'SPIFFE / SPIRE mTLS', 'HashiCorp Vault PKI'],
        },
        {
          heading: 'Delivery & FinOps',
          items: ['Terraform + ArgoCD', 'Karpenter ARM64 nodes', '41% compute cost drop'],
        },
      ],
    },
    {
      id: 'practice-vaultedge',
      shortLabel: 'VaultEdge',
      projectTitle: 'VaultEdge Rust Zero-Trust Gateway',
      role: 'Creator & Core Maintainer · Edge Security',
      summary:
        'Replaced heavy JVM gateway tiers with a 28MB Rust reverse proxy featuring live WebAssembly tenant policies and CRDT rate limits.',
      outcome: '1.9ms edge overhead · 28MB RAM footprint · 4.8K+ GitHub stars',
      columns: [
        {
          heading: 'Systems Core',
          items: ['Rust + Tokio async runtime', 'Zero-copy HTTP/3 & Hyper', 'Memory-safe buffer pools'],
        },
        {
          heading: 'Security & Policy',
          items: ['WASM plugin sandbox', 'JWT / OIDC edge verifier', 'eBPF DDoS packet filters'],
        },
        {
          heading: 'Testing & CI',
          items: ['Property-based fuzzing', 'Automated k6 load gates', 'Multi-arch Docker builds'],
        },
      ],
    },
  ],
  certificates: [
    {
      id: 'cert-aws-sap',
      title: 'AWS Certified Solutions Architect — Professional',
      issuer: 'Amazon Web Services',
      issuedDate: 'Jan 2025',
      credentialId: 'AWS-SAP-90421',
      verifyUrl: 'https://aws.amazon.com/certification/',
      accentLabel: 'CLOUD ARCHITECTURE',
    },
    {
      id: 'cert-cka',
      title: 'Certified Kubernetes Administrator (CKA)',
      issuer: 'Cloud Native Computing Foundation',
      issuedDate: 'Aug 2024',
      credentialId: 'LF-CKA-77193',
      verifyUrl: 'https://www.cncf.io/training/certification/cka/',
      accentLabel: 'ORCHESTRATION',
    },
    {
      id: 'cert-gcp-pca',
      title: 'Professional Cloud Architect',
      issuer: 'Google Cloud',
      issuedDate: 'May 2024',
      credentialId: 'GCP-PCA-51820',
      verifyUrl: 'https://cloud.google.com/certification/cloud-architect',
      accentLabel: 'MULTI-CLOUD',
    },
    {
      id: 'cert-cks',
      title: 'Certified Kubernetes Security Specialist (CKS)',
      issuer: 'Linux Foundation',
      issuedDate: 'Nov 2024',
      credentialId: 'LF-CKS-64012',
      verifyUrl: 'https://www.cncf.io/training/certification/cks/',
      accentLabel: 'ZERO-TRUST',
    },
    {
      id: 'cert-tf',
      title: 'HashiCorp Certified: Terraform Associate',
      issuer: 'HashiCorp',
      issuedDate: 'Mar 2023',
      credentialId: 'HCP-TF-33814',
      verifyUrl: 'https://www.hashicorp.com/certification',
      accentLabel: 'INFRA AS CODE',
    },
    {
      id: 'cert-kafka',
      title: 'Confluent Certified Apache Kafka Architect',
      issuer: 'Confluent',
      issuedDate: 'Oct 2023',
      credentialId: 'CCDAK-88219',
      verifyUrl: 'https://www.confluent.io/certification/',
      accentLabel: 'EVENT STREAMING',
    },
  ],
  achievements: [
    {
      id: 'ach-1',
      title: 'Zero-Downtime Multi-Region Core Migration',
      organization: 'VeloCloud Financial Systems',
      year: '2025',
      description:
        'Migrated 18TB of live financial state from single-region monolith databases to an active-active 3-region topology with zero customer-facing downtime.',
      metricBadge: '0s Downtime · 18TB Live',
    },
    {
      id: 'ach-2',
      title: '41% Cloud Infrastructure FinOps Reduction',
      organization: 'Enterprise Platform Engineering',
      year: '2024',
      description:
        'Redesigned compute autoscaling with Karpenter, ARM64 Graviton migration, and cold-tier storage lifecycles, saving $480K annually.',
      metricBadge: '$480K / yr Saved',
    },
    {
      id: 'ach-3',
      title: 'Open-Source Maintainer — VaultEdge Gateway',
      organization: 'GitHub Cloud-Native Ecosystem',
      year: '2024',
      description:
        'Authored and maintained a Rust zero-trust API gateway adopted by 60+ startups and recognized in cloud-native engineering newsletters.',
      metricBadge: '4.8K+ GitHub Stars',
    },
    {
      id: 'ach-4',
      title: 'Cloud-Native Architecture Speaker',
      organization: 'Systems Engineering Summit',
      year: '2025',
      description:
        'Delivered technical deep-dive sessions on deterministic event ledgers, tail-latency elimination, and pragmatic IoC in Go & Rust services.',
      metricBadge: 'Keynote Track',
    },
  ],
  techStack: [
    { id: 'ts-go', name: 'Go (Golang)', category: 'Core Backend', proficiency: 'Principal', iconKey: 'go' },
    { id: 'ts-rust', name: 'Rust', category: 'Systems & Edge', proficiency: 'Advanced', iconKey: 'rust' },
    { id: 'ts-k8s', name: 'Kubernetes', category: 'Orchestration', proficiency: 'Principal', iconKey: 'k8s' },
    { id: 'ts-aws', name: 'AWS & GCP', category: 'Multi-Cloud', proficiency: 'Principal', iconKey: 'cloud' },
    { id: 'ts-kafka', name: 'Apache Kafka', category: 'Event Streaming', proficiency: 'Principal', iconKey: 'stream' },
    { id: 'ts-pg', name: 'PostgreSQL', category: 'Data Storage', proficiency: 'Principal', iconKey: 'database' },
    { id: 'ts-tf', name: 'Terraform', category: 'Infra as Code', proficiency: 'Principal', iconKey: 'iac' },
    { id: 'ts-grpc', name: 'gRPC & Protobuf', category: 'RPC & Mesh', proficiency: 'Principal', iconKey: 'network' },
    { id: 'ts-redis', name: 'Redis Cluster', category: 'In-Memory Cache', proficiency: 'Advanced', iconKey: 'cache' },
    { id: 'ts-otel', name: 'OpenTelemetry', category: 'Observability', proficiency: 'Advanced', iconKey: 'telemetry' },
    { id: 'ts-docker', name: 'Docker & eBPF', category: 'Containers', proficiency: 'Advanced', iconKey: 'container' },
    { id: 'ts-ts', name: 'TypeScript', category: 'Control Planes', proficiency: 'Advanced', iconKey: 'code' },
  ],
};
