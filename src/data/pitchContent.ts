export type DepartmentId =
  | 'prod'
  | 'supply'
  | 'fin'
  | 'sales'
  | 'proc'
  | 'mkt'
  | 'hr';

export interface DepartmentItem {
  id: DepartmentId;
  name: string;
  shortLabel: string;
  painPoint: string;
  practicalFix: string;
  dailyTasks: string[];
  accentHex: string;
  accentColorNum: number;
  whatsappUrl: string;
}

export interface CompanyChallenge {
  index: string;
  title: string;
  detail: string;
}

export interface TrainingProgram {
  id: string;
  title: string;
  audience: string;
  featured?: boolean;
  points: string[];
  ctaLabel: string;
  whatsappUrl: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

const WA_PHONE = '919347620856';
const buildWhatsAppUrl = (text: string) =>
  `https://web.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(text)}`;

export const WHATSAPP_DEMO_URL = buildWhatsAppUrl(
  "Hi People Connect, I'd like to book a practical AI training demo for our team.",
);

export const CONTACT_EMAIL = 'peopleconnect2004@gmail.com';

export const HERO_METRICS = [
  { value: '1,000+', label: 'Employees trained' },
  { value: '4.9/5', label: 'Client rating' },
];

export const COMPANY_CHALLENGES: CompanyChallenge[] = [
  {
    index: '01.',
    title: 'Staff use AI ad-hoc with inconsistent results',
    detail:
      'People try random prompts on their own, get generic output, and quietly go back to slow manual work.',
  },
  {
    index: '02.',
    title: 'Confidential company data gets pasted into public tools',
    detail:
      'Without clear team rules, client numbers, invoices, and contracts end up in unapproved chat windows.',
  },
  {
    index: '03.',
    title: 'Hours disappear into repetitive drafting and follow-ups',
    detail:
      'Skilled staff spend half their day summarizing logs, comparing quotes, and rewriting routine emails.',
  },
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'prod',
    name: 'Production & Operations',
    shortLabel: 'Operations',
    painPoint:
      'Shift handover details get lost in messy chat logs, and technicians waste time hunting through old maintenance records.',
    practicalFix:
      'Turn rough shift notes into clean handover summaries and pull past troubleshooting steps in seconds for supervisor review.',
    dailyTasks: [
      'Clean shift-handover summaries',
      'Structured quality inspection notes',
      'Fast maintenance manual & fault lookup',
    ],
    accentHex: '#FBBF24',
    accentColorNum: 0xfbbf24,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for Production & Operations AI workflows.",
    ),
  },
  {
    id: 'supply',
    name: 'Supply Chain & Logistics',
    shortLabel: 'Supply Chain',
    painPoint:
      'Planners spend mornings piecing together stock spreadsheets, supplier delays, and late-shipment emails manually.',
    practicalFix:
      'Summarize inventory alerts, lead-time changes, and ready-to-send customer delay updates before the morning review.',
    dailyTasks: [
      'Stock & lead-time exception summaries',
      'Clear shipment delay updates for clients',
      'Vendor status report digests',
    ],
    accentHex: '#38BDF8',
    accentColorNum: 0x38bdf8,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for Supply Chain & Logistics AI workflows.",
    ),
  },
  {
    id: 'fin',
    name: 'Finance & Accounts',
    shortLabel: 'Finance',
    painPoint:
      'Accounts teams still re-type invoice line items by hand and spend days spotting mismatches across statements.',
    practicalFix:
      'Extract key invoice fields for quick human verification and highlight reconciliation mismatches before month-end crunch.',
    dailyTasks: [
      'Invoice field extraction for review',
      'Faster reconciliation mismatch checks',
      'Plain-English cash-flow & variance notes',
    ],
    accentHex: '#34D399',
    accentColorNum: 0x34d399,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for Finance & Accounts AI workflows.",
    ),
  },
  {
    id: 'sales',
    name: 'Sales',
    shortLabel: 'Sales',
    painPoint:
      'Hot enquiries wait hours—or days—because reps are stuck formatting quotes, recapping calls, and writing follow-ups.',
    practicalFix:
      'Draft accurate customer replies and proposal summaries from approved product sheets in minutes for the rep to approve.',
    dailyTasks: [
      'Fast quote & reply drafts from product specs',
      'Clean call & meeting action recaps',
      'Timely follow-up sequences',
    ],
    accentHex: '#FB923C',
    accentColorNum: 0xfb923c,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for Sales AI workflows.",
    ),
  },
  {
    id: 'proc',
    name: 'Procurement',
    shortLabel: 'Procurement',
    painPoint:
      'Buyers waste hours opening multiple supplier PDFs just to compare unit rates, GST terms, and delivery timelines.',
    practicalFix:
      'Line up key terms from supplier quotes side by side so buyers can negotiate and approve purchases faster.',
    dailyTasks: [
      'Side-by-side vendor quote comparisons',
      'Supplier history & risk summaries',
      'Clean purchase request drafts',
    ],
    accentHex: '#60A5FA',
    accentColorNum: 0x60a5fa,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for Procurement AI workflows.",
    ),
  },
  {
    id: 'mkt',
    name: 'Marketing',
    shortLabel: 'Marketing',
    painPoint:
      'Lean teams struggle to turn product specs and scattered customer reviews into consistent campaigns without sounding generic.',
    practicalFix:
      'Build repeatable brand-guided workflows to turn customer feedback and product briefs into ready-to-edit campaign drafts.',
    dailyTasks: [
      'Brand-aligned campaign & post drafts',
      'Customer review & feedback themes',
      'Channel-ready copy variations',
    ],
    accentHex: '#FB7185',
    accentColorNum: 0xfb7185,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for Marketing AI workflows.",
    ),
  },
  {
    id: 'hr',
    name: 'Human Resources',
    shortLabel: 'HR',
    painPoint:
      'HR answers the same leave and policy questions every day while onboarding guides and JD updates sit in backlog.',
    practicalFix:
      'Draft accurate policy replies from approved HR handbooks and prepare role-specific onboarding checklists in minutes.',
    dailyTasks: [
      'Approved HR policy answer drafts',
      'Role-specific onboarding packs',
      'Interview & training coordination notes',
    ],
    accentHex: '#A78BFA',
    accentColorNum: 0xa78bfa,
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a demo for HR AI workflows.",
    ),
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'business',
    title: '01. Understanding the Business',
    audience: 'Step 1 · Discovery',
    points: [
      'Map where your teams lose hours to manual work and slow handovers',
      'Review real company documents, reports, and daily workflows',
      'Set practical data-safety rules before anyone starts using AI',
    ],
    ctaLabel: 'Book Demo on WhatsApp',
    whatsappUrl: WHATSAPP_DEMO_URL,
  },
  {
    id: 'role',
    title: '02. Role-Based Training',
    audience: 'Step 2 · Hands-on practice',
    featured: true,
    points: [
      'Practice on real spreadsheets, emails, and tasks specific to each role',
      'Plain-English workflows—no coding or technical background needed',
      'Ready-to-use prompt templates staff can apply immediately',
    ],
    ctaLabel: 'Book Team Demo on WhatsApp',
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to book a Role-Based AI Training demo.",
    ),
  },
  {
    id: 'department',
    title: '03. Function-Wise Adoption',
    audience: 'Step 3 · Team rollout',
    points: [
      'Tailored adoption across Finance, Sales, Operations, HR, and Procurement',
      'Clear approved-tool guidance for managers and IT teams',
      'Delivered on-site at your office or live online across locations',
    ],
    ctaLabel: 'Discuss Rollout on WhatsApp',
    whatsappUrl: buildWhatsAppUrl(
      "Hi People Connect, I'd like to discuss Function-Wise AI Adoption on WhatsApp.",
    ),
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Will AI replace our employees or cut jobs?',
    answer:
      'No. Practical AI takes over repetitive drafting, sorting, and formatting so your people have more time for decisions, clients, and quality work.',
  },
  {
    question: 'Does our team need coding or technical skills?',
    answer:
      'Not at all. Everything is taught in plain English using everyday business tools—emails, spreadsheets, documents, and reports.',
  },
  {
    question: 'How do we keep confidential company data safe?',
    answer:
      'We set clear rules around your approved AI tools first and train staff on what data must never be pasted into public tools.',
  },
  {
    question: 'How quickly will teams see results after training?',
    answer:
      'Right away. Staff practice on their own real daily tasks during the session and leave with ready-to-use workflows for the next morning.',
  },
];
