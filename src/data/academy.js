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
  { track: 'esg', level: 'Executive', t: 'ESG for boards and directors', d: 'What directors are accountable for, the questions to ask management and how to oversee ESG risk.' },
  { track: 'esg', level: 'Executive', t: 'Sustainability for CFOs', d: 'Linking sustainability data to the financial statements, budgets, financing and investor reporting.' },
  { track: 'esg', level: 'Executive', t: 'Climate risk for leadership teams', d: 'Physical and transition risks in plain terms, and how they reach strategy, lending and valuations.' },
  { track: 'esg', level: 'Executive', t: 'ESG governance and accountability', d: 'Board and committee roles, policies, reporting lines and incentives that make ESG commitments stick.' },
  { track: 'esg', level: 'Practitioner', t: 'Carbon accounting: scope 1, 2 and 3', d: 'Building a greenhouse gas inventory under the GHG Protocol, from boundaries to emission factors.' },
  { track: 'esg', level: 'Practitioner', t: 'IFRS S1 and S2 in practice', d: 'Preparing general sustainability and climate disclosures, with worked examples for Pakistani listed companies.' },
  { track: 'esg', level: 'Practitioner', t: 'GRI sustainability reporting', d: 'Planning, drafting and indexing a report against the GRI Standards.' },
  { track: 'esg', level: 'Practitioner', t: 'Materiality and double materiality', d: 'Running a stakeholder-based assessment and documenting the topics you report on.' },
  { track: 'esg', level: 'Practitioner', t: 'ESG data, controls and assurance readiness', d: 'KPI definitions, data owners, controls and audit trails that hold up to ISAE 3000 assurance.' },
  { track: 'esg', level: 'Practitioner', t: 'Climate scenario analysis', d: 'Choosing scenarios, assessing impacts and disclosing the results in line with IFRS S2.' },
  { track: 'esg', level: 'Specialist', t: 'Decarbonisation targets and transition plans', d: 'Setting science-based targets, reduction pathways and a transition plan the board can track.' },
  { track: 'esg', level: 'Specialist', t: 'Scope 3 and supply chains', d: 'Supplier data, spend-based and activity-based methods, and engaging suppliers on emissions.' },
  { track: 'esg', level: 'Specialist', t: 'Green and sustainability-linked finance', d: 'Green loans and bonds, use of proceeds, KPIs and impact reporting for lenders.' },
  { track: 'esg', level: 'Specialist', t: 'Financed emissions for banks (PCAF)', d: 'Measuring and disclosing the emissions linked to loan and investment portfolios.' },
  // Accounting & Finance
  { track: 'acc', level: 'Executive', t: 'Finance for non-finance managers', d: 'Reading financial statements, budgets and cash flow so managers can make better decisions.' },
  { track: 'acc', level: 'Practitioner', t: 'IFRS update for preparers', d: 'Recent and upcoming IFRS changes and what they mean for this year’s financial statements.' },
  { track: 'acc', level: 'Practitioner', t: 'IFRS for SMEs: preparing the financial statements', d: 'A full set of financial statements for a small or medium company, with common pitfalls.' },
  { track: 'acc', level: 'Practitioner', t: 'Month-end close and reconciliations', d: 'A faster, controlled close: checklists, accruals, reconciliations and review.' },
  { track: 'acc', level: 'Practitioner', t: 'Pakistan income tax and sales tax essentials', d: 'Returns, withholding, sales tax and the deadlines businesses most often miss.' },
  { track: 'acc', level: 'Practitioner', t: 'Qatar corporate tax and compliance', d: 'Corporate income tax, withholding tax, the Dhareeba portal, payroll and WPS for Qatar entities.' },
  { track: 'acc', level: 'Specialist', t: 'Internal audit and internal controls', d: 'Risk-based internal audit plans, control testing and reporting to the audit committee.' },
  { track: 'acc', level: 'Specialist', t: 'US tax preparation: 1040, 1120-S and 1065', d: 'Preparing US individual and pass-through returns to reviewer-ready standard for CPA firms.' },
  // Finance Systems & ERP
  { track: 'sys', level: 'Executive', t: 'ERP selection and implementation for finance leaders', d: 'Choosing a system, planning the rollout and avoiding the mistakes that delay go-live.' },
  { track: 'sys', level: 'Practitioner', t: 'Odoo accounting for finance teams', d: 'Chart of accounts, journals, bank reconciliation, taxes and reporting in Odoo.' },
  { track: 'sys', level: 'Practitioner', t: 'QuickBooks Online for practitioners', d: 'Client setup, bank feeds, cleanup and month-end reporting in QuickBooks Online.' },
  { track: 'sys', level: 'Practitioner', t: 'Excel and Power BI for finance', d: 'Models, dashboards and management reports that update themselves.' },
  { track: 'sys', level: 'Specialist', t: 'Data analytics for auditors', d: 'Using full-population testing and analytics to plan and perform audits.' },
  { track: 'sys', level: 'Specialist', t: 'E-invoicing readiness for the GCC', d: 'What e-invoicing rules require of your ERP, data and processes, and how to prepare.' }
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
