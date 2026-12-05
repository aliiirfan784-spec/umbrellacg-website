// UCG Academy programme catalogue. Edit here and the ESG & Academy page updates.
// track: esg | acc | sys    level: Executive | Practitioner | Specialist
export const tracks = [
  { id: 'esg', label: 'ESG & Climate' },
  { id: 'acc', label: 'Accounting & Finance' },
  { id: 'sys', label: 'Finance Systems & ERP' }
];

export const levels = ['Executive', 'Practitioner', 'Specialist'];

export const programmes = [
  // ESG & Climate
  { track: 'esg', level: 'Executive', t: 'The board’s ESG agenda in Pakistan and the GCC', d: 'What directors now answer for, the questions to put to management and how to oversee ESG risk at board level.' },
  { track: 'esg', level: 'Executive', t: 'The CFO’s sustainability playbook', d: 'Turning sustainability data into numbers the CFO can stand behind, from budgets and financing to investor calls.' },
  { track: 'esg', level: 'Executive', t: 'Climate risk on the strategy table', d: 'Physical and transition risks in plain language, with scenarios that show how they reach margins, lending and valuations.' },
  { track: 'esg', level: 'Practitioner', t: 'Your first greenhouse gas inventory', d: 'Setting boundaries, collecting activity data and choosing emission factors to produce a scope 1, 2 and 3 inventory.' },
  { track: 'esg', level: 'Practitioner', t: 'IFRS S1 and S2: from gap analysis to first disclosure', d: 'A step-by-step route to the first sustainability and climate disclosures, built around SECP’s phased adoption.' },
  { track: 'esg', level: 'Practitioner', t: 'Sustainability reports people actually read', d: 'Planning, writing and indexing a GRI-based report that is clear, balanced and easy to check.' },
  { track: 'esg', level: 'Practitioner', t: 'Double materiality workshop', d: 'Running stakeholder input, scoring impacts and financial effects, and documenting why each topic is in or out.' },
  { track: 'esg', level: 'Practitioner', t: 'Assurance-ready ESG data', d: 'KPI definitions, data owners, controls and audit trails that stand up to ISAE 3000 assurance.' },
  { track: 'esg', level: 'Specialist', t: 'EU carbon border tax (CBAM) for exporters', d: 'What CBAM asks of steel, aluminium, cement and fertiliser exporters to the EU, and how to calculate embedded emissions.' },
  { track: 'esg', level: 'Specialist', t: 'Net-zero pathways and transition plans', d: 'Science-based targets, abatement options and a costed transition plan that the board can track.' },
  { track: 'esg', level: 'Specialist', t: 'Cutting supplier emissions (scope 3)', d: 'Spend-based and supplier-specific methods, data requests that suppliers can answer, and engagement plans.' },
  { track: 'esg', level: 'Specialist', t: 'Green loans, green sukuk and sustainability-linked finance', d: 'Frameworks, use of proceeds, KPIs and impact reporting for conventional and Islamic sustainable finance.' },
  { track: 'esg', level: 'Specialist', t: 'Portfolio emissions for banks and investors', d: 'Measuring and disclosing the emissions behind loans and investments using the PCAF standard.' },
  // Accounting & Finance
  { track: 'acc', level: 'Executive', t: 'Reading the numbers: finance for non-finance managers', d: 'Profit, cash and the balance sheet explained through your own business, so managers make better calls.' },
  { track: 'acc', level: 'Practitioner', t: 'IFRS 18 and this year’s IFRS changes', d: 'The new income statement structure under IFRS 18 from 2027, plus other amendments that affect this year’s accounts.' },
  { track: 'acc', level: 'Practitioner', t: 'IFRS for SMEs: a complete set of accounts', d: 'Building full financial statements for a small or medium company, with the errors reviewers find most often.' },
  { track: 'acc', level: 'Practitioner', t: 'The five-day close', d: 'Checklists, accruals, reconciliations and review steps that bring month-end close down to five working days.' },
  { track: 'acc', level: 'Practitioner', t: 'Pakistan business tax: income tax, sales tax and withholding', d: 'Returns, withholding regimes, sales tax and the deadlines and notices businesses most often get wrong.' },
  { track: 'acc', level: 'Practitioner', t: 'Qatar tax and payroll compliance', d: 'Corporate income tax, withholding tax, Dhareeba filings, payroll and the Wage Protection System.' },
  { track: 'acc', level: 'Specialist', t: 'Risk-based internal audit and controls', d: 'Building an audit plan around risk, testing controls and reporting findings the audit committee acts on.' },
  { track: 'acc', level: 'Specialist', t: 'US tax season for offshore teams: 1040, 1120-S and 1065', d: 'Preparing US individual and pass-through returns to reviewer-ready standard for CPA firms.' },
  // Finance Systems & ERP
  { track: 'sys', level: 'Executive', t: 'Choosing and implementing an ERP: a finance leader’s guide', d: 'Selecting a system, planning the rollout and avoiding the mistakes that delay go-live and inflate budgets.' },
  { track: 'sys', level: 'Executive', t: 'AI tools for finance teams', d: 'Practical, safe uses of AI for reconciliations, analysis and reporting, and the controls to put around them.' },
  { track: 'sys', level: 'Practitioner', t: 'Odoo accounting, hands-on', d: 'Chart of accounts, journals, bank reconciliation, taxes and reports in Odoo, practised on a live company.' },
  { track: 'sys', level: 'Practitioner', t: 'QuickBooks Online for bookkeepers and firms', d: 'Client setup, bank rules, cleanup and month-end reporting in QuickBooks Online.' },
  { track: 'sys', level: 'Practitioner', t: 'Finance dashboards with Excel and Power BI', d: 'Models, dashboards and management packs that refresh themselves instead of being rebuilt each month.' },
  { track: 'sys', level: 'Specialist', t: 'Audit analytics: testing every transaction', d: 'Using data analytics to test full populations, spot anomalies and focus audit effort where the risk is.' },
  { track: 'sys', level: 'Specialist', t: 'E-invoicing in the GCC: getting your ERP ready', d: 'What Saudi and upcoming GCC e-invoicing rules require of your ERP, master data and processes.' }
];

// Route finder: priority -> suggested services (anchors on the ESG page or other pages) and a programme track.
export const routes = {
  strategy: { label: 'ESG strategy and governance', services: [['ESG strategy and roadmap', '#services'], ['Governance', '#services']], track: 'esg', level: 'Executive' },
  carbon: { label: 'Carbon footprint and reduction', services: [['Carbon accounting', '#services'], ['ESG data systems', '#services']], track: 'esg', level: 'Practitioner' },
  reporting: { label: 'IFRS S1 / S2 or GRI reporting', services: [['Sustainability reporting', '#services'], ['ESG assurance', '#services']], track: 'esg', level: 'Practitioner' },
  climate: { label: 'Climate risk and scenarios', services: [['Climate risk', '#services'], ['Sustainability reporting', '#services']], track: 'esg', level: 'Specialist' },
  finance: { label: 'Green finance and lender questionnaires', services: [['Green finance readiness', '#services'], ['ESG assurance', '#services']], track: 'esg', level: 'Specialist' },
  accounts: { label: 'Accounting, IFRS and tax', services: [['Audit & Assurance', '/audit.html'], ['Taxation', '/tax.html']], track: 'acc', level: '' },
  systems: { label: 'ERP, Odoo and finance systems', services: [['Umbrella ERP', '/erp.html'], ['Accounting & ERP', '/accounting.html']], track: 'sys', level: '' },
  training: { label: 'Training my team', services: [['In-house training', '#inhouse']], track: '', level: '' }
};

export const industries = ['Manufacturing and exports', 'Construction and real estate', 'Trading and distribution', 'Banks and financial services', 'Energy and utilities', 'Hospitality and services', 'NGOs and foundations', 'Accounting and audit firms'];
export const regions = ['Qatar', 'Pakistan', 'UAE / Saudi Arabia', 'Other / multi-country'];
