import type { PortfolioData } from '../../core/types/portfolio';

const assetUrl = (relativePath: string): string =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

/**
 * Single centralized configuration for Qui Dang's portfolio.
 * Update profile metadata, editorial manifesto, engineering process,
 * projects, skills-in-practice evidence, publications, and links here without editing UI code.
 */
export const PORTFOLIO_CONFIG: PortfolioData = {
  profile: {
    brandMark: 'QUI.DANG',
    monogram: 'QD.',
    greetingPrefix: 'Building practical',
    greetingHighlight: 'AI & backend systems.',
    firstName: 'Qui',
    lastName: 'Dang',
    roles: [
      'AI Engineer · LLMs, RAG & Open-Source Agents',
      'Backend & ERP Engineer (Python · Java · Go)',
      'DevOps & Self-Hosted MLOps (K8s · Rancher · Coolify)',
    ],
    focusAreas: [
      'Open-Source LLMs, RAG Pipelines & Document AI',
      'Backend & ERP Digital Transformation (Python, Java, Go)',
      'Self-Hosted DevOps (Kubernetes, Rancher, Coolify)',
    ],
    heroBio:
      'AI Engineer and full-stack builder specializing in LLM fine-tuning, RAG systems, enterprise ERP backends, and self-hosted Kubernetes/DevOps infrastructure—turning research and business requirements into production systems.',
    aboutBadge: 'AI ENGINEER · FULL-STACK & DEVOPS',
    aboutHeadlinePrefix: "Hi, I'm",
    aboutHeadlineName: 'Qui Dang.',
    aboutParagraphs: [
      'I am an Information Technology graduate from Nong Lam University (GPA 3.31/4.0, perfect 10/10 graduation thesis, SemEval-2023 ACL co-author) focused on LLM fine-tuning, Vietnamese RAG benchmarks, and practical open-source AI tools engineered for real-world accuracy and data privacy.',
      'Currently, I lead multi-hat digital transformation work at Full In Vietnam Industrial Co., Ltd.—spanning business analysis, requirement discovery, enterprise ERP backend development in Python, Java, and Go, open-source AI adoption, and self-hosted Kubernetes, Rancher, and Coolify infrastructure, complemented by pragmatic frontend delivery.',
    ],
    hudCalloutLabel: 'Editorial studio portrait · Ho Chi Minh City',
    hudMetrics: [
      { label: 'THESIS SCORE', value: '10 / 10' },
      { label: 'SOTA SURPASSED', value: '18 / 31' },
      { label: 'OCR + VLM', value: '85% ACC' },
    ],
    portraitDefaultUrl: assetUrl('assets/portrait-lanyard.jpg'),
    portraitHudUrl: assetUrl('assets/portrait-about.jpg'),
    resumeUrl: assetUrl('assets/Qui_Dang_AI_Engineer_Resume.pdf'),
    resumeFileName: 'Qui_Dang_AI_Engineer_Resume.pdf',
    availabilityLabel: 'AI Engineer · Open to Impactful Engineering Roles',
    location: 'Ho Chi Minh City',
    timezoneLabel: 'Ho Chi Minh City · GMT+7',
    email: 'dbqui1706@gmail.com',
    badge: {
      strapText: 'QUI DANG  ·  AI ENGINEER & SYSTEMS  ·  ',
      organization: 'QUI DANG · AI LAB',
      department: 'AI & SYSTEMS',
      roleTitle: 'AI ENGINEER',
      fullName: 'QUI DANG',
      clearanceCode: 'ID // AI-1706',
      domainTags: 'AI · BACKEND · DEVOPS',
      motto: 'Practical AI. Resilient Backends. Real Impact.',
      backHeadline: 'ENGINEERING CREDENTIALS',
      backSpecs: [
        'AI: LLMs · RAG · LORA · OPEN-SOURCE TOOLS',
        'BACKEND: PYTHON · JAVA · GOLANG · ERP',
        'DEVOPS: KUBERNETES · RANCHER · COOLIFY',
        'RESEARCH: ACL SEMEVAL-2023 · 10/10 THESIS',
      ],
      accentHex: '#050505',
    },
    socials: [
      {
        id: 'github',
        platform: 'github',
        label: 'GitHub',
        handle: '@dbqui1706',
        href: 'https://github.com/dbqui1706',
      },
      {
        id: 'linkedin',
        platform: 'linkedin',
        label: 'LinkedIn',
        handle: 'in/QuiDangBa',
        href: 'https://linkedin.com/in/QuiDangBa',
      },
      {
        id: 'email',
        platform: 'email',
        label: 'Direct Email',
        handle: 'dbqui1706@gmail.com',
        href: 'mailto:dbqui1706@gmail.com',
        copyValue: 'dbqui1706@gmail.com',
      },
    ],
  },
  manifesto: {
    eyebrow: 'ENGINEERING MANIFESTO',
    statement:
      'Great AI engineering bridges research rigor and business reality. It pairs open-source models, resilient ERP backends, and self-hosted infrastructure to turn operational bottlenecks into private, reliable production systems.',
    footnote: 'Grounded in business analysis, open-source AI craftsmanship, and self-hosted DevOps discipline.',
  },
  processSteps: [
    {
      index: '01',
      title: 'Discover & Analyze',
      subtitle: 'Business Analysis & Operational Data',
      description:
        'Work directly with manufacturing and operations stakeholders to uncover domain workflows, extract fragmented data sources, and define clear technical requirements before coding.',
      deliverables: ['Requirement Spec', 'Workflow & Data Audit', 'ERP Scope Matrix'],
    },
    {
      index: '02',
      title: 'Architect & Model',
      subtitle: 'ERP Schemas, RAG & Open-Source Stack',
      description:
        'Design clean ERP backend data contracts, retrieval-augmented generation pipelines, and privacy-first open-source AI architectures tailored to on-premise budgets.',
      deliverables: ['ERP Data Model', 'RAG Retrieval Design', 'Open-Source Tooling Plan'],
    },
    {
      index: '03',
      title: 'Engineer & Fine-Tune',
      subtitle: 'Backend APIs, LoRA & Full-Stack Delivery',
      description:
        'Build production Python, Java, and Go backend services, fine-tune domain LLMs with LoRA/QLoRA and rigorous evaluation metrics, and ship pragmatic web interfaces.',
      deliverables: ['Python / Java / Go APIs', 'LoRA & RAG Benchmarks', 'Full-Stack Integration'],
    },
    {
      index: '04',
      title: 'Deploy & Operate',
      subtitle: 'Self-Hosted K8s, Rancher & On-Premise LLMs',
      description:
        'Containerize and deploy services onto self-hosted Kubernetes, Rancher, and Coolify clusters alongside local llama.cpp inference with repeatable monitoring and hand-off.',
      deliverables: ['K8s / Rancher / Coolify', 'On-Premise LLM Serving', 'Runbooks & Observability'],
    },
  ],
  education: [
    {
      id: 'edu-nlu',
      title: 'Bachelor of Information Technology',
      organization: 'Nong Lam University — Ho Chi Minh City',
      location: 'Ho Chi Minh City',
      period: '08/2021 — 05/2026',
      summary:
        'Comprehensive foundation in software engineering, machine learning, natural language processing, database systems, and enterprise backend architecture.',
      highlights: ['GPA 3.31 / 4.0', 'Perfect 10/10 Graduation Thesis'],
      category: 'education',
    },
    {
      id: 'edu-research',
      title: 'Peer-Reviewed NLP & LLM Research Track',
      organization: 'SemEval-2023 (ACL) & Vietnamese NLP Benchmarks',
      location: 'Academic Research',
      period: '2023 — 2026',
      summary:
        'Conducted empirical research across multi-task instruction tuning, Vietnamese retrieval evaluation (ViRAG-Bench), Seq2Seq sentiment modeling, and ensemble Transformers.',
      highlights: ['SemEval-2023 (ACL) Co-Author', '1st Author ViT5 ABSA Paper'],
      category: 'education',
    },
  ],
  experience: [
    {
      id: 'exp-fullin',
      title: 'Full-Stack AI & ERP Systems Engineer (Digital Transformation)',
      organization: 'Full In Vietnam Industrial Co., Ltd.',
      location: 'Dong An Industrial Park, Thuan An, Binh Duong',
      period: 'Nov 2026 — Present',
      summary:
        'Driving end-to-end digital transformation for a Taiwan-invested wood & furniture export manufacturer. Wearing multiple hats across business analysis, requirement discovery, operational data mining, ERP backend engineering (Python, Java, Go), open-source AI adoption, and self-hosted DevOps on Kubernetes, Rancher, and Coolify.',
      highlights: [
        'ERP Digital Transformation',
        'BA & Requirements Analysis',
        'Open-Source AI & K8s/Coolify',
      ],
      category: 'experience',
    },
    {
      id: 'exp-innotech',
      title: 'AI Engineer Intern',
      organization: 'Innotech Vietnam Corporation',
      location: 'Ho Chi Minh City',
      period: 'Apr 2025 — Jul 2025',
      summary:
        'Self-hosted local open-source LLMs via llama.cpp to strengthen on-premise data privacy and reduce inference cost; engineered an automated document extraction pipeline combining Paddle-OCR and Qwen-7B achieving 85% processing accuracy; built an HS Code Search System for supply chain & logistics exposed through REST APIs.',
      highlights: [
        'Local LLMs (llama.cpp)',
        '85% OCR + Qwen-7B Accuracy',
        'HS Code Logistics API',
      ],
      category: 'experience',
    },
  ],
  metrics: [
    {
      id: 'metric-thesis',
      value: 10,
      suffix: '/10',
      label: 'Graduation Thesis Score',
      watermark: '10/10',
    },
    {
      id: 'metric-sota',
      value: 18,
      suffix: '/31',
      label: 'SOTA IE Benchmarks Surpassed',
      watermark: '18/31',
    },
    {
      id: 'metric-ocr',
      value: 85,
      suffix: '%',
      label: 'OCR + VLM Extraction Accuracy',
      watermark: '85%',
    },
    {
      id: 'metric-papers',
      value: 2,
      suffix: '',
      label: 'Published AI Research Papers',
      watermark: '02',
    },
  ],
  projects: [
    {
      id: 'proj-erp-ai',
      slug: 'enterprise-erp-ai-digital-transformation',
      title: 'Enterprise ERP & AI Digital Transformation',
      category: 'ERP & DevOps',
      status: 'PRODUCTION',
      summary:
        'End-to-end ERP backend modernization, business workflow digitization, open-source AI tooling, and self-hosted Kubernetes/Coolify infrastructure for export manufacturing.',
      description:
        'Leading multi-disciplinary digital transformation at Full In Vietnam Industrial Co., Ltd.—translating factory floor requirements and legacy spreadsheets into structured ERP backend services in Python, Java, and Go, integrated with open-source AI assistants and operated on self-hosted Kubernetes, Rancher, and Coolify clusters.',
      architectureHighlights: [
        'End-to-end business analysis, requirement discovery, and operational data extraction across departments',
        'Modular ERP backend services in Python, Java, and Go with clean relational SQL schemas',
        'Self-hosted deployment platform running Kubernetes, Rancher, and Coolify with zero third-party vendor lock-in',
      ],
      impactMetrics: [
        { label: 'Core Stack', value: 'Py · Java · Go' },
        { label: 'Infra Control', value: 'K8s · Coolify' },
        { label: 'Delivery Scope', value: 'BA -> Ops' },
      ],
      technologies: ['Python', 'Java', 'Golang', 'Kubernetes', 'Rancher', 'Coolify'],
      previewImageUrl: assetUrl('assets/project-kubezero.jpg'),
    },
    {
      id: 'proj-virag-bench',
      slug: 'virag-bench-vietnamese-qa-retrieval',
      title: 'ViRAG-Bench: Vietnamese QA Retrieval Benchmark',
      category: 'AI & RAG',
      status: 'OPEN_SOURCE',
      summary:
        'Comprehensive Vietnamese retrieval-augmented generation benchmark spanning 7+ datasets, 5 domains, and 10 retrieval strategies evaluated with MRR and NDCG@K.',
      description:
        'Designed and implemented a standardized evaluation framework for Vietnamese Question Answering retrieval pipelines using LangChain and ChromaDB, systematically comparing dense, sparse, hybrid, and reranking strategies across diverse real-world domains.',
      architectureHighlights: [
        'Unified benchmark suite spanning 7+ Vietnamese QA datasets across 5 distinct domains',
        'Systematic evaluation of 10 retrieval strategies using reproducible MRR and NDCG@K metrics',
        'Modular LangChain + ChromaDB indexing pipeline enabling fair apples-to-apples retriever comparisons',
      ],
      impactMetrics: [
        { label: 'Datasets', value: '7+ Curated' },
        { label: 'Strategies', value: '10 Tested' },
        { label: 'Domains', value: '5 Covered' },
      ],
      technologies: ['Python', 'LangChain', 'ChromaDB', 'RAG', 'HuggingFace', 'MRR / NDCG@K'],
      previewImageUrl: assetUrl('assets/project-aethermesh.jpg'),
      repositoryUrl: 'https://github.com/dbqui1706',
    },
    {
      id: 'proj-instructuie',
      slug: 'multi-task-instructuie-lora',
      title: 'Multi-Task InstructUIE with LoRA',
      category: 'AI & LLMs',
      status: 'OPEN_SOURCE',
      summary:
        'Parameter-efficient multi-task instruction tuning of LLaMA-3.1 across 31 information extraction datasets with round-robin balancing—earning a 10/10 graduation thesis.',
      description:
        'Fine-tuned LLaMA-3.1 using LoRA across 31 NER, Relation Extraction, and Event Extraction benchmarks with round-robin dataset balancing to mitigate task interference. Surpassed prior SOTA on 18 of 31 benchmarks, achieving gains up to +23.14% F1 on Event Argument extraction.',
      architectureHighlights: [
        'Round-robin multi-task data balancing across 31 heterogeneous Information Extraction datasets',
        'Parameter-efficient LoRA fine-tuning of LLaMA-3.1 with strict schema-guided prompting',
        'Surpassed SOTA across 18/31 benchmarks: +1.36% NER, +13.08% RE, +15.78% Event Trigger, +23.14% Event Argument',
      ],
      impactMetrics: [
        { label: 'SOTA Surpassed', value: '18 / 31' },
        { label: 'Max Gain', value: '+23.14% F1' },
        { label: 'Thesis Score', value: '10 / 10' },
      ],
      technologies: ['PyTorch', 'LLaMA-3.1', 'LoRA', 'HuggingFace', 'Python', 'Multi-Task IE'],
      previewImageUrl: assetUrl('assets/project-vaultedge.jpg'),
      repositoryUrl: 'https://github.com/dbqui1706',
    },
    {
      id: 'proj-innotech-docai',
      slug: 'on-premise-llm-document-extraction',
      title: 'On-Premise LLM & Document Extraction Pipeline',
      category: 'AI & Backend',
      status: 'PRODUCTION',
      summary:
        'Privacy-first local LLM serving with llama.cpp, Paddle-OCR + Qwen-7B automated document extraction (85% accuracy), and an HS Code logistics search REST API.',
      description:
        'Engineered at Innotech Vietnam Corporation to replace external cloud LLM dependencies with self-hosted llama.cpp inference, combining Paddle-OCR layout recognition with Qwen-7B structured extraction and delivering a production HS Code Search System for supply chain & logistics teams.',
      architectureHighlights: [
        'Self-hosted local LLMs via llama.cpp ensuring full on-premise data privacy and lower operational cost',
        'Hybrid Paddle-OCR + Qwen-7B structured document parsing pipeline reaching 85% processing accuracy',
        'RESTful HS Code Search System tailored for customs classification and logistics workflows',
      ],
      impactMetrics: [
        { label: 'Extraction Acc', value: '85%' },
        { label: 'Inference Mode', value: '100% Local' },
        { label: 'API Domain', value: 'HS Logistics' },
      ],
      technologies: ['llama.cpp', 'Paddle-OCR', 'Qwen-7B', 'Python', 'REST API', 'Docker'],
      previewImageUrl: assetUrl('assets/project-pulsestream.jpg'),
    },
    {
      id: 'proj-vit5-absa',
      slug: 'vit5-aspect-based-sentiment-analysis',
      title: 'ViT5 Aspect-Based Sentiment Analysis',
      category: 'AI & LLMs',
      status: 'OPEN_SOURCE',
      summary:
        'First-author Seq2Seq formulation fine-tuning ViT5 on VLSP 2018 for Vietnamese Aspect-Based Sentiment Analysis—outperforming classical SVM and PhoBERT baselines.',
      description:
        'Formulated Vietnamese Aspect-Based Sentiment Analysis as an end-to-end sequence-to-sequence generation task using ViT5 on the VLSP 2018 benchmark, jointly decoding aspect categories and sentiment polarities with 84.04% Aspect F1 and 72.30% Aspect+Polarity F1.',
      architectureHighlights: [
        'End-to-end Seq2Seq target linearization unifying aspect detection and polarity classification in ViT5',
        'Outperformed SVM and PhoBERT baselines on the VLSP 2018 Vietnamese ABSA benchmark',
        'Published as first-author NLP research paper documenting reproducible training and error analysis',
      ],
      impactMetrics: [
        { label: 'Aspect F1', value: '84.04%' },
        { label: 'Aspect+Polarity', value: '72.30%' },
        { label: 'Authorship', value: '1st Author' },
      ],
      technologies: ['ViT5', 'PyTorch', 'Transformers', 'Seq2Seq', 'VLSP 2018', 'Python'],
      previewImageUrl: assetUrl('assets/project-chronotrace.jpg'),
      repositoryUrl: 'https://github.com/dbqui1706',
    },
  ],
  skillsInPractice: [
    {
      id: 'practice-fullin',
      shortLabel: 'Full In ERP & AI',
      projectTitle: 'Enterprise ERP & AI Digital Transformation',
      role: 'Full-Stack AI & ERP Systems Engineer · Full In Vietnam Industrial',
      summary:
        'Translating factory operations into reliable ERP backend services, open-source AI workflows, and self-hosted Kubernetes/Coolify infrastructure from requirement discovery through production.',
      outcome: 'End-to-end BA -> ERP Backend -> Open-Source AI -> K8s/Rancher/Coolify',
      columns: [
        {
          heading: 'Backend & ERP Core',
          items: ['Python, Java & Go APIs', 'Business Analysis & Data Mining', 'Relational SQL & ERP Workflows'],
        },
        {
          heading: 'Open-Source AI',
          items: ['Self-hosted LLM & RAG tools', 'Document & operational automation', 'Privacy-first internal deployment'],
        },
        {
          heading: 'DevOps & Delivery',
          items: ['Kubernetes & Rancher clusters', 'Coolify & Docker orchestration', 'Pragmatic full-stack web UI'],
        },
      ],
    },
    {
      id: 'practice-instructuie',
      shortLabel: 'InstructUIE LoRA',
      projectTitle: 'Multi-Task InstructUIE with LLaMA-3.1 & LoRA',
      role: 'Lead Researcher & Author · Graduation Thesis (10/10)',
      summary:
        'Unified 31 NER, Relation Extraction, and Event Extraction datasets into one LoRA fine-tuned LLaMA-3.1 model with round-robin balancing to surpass prior SOTA on 18 benchmarks.',
      outcome: '18/31 SOTA surpassed · up to +23.14% F1 · Perfect 10/10 Thesis',
      columns: [
        {
          heading: 'LLM Fine-Tuning',
          items: ['LLaMA-3.1 instruction tuning', 'LoRA / QLoRA parameter efficiency', 'PyTorch & HuggingFace stack'],
        },
        {
          heading: 'Data & Balancing',
          items: ['31 multi-task IE benchmarks', 'Round-robin sampling scheduler', 'Structured schema normalization'],
        },
        {
          heading: 'Measured Gains',
          items: ['+1.36% NER & +13.08% RE F1', '+15.78% Event Trigger F1', '+23.14% Event Argument F1'],
        },
      ],
    },
    {
      id: 'practice-innotech',
      shortLabel: 'Innotech Local AI',
      projectTitle: 'On-Premise LLM & Document Extraction System',
      role: 'AI Engineer Intern · Innotech Vietnam Corporation',
      summary:
        'Built private on-premise LLM infrastructure with llama.cpp and automated structured extraction over business documents alongside an HS Code logistics search API.',
      outcome: '85% OCR + Qwen-7B extraction accuracy · 100% on-premise privacy',
      columns: [
        {
          heading: 'Local LLM Serving',
          items: ['llama.cpp quantized hosting', 'On-premise privacy & cost savings', 'Qwen-7B structured prompting'],
        },
        {
          heading: 'Document AI',
          items: ['Paddle-OCR text & layout parsing', 'Hybrid OCR + VLM validation', '85% end-to-end accuracy'],
        },
        {
          heading: 'Backend Integration',
          items: ['HS Code Search REST API', 'Supply chain & logistics retrieval', 'Containerized Python services'],
        },
      ],
    },
  ],
  certificates: [
    {
      id: 'pub-semeval-2023',
      title: '[Co-Author] Ensemble Transformer-based System for African Sentiment Analysis',
      issuer: 'SemEval-2023 (ACL)',
      issuedDate: '2023',
      credentialId: 'SEMEVAL-2023-ACL',
      verifyUrl: 'https://aclanthology.org/events/semeval-2023/',
      accentLabel: 'ACL PUBLICATION',
    },
    {
      id: 'pub-vit5-absa',
      title: '[1st Author] Utilizing T5 Model for Aspect-Based Sentiment Analysis in Vietnamese',
      issuer: 'NLP Research Paper',
      issuedDate: '2024',
      credentialId: 'VIT5-ABSA-2024',
      verifyUrl: 'https://github.com/dbqui1706',
      accentLabel: '1ST AUTHOR PAPER',
    },
    {
      id: 'cred-nlu-it',
      title: 'Bachelor of Information Technology (GPA 3.31 / 4.0)',
      issuer: 'Nong Lam University — Ho Chi Minh City',
      issuedDate: '2021 — 2026',
      credentialId: 'NLU-IT-331',
      verifyUrl: 'https://linkedin.com/in/QuiDangBa',
      accentLabel: 'DEGREE',
    },
    {
      id: 'cred-thesis-10',
      title: 'Graduation Thesis Defense — Perfect Score (10/10)',
      issuer: 'Nong Lam University — Ho Chi Minh City',
      issuedDate: '2025',
      credentialId: 'NLU-THESIS-10',
      verifyUrl: 'https://github.com/dbqui1706',
      accentLabel: 'DISTINCTION',
    },
  ],
  achievements: [
    {
      id: 'ach-thesis',
      title: 'Perfect 10/10 Graduation Thesis Score',
      organization: 'Nong Lam University — Ho Chi Minh City',
      year: '2025',
      description:
        'Awarded a perfect 10/10 defense score for Multi-Task InstructUIE with LoRA, demonstrating rigorous experimental design and strong benchmark gains on LLaMA-3.1.',
      metricBadge: '10 / 10 Score',
    },
    {
      id: 'ach-semeval',
      title: 'Co-Author Published at SemEval-2023 (ACL)',
      organization: 'Association for Computational Linguistics',
      year: '2023',
      description:
        'Co-authored and published a peer-reviewed ACL SemEval-2023 paper presenting an ensemble Transformer architecture for multilingual African sentiment analysis.',
      metricBadge: 'ACL Peer-Reviewed',
    },
    {
      id: 'ach-sota',
      title: 'Outperformed SOTA InstructUIE on 18/31 Benchmarks',
      organization: 'Multi-Task Information Extraction Research',
      year: '2025',
      description:
        'Achieved state-of-the-art improvements across 18 of 31 IE benchmarks using round-robin LoRA tuning, with gains up to +23.14% F1 on Event Argument extraction.',
      metricBadge: 'Up to +23.14% F1',
    },
    {
      id: 'ach-fullin-erp',
      title: 'Leading End-to-End ERP & AI Digital Transformation',
      organization: 'Full In Vietnam Industrial Co., Ltd.',
      year: '2026',
      description:
        'Owning cross-functional delivery from business analysis and ERP backend development (Python, Java, Go) to open-source AI adoption and self-hosted Kubernetes/Coolify infrastructure.',
      metricBadge: 'ERP · AI · DevOps',
    },
  ],
  techStack: [
    { id: 'ts-python', name: 'Python', category: 'AI & Core Backend', proficiency: 'Core', iconKey: 'code' },
    { id: 'ts-go', name: 'Golang', category: 'Backend Services', proficiency: 'Strong', iconKey: 'go' },
    { id: 'ts-java', name: 'Java', category: 'Enterprise ERP', proficiency: 'Strong', iconKey: 'cache' },
    { id: 'ts-pytorch', name: 'PyTorch & HuggingFace', category: 'LLM Fine-Tuning', proficiency: 'Core', iconKey: 'rust' },
    { id: 'ts-rag', name: 'LangChain & RAG', category: 'Retrieval & Agents', proficiency: 'Core', iconKey: 'stream' },
    { id: 'ts-llm', name: 'Open-Source LLMs & llama.cpp', category: 'On-Premise AI', proficiency: 'Core', iconKey: 'telemetry' },
    { id: 'ts-ocr', name: 'Paddle-OCR & VLMs', category: 'Document AI', proficiency: 'Strong', iconKey: 'network' },
    { id: 'ts-chroma', name: 'ChromaDB & Vector DBs', category: 'Semantic Search', proficiency: 'Core', iconKey: 'database' },
    { id: 'ts-k8s', name: 'Kubernetes & Rancher', category: 'DevOps & MLOps', proficiency: 'Strong', iconKey: 'k8s' },
    { id: 'ts-coolify', name: 'Coolify & Docker', category: 'Self-Hosted Infra', proficiency: 'Strong', iconKey: 'container' },
    { id: 'ts-sql-erp', name: 'SQL & ERP Systems', category: 'Data & Operations', proficiency: 'Strong', iconKey: 'iac' },
    { id: 'ts-react', name: 'TypeScript & React', category: 'Pragmatic Full-Stack', proficiency: 'Working', iconKey: 'cloud' },
  ],
};
