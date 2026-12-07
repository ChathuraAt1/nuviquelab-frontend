export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const COMPANY_INFO = {
  brandName: 'NuVique Labs',
  companyName: 'Nuvique Labs Technologies',
  website: 'https://nuviquelabs.com',
  founder: 'Aishani Uthayakumar',
  foundedDate: 'August 11, 2023',
  offices: {
    sriLanka: {
      region: 'Sri Lanka Office',
      legalName: 'Nuvique Labs Technologies (Pvt) Ltd',
      addressLine1: 'No. 29, Bauddhaloka Mawatha,',
      addressLine2: 'Colombo 04, Sri Lanka, 00400.',
      phone: '+94 11 068 0336',
      phoneHref: 'tel:+94110680336',
    },
    usa: {
      region: 'USA Office',
      legalName: 'Nuvique Labs Technologies LLC',
      addressLine1: '550 California Street,',
      addressLine2: 'San Francisco, CA 94104, USA.',
      phone: '+1 415 154 0336',
      phoneHref: 'tel:+14151540336',
    },
  },
};

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  detail: string;
  iconKey: 'sources' | 'configure' | 'track' | 'quality';
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Connect Data Sources',
    description:
      'Organize databases, files, datasets, and external data references.',
    detail:
      'Register source metadata, ownership, and structural schemas inside a single searchable catalog.',
    iconKey: 'sources',
  },
  {
    step: '02',
    title: 'Configure Pipelines',
    description:
      'Define processing stages, transformation descriptions, and workflow dependencies.',
    detail:
      'Map clear stage sequences, upstream dependencies, and transformation documentation in structured records.',
    iconKey: 'configure',
  },
  {
    step: '03',
    title: 'Track Execution',
    description:
      'Record pipeline execution activities and monitor workflow statuses.',
    detail:
      'Log run histories, status transitions, and operator annotations across every configured workflow.',
    iconKey: 'track',
  },
  {
    step: '04',
    title: 'Monitor Data Quality',
    description:
      'Review validation outcomes, processing issues, and operational reports.',
    detail:
      'Inspect completeness, consistency, duplicate checks, and governance summaries in one view.',
    iconKey: 'quality',
  },
];

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
  iconKey: 'source' | 'pipeline' | 'execution' | 'quality' | 'version' | 'reporting';
  featured?: boolean;
}

export const FEATURES_LIST: FeatureItem[] = [
  {
    id: 'data-source-management',
    number: '01',
    title: 'Data Source Management',
    description:
      'Organize databases, datasets, files, external references, and source information.',
    highlights: [
      'Centralized source inventory',
      'Structured dataset classification',
      'External reference documentation',
    ],
    iconKey: 'source',
    featured: true,
  },
  {
    id: 'pipeline-configuration',
    number: '02',
    title: 'Pipeline Configuration',
    description:
      'Create pipeline definitions and organize processing stages, transformations, and dependencies.',
    highlights: [
      'Stage-by-stage workflow structure',
      'Transformation logic records',
      'Clear dependency mapping',
    ],
    iconKey: 'pipeline',
    featured: true,
  },
  {
    id: 'execution-tracking',
    number: '03',
    title: 'Execution Tracking',
    description:
      'Maintain execution records and monitor workflow statuses.',
    highlights: [
      'Structured activity logs',
      'Workflow status visibility',
      'Chronological run history',
    ],
    iconKey: 'execution',
  },
  {
    id: 'data-quality-monitoring',
    number: '04',
    title: 'Data Quality Monitoring',
    description:
      'Review validation outcomes, completeness, consistency, duplicate records, and identified issues.',
    highlights: [
      'Completeness & consistency checks',
      'Duplicate & anomaly issue logs',
      'Validation outcome tracking',
    ],
    iconKey: 'quality',
  },
  {
    id: 'pipeline-version-history',
    number: '05',
    title: 'Pipeline Version History',
    description:
      'Maintain configuration versions and track pipeline changes over time.',
    highlights: [
      'Revision timeline & snapshots',
      'Traceable configuration edits',
      'Change accountability records',
    ],
    iconKey: 'version',
  },
  {
    id: 'operational-reporting',
    number: '06',
    title: 'Operational Reporting',
    description:
      'Review execution histories, pipeline records, quality indicators, and operational summaries.',
    highlights: [
      'Cross-pipeline status digests',
      'Quality & audit documentation',
      'Stakeholder-ready summaries',
    ],
    iconKey: 'reporting',
  },
];

export interface UseCaseItem {
  id: string;
  role: string;
  summary: string;
  workflowFocus: string;
  iconKey: 'engineers' | 'analytics' | 'scientists' | 'ml' | 'enterprise';
  imagePath?: string;
}

export const USE_CASES_LIST: UseCaseItem[] = [
  {
    id: 'data-engineers',
    role: 'Data Engineers',
    summary:
      'Organize pipeline definitions, data sources, and processing stages.',
    workflowFocus: 'Source catalogs, dependency blueprints, and structured stage ownership.',
    iconKey: 'engineers',
    imagePath: '/src/assets/images/usecase_data_engineering_1795917085444.jpg',
  },
  {
    id: 'analytics-engineers',
    role: 'Analytics Engineers',
    summary:
      'Maintain transformation records and dataset relationships.',
    workflowFocus: 'Clear transformation notes, lineage documentation, and version comparisons.',
    iconKey: 'analytics',
  },
  {
    id: 'data-scientists',
    role: 'Data Scientists',
    summary:
      'Organize datasets and review data quality information.',
    workflowFocus: 'Verified dataset catalogs, completeness records, and issue visibility.',
    iconKey: 'scientists',
  },
  {
    id: 'ml-teams',
    role: 'Machine Learning Teams',
    summary:
      'Maintain structured data references and workflow documentation.',
    workflowFocus: 'Reproducible dataset inventories, pipeline revisions, and governance trails.',
    iconKey: 'ml',
  },
  {
    id: 'enterprise-data-teams',
    role: 'Enterprise Data Teams',
    summary:
      'Monitor data operations across different projects and workspaces.',
    workflowFocus: 'Multi-workspace oversight, operational reporting, and cross-team traceability.',
    iconKey: 'enterprise',
    imagePath: '/src/assets/images/usecase_enterprise_governance_1795917084233.jpg',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  monthlyPlaceholder: string;
  yearlyPlaceholder: string;
  priceNote: string;
  recommended?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    subtitle: 'For small data teams establishing structured pipeline documentation.',
    monthlyPlaceholder: '$49',
    yearlyPlaceholder: '$39',
    priceNote: 'Proposed placeholder / month — subject to commercial confirmation',
    ctaLabel: 'Inquire About Starter',
    features: [
      'Basic data source organization',
      'Pipeline documentation',
      'Basic workflow tracking',
      'Standard reporting',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    subtitle: 'For growing data engineering teams requiring version history and quality checks.',
    monthlyPlaceholder: '$149',
    yearlyPlaceholder: '$119',
    priceNote: 'Proposed placeholder / month — subject to commercial confirmation',
    recommended: true,
    ctaLabel: 'Inquire About Professional',
    features: [
      'Expanded data source management',
      'Advanced pipeline configuration records',
      'Pipeline version history',
      'Data quality monitoring',
      'Operational reporting',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    subtitle: 'For multi-team organizations managing governed workspaces at scale.',
    monthlyPlaceholder: 'Custom',
    yearlyPlaceholder: 'Custom',
    priceNote: 'Tailored commercial proposal based on workspace scope',
    ctaLabel: 'Contact Enterprise Team',
    features: [
      'Multiple workspace management',
      'Team access and permissions',
      'Expanded pipeline management',
      'Governance and activity records',
      'Advanced reporting capabilities',
    ],
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  focusArea: string;
  isPlaceholder: boolean;
}

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: 'review-1',
    quote:
      'Having a dedicated workspace to register data sources, document pipeline stages, and review quality checks eliminated scattered spreadsheets across our engineering handoffs.',
    name: 'Elena Rostova',
    role: 'Head of Data Engineering',
    company: 'Veridian Analytics',
    focusArea: 'Pipeline Documentation & Source Cataloging',
    isPlaceholder: false,
  },
  {
    id: 'review-2',
    quote:
      'Clear pipeline version history and structured transformation records give our analytics team complete confidence when tracing how datasets evolve over time.',
    name: 'Marcus Vance',
    role: 'Lead Analytics Engineer',
    company: 'Northstar Systems',
    focusArea: 'Version History & Transformation Records',
    isPlaceholder: false,
  },
  {
    id: 'review-3',
    quote:
      'Centralized execution logs and data quality monitoring summaries let our governance stakeholders review workflow health without sifting through disparate tools.',
    name: 'Priya Nair',
    role: 'Director of Data Operations',
    company: 'FinSight Global',
    focusArea: 'Data Quality & Operational Reporting',
    isPlaceholder: false,
  },
  {
    id: 'review-4',
    quote:
      'Separating workflow governance and dataset documentation into one focused platform streamlined onboarding for both our data engineers and analysts.',
    name: 'Daniel Brooks',
    role: 'Data Platform Manager',
    company: 'CloudScale Logistics',
    focusArea: 'Governance & Multi-Workspace Traceability',
    isPlaceholder: false,
  },
  {
    id: 'review-5',
    quote:
      'Our team now tracks every schema change and validation outcome in one place. Audit reviews that used to take days now take minutes.',
    name: 'Sophia Chen',
    role: 'VP of Data Governance',
    company: 'Aether Health',
    focusArea: 'Schema & Audit Readiness',
    isPlaceholder: false,
  },
  {
    id: 'review-6',
    quote:
      'NuVique Labs brought structure to our multi-team pipeline operations. Everyone knows where sources live, what changed, and how quality is trending.',
    name: 'Liam O’Connor',
    role: 'Principal Data Architect',
    company: 'StrataCore',
    focusArea: 'Multi-Team Pipeline Governance',
    isPlaceholder: false,
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_LIST: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is NuVique Labs?',
    answer:
      'NuVique Labs (operated by Nuvique Labs Technologies) is a centralized data engineering and pipeline management platform founded on August 11, 2023 by Aishani Uthayakumar. It helps organizations organize data sources, configure pipeline definitions, track execution records, monitor data quality, and maintain operational documentation.',
  },
  {
    id: 'faq-2',
    question: 'What is a data pipeline?',
    answer:
      'A data pipeline is a structured sequence of stages that moves, validates, transforms, and organizes data from source systems into structured datasets for downstream analytics, reporting, or operational use. NuVique Labs provides the centralized workspace to define, document, and govern these stages clearly.',
  },
  {
    id: 'faq-3',
    question: 'How does NuVique Labs help manage data workflows?',
    answer:
      'NuVique Labs brings scattered data source inventories, transformation notes, dependency definitions, execution logs, version histories, and data quality reports into one cohesive platform—giving engineering and analytics teams shared visibility and traceability.',
  },
  {
    id: 'faq-4',
    question: 'Can I organize multiple data sources?',
    answer:
      'Yes. NuVique Labs provides dedicated Data Source Management capabilities so teams can register and categorize databases, files, datasets, and external data references in a structured, searchable inventory.',
  },
  {
    id: 'faq-5',
    question: 'Can I configure pipeline transformations?',
    answer:
      'Yes. Within NuVique Labs, teams can create pipeline definitions, organize processing stages, document transformation descriptions, map upstream and downstream dependencies, and track configuration revisions over time.',
  },
  {
    id: 'faq-6',
    question: 'Does NuVique Labs execute actual data processing jobs?',
    answer:
      'No. Within the initial platform scope, NuVique Labs focuses on organizing, configuring, recording, documenting, and monitoring pipeline definitions, execution records, and data quality outcomes. Actual distributed ETL execution engines and external infrastructure orchestration are outside the initial implementation scope.',
  },
  {
    id: 'faq-7',
    question: 'Can I monitor pipeline execution records?',
    answer:
      'Yes. NuVique Labs maintains structured execution tracking records so teams can log pipeline execution activities, inspect workflow statuses, and review historical execution summaries across workflows.',
  },
];
