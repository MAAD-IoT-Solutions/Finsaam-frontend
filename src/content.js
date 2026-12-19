// All wording and services for the FINSAAM site. Contact details are in .env.
// Edit this file; the dev server updates the page as you save.

export const brand = { name: 'FINSAAM' };

// CONTACT DETAILS come from the .env file (see .env.example). Set them before going live.
// While a value is empty the site shows a placeholder and the enquiry form tells
// the visitor that nothing was sent, so no enquiry is ever silently lost.
const env = import.meta.env;
export const contact = {
  phone: env.VITE_PHONE || '',
  whatsapp: env.VITE_WHATSAPP || '',
  email: env.VITE_EMAIL || '',
  address: env.VITE_ADDRESS || '',
  hours: env.VITE_HOURS || '',
};

// Social pages shown in the footer, also set in .env. An icon is clickable once its address is set.
export const social = [
  { name: 'Facebook', icon: 'facebook', url: env.VITE_FACEBOOK_URL || '' },
  { name: 'Twitter', icon: 'twitter', url: env.VITE_TWITTER_URL || '' },
  { name: 'YouTube', icon: 'youtube', url: env.VITE_YOUTUBE_URL || '' },
];

export const tagline = ['Finance', 'Tax', 'Loans'];

// The six buttons around the Hyderabad tile on the homepage. The first three sit on the left.
export const deskLinks = [
  { name: 'Company registration', icon: 'building', tone: 'green', to: '/company-registration' },
  { name: 'GST returns', icon: 'doc', tone: 'blue', to: '/gst' },
  { name: 'MCA filings', icon: 'landmark', tone: 'purple', to: '/company-registration#roc' },
  { name: 'Income tax filing', icon: 'banknote', tone: 'orange', to: '/income-tax' },
  { name: 'Professional tax', icon: 'id', tone: 'teal', to: '/professional-tax' },
  { name: 'Business loans', icon: 'loan', tone: 'red', to: '/loans' },
];

// The row of service links under the homepage headline. `to` is the page each one opens.
export const quickLinks = [
  { name: 'Startup', desc: 'Company, LLP & OPC registration', icon: 'building', tone: 'green', to: '/company-registration' },
  { name: 'GST', desc: 'Registration, returns & reconciliation', icon: 'doc', tone: 'blue', to: '/gst' },
  { name: 'MCA', desc: 'ROC filings & director compliance', icon: 'landmark', tone: 'purple', to: '/company-registration#roc' },
  { name: 'Income Tax Filing', desc: 'ITR filing, TDS returns & tax planning', icon: 'banknote', tone: 'orange', to: '/income-tax' },
  { name: 'Loans', desc: 'Business, MSME & personal loans', icon: 'loan', tone: 'red', to: '/loans' },
];

// Each entry becomes a page, a menu item and a set of searchable services.
export const hubs = [
  {
    slug: 'income-tax', icon: 'doc', name: 'Income tax', nav: 'Income tax',
    short: 'Returns for individuals, firms and companies, plus TDS and notices',
    h1: 'Income tax returns and TDS, handled properly',
    lead: 'From a single salary return to a private limited company with staff and vendors. We pick the right form, check your tax credits and file after you approve the numbers.',
    services: [
      { id: 'itr-individual', name: 'ITR for salaried individuals', desc: 'Salary, house property, interest and capital gains in one return, with both tax regimes compared.', inc: ['Salary certificate and tax credit check', 'Old and new regime comparison', 'Filing and acknowledgement'] },
      { id: 'itr-business', name: 'ITR for business and professionals', desc: 'For proprietors, freelancers, doctors, consultants and shop owners, including presumptive income.', inc: ['Income and expense summary', 'Presumptive or regular scheme advice', 'Filing and acknowledgement'] },
      { id: 'itr-company', name: 'ITR for private limited companies and LLPs', desc: 'The yearly return for your company, firm or LLP, prepared from your finalised accounts.', inc: ['Tax computation for the year', 'Tax credit matching', 'Filing with digital signature'] },
      { id: 'tds', name: 'TDS returns', desc: 'Quarterly statements for salary, rent, contractor and professional payments.', inc: ['TAN application', 'Quarterly statements', 'Certificates for staff and vendors'] },
      { id: 'advance-tax', name: 'Advance tax planning', desc: 'An estimate of your tax through the year, so the instalments hold no surprises.', inc: ['Income estimate', 'Instalment amounts', 'Payment challan help'] },
      { id: 'it-notice', name: 'Income tax notice help', desc: 'We read the notice, explain it in plain language and draft the reply with you.', inc: ['Notice review', 'Reply drafting', 'Online submission'] },
    ],
    docs: ['PAN and Aadhaar', 'Salary certificate (Form 16, or Form 130 from tax year 2026-27)', 'Bank statements for the year', 'Investment, insurance and home loan proofs', 'Sale details for shares, funds or property', 'For business: sales, purchases and expenses'],
    feature: 'itr',
    faqs: [
      ['Which ITR form do I need?', 'It depends on who you are and what you earned. The table on this page gives the usual match. Share your income sources with us and we will confirm the form before preparing anything.'],
      ['Did the form names change in 2026?', 'Yes. The Income-tax Act, 2025 applies from 1 April 2026 and several forms were renumbered. Form 16 becomes Form 130 and Form 26AS becomes Form 168 for tax year 2026-27 onwards. Earlier years keep the old names.'],
      ['Can I still file if I missed the due date?', 'Usually yes, as a belated return within the permitted window, with a late fee and interest where they apply. The sooner you file, the lower the interest.'],
    ],
  },
  {
    slug: 'gst', who: 'A business owner', icon: 'percent', name: 'GST', nav: 'GST',
    short: 'Registration, monthly and quarterly returns, credit matching',
    h1: 'GST registration and returns without the month-end rush',
    lead: 'Get your GSTIN, file GSTR-1 and GSTR-3B on schedule, and claim the input tax credit your suppliers have actually reported.',
    services: [
      { id: 'gst-registration', name: 'GST registration', desc: 'Your application prepared, submitted and followed up until the GSTIN is issued.', inc: ['Document check', 'Application and Aadhaar authentication', 'Replies to officer queries'] },
      { id: 'gst-returns', name: 'GST return filing', desc: 'GSTR-1 and GSTR-3B, monthly or under the quarterly scheme.', inc: ['Sales and purchase summary', 'GSTR-1 and GSTR-3B', 'Payment challan'] },
      { id: 'gst-itc', name: 'Input tax credit matching', desc: 'Purchase bills compared with GSTR-2B, so you know which suppliers have not reported.', inc: ['GSTR-2B comparison', 'Missing bill list', 'Supplier follow-up list'] },
      { id: 'gst-annual', name: 'GST annual return', desc: 'The year pulled together and checked against your books before filing GSTR-9.', inc: ['Yearly reconciliation', 'GSTR-9 preparation', 'Filing'] },
      { id: 'gst-einvoice', name: 'E-invoice and e-way bill setup', desc: 'Portal setup and a short walkthrough for your billing staff.', inc: ['Portal registration', 'Sample bills', 'Staff walkthrough'] },
      { id: 'gst-notice', name: 'GST notice, change or cancellation', desc: 'Replies to notices, changes to registration details, or closing a GSTIN you no longer need.', inc: ['Notice reply', 'Amendment filing', 'Cancellation and final return'] },
    ],
    docs: ['PAN of the business and its owners', 'Aadhaar of the authorised person', 'Address proof: electricity bill, rent agreement or consent letter', 'Bank account proof', 'Photograph of owners or directors', 'For a company: incorporation certificate and board resolution'],
    feature: 'gst',
    faqs: [
      ['When does my business need GST registration?', 'In most states, when yearly turnover crosses ₹40 lakh for goods or ₹20 lakh for services. Limits are lower in special category states, and some sellers, such as most of those supplying goods to other states, need it from the first sale.'],
      ['When are the returns due?', 'For monthly filers, GSTR-1 is due on the 11th and GSTR-3B on the 20th of the next month. Quarterly filers have separate dates. The government sometimes extends these, so check the portal or ask us.'],
      ['Do I file if I had no sales this month?', 'Yes. A registered business files a nil return even when there are no sales. It is quick, and skipping it leads to late fees.'],
    ],
  },
  {
    slug: 'professional-tax', who: 'A business owner', icon: 'id', name: 'Professional tax', nav: 'Professional tax',
    short: 'State registration, salary deduction and returns',
    h1: 'Professional tax for employers and professionals',
    lead: 'A small state tax that is easy to forget. We register you in the right state, work out the salary deductions and file on that state’s schedule.',
    services: [
      { id: 'pt-employer', name: 'Employer registration', desc: 'For companies and firms that must deduct professional tax from staff salaries.', inc: ['State rule check', 'Registration application', 'Certificate'] },
      { id: 'pt-self', name: 'Registration for professionals and directors', desc: 'For self-employed people and, in some states, the business itself.', inc: ['Enrolment application', 'Yearly amount', 'Payment help'] },
      { id: 'pt-returns', name: 'Payment and returns', desc: 'Monthly, half-yearly or yearly filing, depending on your state and staff count.', inc: ['Deduction working', 'Challan', 'Return filing'] },
      { id: 'pt-multistate', name: 'Multi-state staff', desc: 'One list of who pays where, when your team works from more than one state.', inc: ['State-wise staff list', 'Slab mapping', 'Due date calendar'] },
    ],
    docs: ['PAN of the business', 'Incorporation or registration certificate', 'Address proof of the office', 'List of employees with monthly salary', 'PAN and Aadhaar of owners or directors', 'Bank account proof'],
    feature: 'pt',
    faqs: [
      ['Does every state charge professional tax?', 'No. Maharashtra, Karnataka, Tamil Nadu, Telangana, West Bengal, Gujarat and Kerala are among those that do. Delhi, Haryana and Uttar Pradesh are among those that do not.'],
      ['How much is it?', 'The Constitution caps it at ₹2,500 per person per year. Each state sets its own salary slabs within that limit.'],
      ['Can I claim it in my income tax return?', 'Salaried people can deduct the professional tax they paid if they choose the old tax regime. It is not available under the new regime.'],
    ],
  },
  {
    slug: 'state-central-tax', who: 'A private limited company', icon: 'split', name: 'State and central tax', nav: 'State & central',
    short: 'What each government collects, and what your business owes',
    h1: 'State tax and central tax, sorted into one list',
    lead: 'A private limited company answers to two governments at once. We map which taxes apply to you, who collects them and when each one falls due.',
    services: [
      { id: 'tax-map', name: 'Tax map for your business', desc: 'One list of every state and central tax that applies to you, with the filing cycle for each.', inc: ['Review of your activity', 'State and central list', 'Due date calendar'] },
      { id: 'pvt-tax-pack', name: 'Private limited company tax pack', desc: 'Income tax, GST, TDS and professional tax for one company, handled together.', inc: ['Company income tax return', 'GST and TDS returns', 'Professional tax'] },
      { id: 'new-state', name: 'Moving into a new state', desc: 'What changes when you open a branch, hire or store stock in another state.', inc: ['State GST registration', 'Professional tax check', 'Shops and establishment guidance'] },
      { id: 'pending', name: 'Pending returns clean-up', desc: 'Missed filings listed in order, with late fees worked out before you decide.', inc: ['Portal review', 'Late fee working', 'Filing plan'] },
    ],
    docs: ['PAN and incorporation certificate', 'GST certificates for every state', 'TAN, if you have one', 'List of offices, shops and warehouses', 'Number of employees in each state', 'Copies of any notices'],
    feature: 'split',
    faqs: [
      ['Why do I see both CGST and SGST on one bill?', 'When you sell within your own state, the GST is shared equally between the centre and the state. When you sell to another state, a single IGST is charged instead. The total rate stays the same.'],
      ['Is income tax a state tax?', 'No. Income tax is collected by the central government everywhere in India.'],
      ['I have one company and two branches. Do I need two GST numbers?', 'If the branches are in different states, yes, one GSTIN for each state. Two branches in the same state can usually share one.'],
    ],
  },
  {
    slug: 'company-registration', icon: 'building', name: 'Company registration', nav: 'Registration',
    short: 'Private limited, LLP, one person company and partnership',
    h1: 'Register a private limited company, LLP or firm',
    lead: 'Choose the structure that fits how many owners you have and how you plan to raise money. Then we handle the name, the papers and the first registrations.',
    services: [
      { id: 'pvt-ltd', name: 'Private limited company', desc: 'For founders who want limited liability and may bring in investors later.', inc: ['Name approval', 'Digital signatures and director IDs', 'Incorporation, PAN and TAN'] },
      { id: 'llp', name: 'Limited liability partnership', desc: 'For two or more partners who want limited liability with lighter yearly filing.', inc: ['Name approval', 'LLP agreement', 'Incorporation, PAN and TAN'] },
      { id: 'opc', name: 'One person company', desc: 'A company with a single owner and a nominee.', inc: ['Name approval', 'Nominee consent', 'Incorporation, PAN and TAN'] },
      { id: 'partnership', name: 'Partnership firm', desc: 'A partnership deed drafted around how you share profit and work.', inc: ['Deed drafting', 'Stamp duty guidance', 'PAN and firm registration'] },
      { id: 'msme', name: 'Udyam (MSME) registration', desc: 'Recognition as a micro, small or medium enterprise, which many loan schemes ask for.', inc: ['Category check', 'Application', 'Certificate'] },
      { id: 'roc', name: 'Yearly company filings', desc: 'The annual forms every company and LLP files with the Ministry of Corporate Affairs.', inc: ['Annual return', 'Financial statement filing', 'Director KYC'] },
    ],
    docs: ['PAN and Aadhaar of every owner', 'Passport-size photographs', 'Latest bank statement or utility bill of each owner', 'Office address proof and owner’s consent', 'Two or three name choices', 'A line or two about what the business does'],
    feature: 'entity',
    faqs: [
      ['How many people do I need for a private limited company?', 'At least two shareholders and two directors, and the same two people can be both. One director must have lived in India for at least 182 days in the financial year. The shareholder limit is 200.'],
      ['Can I register the company at my home address?', 'Yes. You need a recent utility bill for the address and a consent letter from the owner.'],
      ['Is there a minimum capital?', 'No. There is no minimum paid-up capital for a private limited company. You can start small and increase it later.'],
    ],
  },
  {
    slug: 'loans', who: 'A business owner', icon: 'loan', name: 'Loans', nav: 'Loans',
    short: 'Business, personal and property loans, by type of borrower',
    h1: 'Loans matched to the kind of borrower you are',
    lead: 'A lender reads a salaried person, a shop owner and a private limited company in three different ways. We start from your segment, then prepare the file that lender expects.',
    services: [
      { id: 'business-loan', name: 'Business and working capital loans', desc: 'Term loans, overdrafts and cash credit for day-to-day needs or growth.', inc: ['Eligibility check', 'Loan file preparation', 'Lender follow-up'] },
      { id: 'pvt-loan', name: 'Loans for private limited companies', desc: 'Funding in the company’s name, supported by its returns and accounts.', inc: ['Company financials review', 'Projections', 'Board resolution draft'] },
      { id: 'msme-loan', name: 'MSME and Mudra loans', desc: 'Government-backed options for small and new businesses.', inc: ['Scheme match', 'Project report', 'Application help'] },
      { id: 'personal-loan', name: 'Personal loans', desc: 'For salaried and self-employed borrowers, with the full cost laid out first.', inc: ['Eligibility check', 'Cost comparison', 'Application help'] },
      { id: 'home-loan', name: 'Home loan and loan against property', desc: 'To buy, build, or borrow against a property you own.', inc: ['Paper checklist', 'Eligibility working', 'Application help'] },
    ],
    docs: ['PAN and Aadhaar', 'Bank statements, usually 6 to 12 months', 'Income tax returns, usually 2 to 3 years', 'GST returns, for a registered business', 'Salary slips, if employed', 'Property papers, for secured loans'],
    feature: 'loans',
    faqs: [
      ['Does FINSAAM lend the money?', 'No. We prepare and support your application. The bank or finance company decides on approval, amount and interest rate.'],
      ['Will my tax returns affect the loan?', 'Yes. For business owners, filed income tax and GST returns are often the main proof of income. Clean, regular filing makes the loan file much stronger.'],
      ['How large can a Mudra loan be?', 'Up to ₹10 lakh in the regular categories. Up to ₹20 lakh is open to borrowers who have already repaid an earlier loan in the Tarun category.'],
    ],
  },
];

export const segments = [
  { id: 'salaried', name: 'Salaried', title: 'You earn a monthly salary', fits: 'Personal loan, home loan, vehicle loan', look: 'Take-home pay, employer, credit score and the EMIs you already pay', papers: ['Last 3 to 6 salary slips', 'Salary account statement', 'Form 16 and latest return'], svc: 'personal-loan' },
  { id: 'self', name: 'Self-employed', title: 'You run a shop, practice or freelance work', fits: 'Business loan, overdraft, loan against property', look: 'Income shown in your returns, bank balance pattern and years in business', papers: ['2 to 3 years of returns', '12 months of bank statements', 'GST returns or business proof'], svc: 'business-loan' },
  { id: 'pvt', name: 'Private limited', title: 'The borrower is your company', fits: 'Term loan, working capital, equipment finance', look: 'Company turnover and profit, GST sales, existing loans and the directors’ credit history', papers: ['Company returns and accounts', 'GST returns', 'Incorporation papers and board resolution'], svc: 'pvt-loan' },
  { id: 'msme', name: 'New or small business', title: 'You are starting out or staying small', fits: 'Mudra loan, MSME loan, guarantee-backed loan', look: 'Your plan, your own contribution, your experience and Udyam registration', papers: ['Udyam certificate', 'Project report', 'Quotations for what you will buy'], svc: 'msme-loan' },
  { id: 'property', name: 'Property owner', title: 'You are buying, building or pledging property', fits: 'Home loan, construction loan, loan against property', look: 'Property title and value, along with your income', papers: ['Sale deed or agreement', 'Approved plan and tax receipts', 'Income proof'], svc: 'home-loan' },
];

export const homeFaqs = [
  ['What does FINSAAM do?', 'Three things: tax, company registration and loans. Tax covers income tax, GST, professional tax and the mix of state and central taxes a business has to deal with.'],
  ['I only need one return filed. Is that fine?', 'Yes. You can come to us for a single return, one registration or a full year of filings.'],
  ['I am an auditor with a question on a client’s file. Can I contact you?', 'Yes. There is a separate page for auditors and accountants with direct contact options. You do not need to be a client.'],
  ['How do I send my documents?', 'Start with the enquiry form or a call. We will tell you which papers are needed and how to share them. Please do not send passwords or OTPs to anyone, including us.'],
];
