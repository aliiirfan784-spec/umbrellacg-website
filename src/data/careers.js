// Careers data. Edit here and the careers pages update.
// Training contracts are with Ali Irfan & Co. Chartered Accountants, an ICAP-authorised
// Training Organisation working under the brand Umbrella Consulting Group.
export const trainee = {
  title: 'CA Trainee Induction 2027',
  firm: 'Ali Irfan & Co. Chartered Accountants',
  deadline: '2027-01-15T23:59:00+05:00',
  deadlineLabel: '15 January 2027',
  cities: ['Islamabad', 'Faisalabad'],
  offices: 'Islamabad and Faisalabad',
  regions: 'Candidates from Central and South Punjab are especially welcome.',
  fts: 'FTS 44 and above. Earlier FTS can also apply.',
  departments: [
    {
      key: 'Audit', icon: 'FileSearch',
      blurb: 'Plan and run statutory and internal audits, test controls and help draft the audit report.',
      work: ['Statutory audit', 'Internal audit', 'Control testing', 'Stock counts', 'Audit reports']
    },
    {
      key: 'Taxation', icon: 'Calculator',
      blurb: 'Prepare returns and statements, plan for clients and help answer FBR notices.',
      work: ['Income tax', 'Sales tax', 'Withholding tax', 'Tax planning', 'FBR notices']
    },
    {
      key: 'Advisory', icon: 'TrendingUp',
      blurb: 'Support SECP work, CFO services, budgets, feasibility studies and IFRS reporting.',
      work: ['SECP matters', 'CFO services', 'Budgeting', 'Feasibility study', 'Due diligence', 'IFRS reporting']
    },
    {
      key: 'ERPs', icon: 'Monitor',
      blurb: 'Study client processes and help implement Odoo and SAP, from data migration to go-live.',
      work: ['Process study', 'Odoo and SAP', 'Data migration', 'System testing', 'User training', 'E-invoicing', 'ERP reports']
    }
  ],
  steps: [
    { t: 'Apply online', d: 'Complete the online application and upload your CV and CAF result. You get a reference number straight away.' },
    { t: 'Shortlisting', d: 'We review every application against the criteria and your department and city choices.' },
    { t: 'Test', d: 'Shortlisted candidates sit a short test of CAF-level accounting, audit and tax knowledge.' },
    { t: 'Interview', d: 'Meet the partner and the head of your chosen department at our office.' },
    { t: 'Offer and ICAP registration', d: 'Successful candidates receive an offer, and we register the training contract with ICAP.' }
  ],
  documents: [
    'An up-to-date CV (PDF or Word)',
    'Your CAF result or ICAP result card',
    'A recent passport-size photograph',
    'A copy of your CNIC (front and back)',
    'Matric, Intermediate and degree results, if you have them to hand'
  ],
  faqs: [
    { q: 'Who can apply?', a: 'Students who have cleared CAF. We are looking for FTS 44 and above, and candidates from earlier FTS are also welcome to apply.' },
    { q: 'Which firm will I train with?', a: 'Your training contract will be with Ali Irfan & Co. Chartered Accountants, an ICAP-authorised Training Organisation working under the brand Umbrella Consulting Group.' },
    { q: 'What about stipend and exam leave?', a: 'Stipend and exam leave are as per ICAP rules.' },
    { q: 'Where will I be based?', a: 'At our Islamabad office (Bahria Town, Rawalpindi / Islamabad) or our Faisalabad office. Tell us your preferred office in the application.' },
    { q: 'I live in South or Central Punjab. Can I apply?', a: 'Yes. We especially welcome candidates from Central and South Punjab, including Faisalabad, Multan, Bahawalpur, Sargodha, Jhang, Sahiwal, Dera Ghazi Khan and Rahim Yar Khan. Choose the office that suits you best.' },
    { q: 'Can I choose my department?', a: 'Yes. Pick a first and a second choice from Audit, Taxation, Advisory and ERPs. We try to place you in your first choice.' },
    { q: 'What file types can I upload?', a: 'PDF, Word (DOC, DOCX) or images (JPG, PNG). Keep all your files together under 8 MB.' },
    { q: 'What is the last date to apply?', a: 'Applications close on 15 January 2027.' },
    { q: 'I already emailed my CV. Do I need to apply again?', a: 'No, we have it. Applying online as well helps us process your details faster, and you get a reference number.' }
  ]
};
