export type ProductCategory =
  | 'All'
  | 'Clearing & Payments'
  | 'Compliance & Security'
  | 'Digital Channels'
  | 'Operations & Core';

export interface BankingProduct {
  id: string;
  title: string;
  subtitle: string;
  shortCode?: string;
  category: Exclude<ProductCategory, 'All'>;
  iconKey: string;
  summary: string;
  complianceStandard: string;
  keyCapabilities: string[];
  idealFor: string;
}

export interface StatePresence {
  name: string;
  region: 'West & Central' | 'North' | 'South' | 'East & North-East';
}

export interface ClientBank {
  id: string;
  name: string;
  shortCode: string;
  category: string;
  location: string;
  featured: boolean;
  logoUrl?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  avatarUrl?: string;
}

export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  openings: number;
  experience: string;
  location: string;
  type: string;
  summary: string;
  skills: string[];
}

export const BANK_SECTORS = [
  {
    id: 'gov-banks',
    title: 'Government Banks',
    detail: 'Public sector & regional rural banking integrations aligned with RBI mandates',
  },
  {
    id: 'private-banks',
    title: 'Private Banks',
    detail: 'High-throughput transaction reconciliation, digital channels, and API workflows',
  },
  {
    id: 'dccb',
    title: 'District Central Co-Op Banks',
    detail: 'Multi-branch clearing, NACH mandate automation, and centralized MIS reporting',
  },
  {
    id: 'uccb',
    title: 'Urban Central Co-Op Banks',
    detail: 'Community banking software suite with maximum-level security and auditability',
  },
  {
    id: 'fin-inst',
    title: 'Financial Institutions',
    detail: 'KYC/AML compliance, digital signing, document archival, and mandate tools',
  },
  {
    id: 'apex-banks',
    title: 'Apex Banks (State Cooperative Bank)',
    detail: 'State-level nodal clearing, cyber security frameworks, and supervisory dashboards',
  },
];

export const INDIA_STATES: StatePresence[] = [
  { name: 'Andhra Pradesh', region: 'South' },
  { name: 'Assam', region: 'East & North-East' },
  { name: 'Bihar', region: 'East & North-East' },
  { name: 'Chhattisgarh', region: 'West & Central' },
  { name: 'Delhi', region: 'North' },
  { name: 'Noida', region: 'North' },
  { name: 'Gujarat', region: 'West & Central' },
  { name: 'Haryana', region: 'North' },
  { name: 'Himachal Pradesh', region: 'North' },
  { name: 'Jammu & Kashmir', region: 'North' },
  { name: 'Jharkhand', region: 'East & North-East' },
  { name: 'Karnataka', region: 'South' },
  { name: 'Kerala', region: 'South' },
  { name: 'Madhya Pradesh', region: 'West & Central' },
  { name: 'Maharashtra', region: 'West & Central' },
  { name: 'Meghalaya', region: 'East & North-East' },
  { name: 'Mizoram', region: 'East & North-East' },
  { name: 'Rajasthan', region: 'North' },
  { name: 'Tamil Nadu', region: 'South' },
  { name: 'Telangana', region: 'South' },
  { name: 'Uttar Pradesh', region: 'North' },
  { name: 'Uttarakhand', region: 'North' },
  { name: 'West Bengal', region: 'East & North-East' },
];

export const BANKING_PRODUCTS: BankingProduct[] = [
  {
    id: 'ocms',
    title: 'Online Complaint Management System',
    subtitle: 'Complaint Logging, Ticketing and Tracking, Workflow Management',
    shortCode: 'OCMS',
    category: 'Operations & Core',
    iconKey: 'complaint',
    summary:
      'Centralized omni-channel grievance redressal and turnaround-time tracking built for RBI Banking Ombudsman compliance and multi-branch escalation.',
    complianceStandard: 'RBI Internal Ombudsman & Customer Redressal Norms',
    keyCapabilities: [
      'Multi-channel complaint intake across branch, web, ATM, and UPI channels',
      'Automated SLA escalation matrices and branch-level ticketing queues',
      'Root-cause categorization and statutory RBI grievance reporting',
      'Real-time SMS and email status notifications for account holders',
    ],
    idealFor: 'Co-operative, Regional Rural, and Commercial Banks',
  },
  {
    id: 'cyber-security',
    title: 'Comprehensive Cyber Security Framework',
    subtitle: 'As per RBI Guideline',
    shortCode: 'CCSF',
    category: 'Compliance & Security',
    iconKey: 'cyber',
    summary:
      'End-to-end baseline and advanced cyber resilience controls engineered around Reserve Bank of India Urban & Rural Co-operative Bank Cyber Security circulars.',
    complianceStandard: 'RBI Comprehensive Cyber Security Framework (UCBs / DCCBs)',
    keyCapabilities: [
      'Asset inventory, vulnerability tracking, and patch compliance auditing',
      'Incident response playbooks and CERT-In / RBI CSITE reporting readiness',
      'Role-based access review logs and privileged session governance',
      'Board-level cyber posture dashboards and audit readiness checklists',
    ],
    idealFor: 'Urban Co-op Banks, DCCBs, and State Apex Banks',
  },
  {
    id: 'atm-recon',
    title: 'ATM Reconciliation',
    subtitle: 'IMPS · POS · ATM · UPI · NEFT · RTGS',
    shortCode: 'RECON',
    category: 'Clearing & Payments',
    iconKey: 'recon',
    summary:
      'Automated multi-way transaction matching engine reconciling CBS, Switch, NPCI/NFS raw files, and EJ logs with automated chargeback and credit adjustment workflows.',
    complianceStandard: 'NPCI Dispute Management System (DMS) & RBI TAT Guidelines',
    keyCapabilities: [
      'Automated 3-way and 4-way matching across CBS, Switch, and NPCI files',
      'Auto-reversal & T+1/T+5 RBI turnaround time penalty prevention',
      'Unified coverage for IMPS, POS, ATM, UPI, NEFT, and RTGS rails',
      'Exception aging reports and automated dispute claim file generation',
    ],
    idealFor: 'High-volume Retail, Co-operative, and Scheduled Banks',
  },
  {
    id: 'whatsapp-banking',
    title: 'WhatsApp Chatbot for Bank',
    subtitle: 'Verified Messaging Channel for Banks',
    shortCode: 'WA-BANK',
    category: 'Digital Channels',
    iconKey: 'whatsapp',
    summary:
      'Secure, OTP-authenticated conversational banking on WhatsApp Business API enabling instant balance inquiries, mini-statements, cheque status, and branch locators.',
    complianceStandard: 'End-to-End Encrypted WhatsApp Business Platform + 2FA OTP',
    keyCapabilities: [
      'Instant account balance, last 5 transactions, and FD summary requests',
      'Cheque book request, stop-payment initiation, and card hotlisting',
      'IFSC/branch locator and loan product inquiry capture',
      'Zero sensitive data retention with CBS read-only API gateway',
    ],
    idealFor: 'Customer-centric Urban & District Co-operative Banks',
  },
  {
    id: 'ims',
    title: 'Insurance Management System',
    subtitle: 'IMS · Bancassurance & Asset Cover Tracking',
    shortCode: 'IMS',
    category: 'Operations & Core',
    iconKey: 'insurance',
    summary:
      'Complete bancassurance and hypothecated asset insurance register tracking policy renewals, premium reminders, commission reconciliation, and claim statuses.',
    complianceStandard: 'IRDAI Corporate Agency & Bank Collateral Audit Standards',
    keyCapabilities: [
      'Automated expiry alerts for borrower collateral & vehicle/property policies',
      'Life, general, and PMJJBY/PMSBY social security scheme tracking',
      'Insurer-wise premium register and commission reconciliation',
      'Branch-wise renewal compliance reports for credit audit teams',
    ],
    idealFor: 'Credit & Bancassurance Departments across Banks',
  },
  {
    id: 'mis',
    title: 'Management Information System in Banking Sector',
    subtitle: 'MIS · Executive & Statutory Analytics',
    shortCode: 'MIS',
    category: 'Operations & Core',
    iconKey: 'mis',
    summary:
      'Consolidated executive decision-support and regulatory reporting suite transforming raw daily CBS dumps into CASA, NPA, CD-ratio, and branch profitability views.',
    complianceStandard: 'RBI OSS / XBRL Supervisory Reporting Alignment',
    keyCapabilities: [
      'Daily CASA movement, deposit maturity buckets, and ALM liquidity snapshots',
      'NPA slippage monitoring, recovery tracking, and sector-wise credit exposure',
      'Branch and officer performance scorecards with drill-down ledgers',
      'One-click export to statutory audit formats and board presentation packs',
    ],
    idealFor: 'MD/CEO Offices, Treasury, and Inspection Teams',
  },
  {
    id: 'cts-2010',
    title: 'Cheque Truncation System (CTS) - 2010',
    subtitle: 'Virtual Clearing System',
    shortCode: 'CTS-2010',
    category: 'Clearing & Payments',
    iconKey: 'cts',
    summary:
      'NPCI CTS-2010 compliant inward and outward image-based cheque clearing solution supporting scanner integration, UV/IQA validation, and grid-based virtual clearing.',
    complianceStandard: 'NPCI Cheque Truncation System (CTS-2010) & Positive Pay',
    keyCapabilities: [
      'Direct integration with Canon, Panini, and Burroughs UV/MICR scanners',
      'Automated Image Quality Assurance (IQA) and signature verification popup',
      'Positive Pay high-value cheque cross-verification workflow',
      'Seamless CHI/RRF file processing for sub-member and direct member banks',
    ],
    idealFor: 'Direct Clearing & Sub-Member Co-operative Banks',
  },
  {
    id: 'aml-kyc',
    title: 'Anti Money Laundering and KYC',
    subtitle: 'AML and KYC · Risk Categorization & STR/CTR',
    shortCode: 'AML-KYC',
    category: 'Compliance & Security',
    iconKey: 'aml',
    summary:
      'Rule-driven transaction monitoring, sanction list screening, customer risk profiling, and automated FIU-IND regulatory XML batch generation.',
    complianceStandard: 'PMLA Guidelines, RBI KYC Master Direction & FIU-IND FINnet 2.0',
    keyCapabilities: [
      'Automated CTR, STR, NTR, and CCR report generation in FIU-IND schema',
      'UNSC, OFAC, and MHA sanction watchlist screening at onboarding & daily batch',
      'Dynamic Low / Medium / High customer risk categorization engine',
      'Alert investigation workbench with full audit trail for Principal Officers',
    ],
    idealFor: 'Compliance & Principal Officer Cells in All Banks',
  },
  {
    id: 'easy-print',
    title: 'Personalized Cheque Books Printing',
    subtitle: 'Easy Print · On-Demand & Centralized MICR',
    shortCode: 'EASY-PRINT',
    category: 'Operations & Core',
    iconKey: 'chequePrint',
    summary:
      'Precision CTS-2010 personalized cheque book printing software for branch-level instant issuance or centralized bulk MICR bureau operations.',
    complianceStandard: 'CTS-2010 MICR Band & Security Specification Compliant',
    keyCapabilities: [
      'Prints account holder name, IFSC, MICR code, SAN, and transaction codes',
      'Supports Savings, Current, Cash Credit, Pay Order, and Dividend warrants',
      'Inventory control of blank security leaves with dual-custody audit logs',
      'Auto-generates requisition acknowledgement slips and CBS upload files',
    ],
    idealFor: 'Centralized Stationary Cells & Instant-Issue Branches',
  },
  {
    id: 'ekyc-ckyc',
    title: 'E-KYC and C-KYC',
    subtitle: 'Digital Onboarding & CERSAI Registry System',
    shortCode: 'E/C-KYC',
    category: 'Compliance & Security',
    iconKey: 'kyc',
    summary:
      'Unified Aadhaar e-KYC onboarding and Central KYC Records Registry (CKYCR) bulk upload, search, download, and periodic update management platform.',
    complianceStandard: 'CERSAI CKYCR v1.3 Specifications & UIDAI KUA/Sub-KUA Norms',
    keyCapabilities: [
      'Automated validation, image cropping, and CERSAI bulk zip encryption',
      '14-digit KIN search, download, and deduplication before new onboarding',
      'Biometric & OTP-based Aadhaar paperless customer verification',
      'Rejection queue remediation console with field-level validation checks',
    ],
    idealFor: 'All Regulated Financial Institutions & Co-operative Banks',
  },
  {
    id: 'delivery-tracking',
    title: 'Cheque Book Delivery Tracking / ATM Pin / ATM Card',
    subtitle: 'Deliverable Dispatch & Custody System',
    shortCode: 'DELIVER-TRK',
    category: 'Operations & Core',
    iconKey: 'delivery',
    summary:
      'End-to-end physical deliverable lifecycle tracking for personalized cheque books, EMV debit cards, and green/printed PIN mailers across courier and branch counters.',
    complianceStandard: 'RBI Card Issuance & Deliverable Dual-Custody Audit Controls',
    keyCapabilities: [
      'Barcode-enabled courier dispatch, Speed Post AWB tracking, and SMS alerts',
      'Branch inward acknowledgement and dual-custodian vault inventory logs',
      'Undelivered/RTO deliverable aging alerts and destruction register',
      'Customer counter handover verification with OTP or signature capture',
    ],
    idealFor: 'Centralized Card & Stationary Operations Teams',
  },
  {
    id: 'nach-mms',
    title: 'NACH - Mandate Management System',
    subtitle: 'NACH - MMS · Electronic & Physical Mandates',
    shortCode: 'NACH-MMS',
    category: 'Clearing & Payments',
    iconKey: 'nachMms',
    summary:
      'Comprehensive NPCI National Automated Clearing House solution handling inward/outward mandate registration, e-Mandates, and bulk ACH debit/credit files.',
    complianceStandard: 'NPCI NACH MMS & Aadhaar Payment Bridge (APB) Standards',
    keyCapabilities: [
      'Outward mandate image cropping, XML creation, and UMRN lifecycle tracking',
      'Inward destination bank mandate verification against CBS signatures',
      'Bulk ECS/ACH loan EMI debit presentation and DBT subsidy credit posting',
      'Automated return reason code mapping and sponsor bank file exchange',
    ],
    idealFor: 'Sponsor Banks, Destination Sub-Members & Lending Institutions',
  },
  {
    id: 'pdf-signer',
    title: 'PDF Signer Tools',
    subtitle: 'Automated Bulk PKI Digital Signature System',
    shortCode: 'PDF-SIGN',
    category: 'Compliance & Security',
    iconKey: 'pdfSigner',
    summary:
      'High-speed DSC USB token and HSM-compatible utility for digitally signing thousands of account statements, TDS certificates (Form 16A), and regulatory PDFs.',
    complianceStandard: 'IT Act 2000 CCA Class-3 DSC & HSM PKI Standards',
    keyCapabilities: [
      'Hot-folder batch signing of thousands of PDF statements per minute',
      'Supports USB cryptographic tokens, network HSMs, and custom signature stamps',
      'Optional password protection (PAN/DOB format) and automated email dispatch',
      'Tamper-evident signature verification logs for statutory compliance',
    ],
    idealFor: 'IT Operations, Tax Cells, and Centralized Back-Offices',
  },
  {
    id: 'nach-edt',
    title: 'NACH Encryption Decryption Tools',
    subtitle: 'NACH - EDT · PKI File Security Utility',
    shortCode: 'NACH-EDT',
    category: 'Compliance & Security',
    iconKey: 'encryption',
    summary:
      'Dedicated cryptographic file utility engineered for NPCI NACH H2H and web-portal file encryption, signing, verification, and decryption workflows.',
    complianceStandard: 'NPCI NACH SHA-256 / RSA-2048 Public Key Infrastructure',
    keyCapabilities: [
      'One-click XML/CSV signing and encryption using bank & NPCI certificates',
      'Automated inward batch decryption and checksum integrity verification',
      'Certificate expiry warning alerts to prevent clearing window downtime',
      'Directory watcher automation for unattended host-to-host pipelines',
    ],
    idealFor: 'Clearing House & NPCI Nodal Desk Teams',
  },
  {
    id: 'dms',
    title: 'Document Management Software',
    subtitle: 'DMS · Secure Banking Archive & Retrieval',
    shortCode: 'DMS',
    category: 'Operations & Core',
    iconKey: 'dms',
    summary:
      'Centralized digital repository for account opening forms, loan sanction dockets, board resolutions, and KYC vouchers with OCR indexing and role-based access.',
    complianceStandard: 'RBI Record Preservation & Information Security Audit Norms',
    keyCapabilities: [
      'High-compression batch scanning with account number & CIF indexing',
      'Granular branch/role watermarks, view-only controls, and audit logs',
      'Version history for credit renewal files and legal mortgage deeds',
      'Instant retrieval during statutory, concurrent, and RBI inspections',
    ],
    idealFor: 'Central Record Rooms, Credit Hubs & Branch Operations',
  },
  {
    id: 'sms-share',
    title: 'Share Management System',
    subtitle: 'SMS · Co-operative Member Equity & Dividends',
    shortCode: 'SMS',
    category: 'Operations & Core',
    iconKey: 'share',
    summary:
      'Purpose-built co-operative society and bank share accounting platform managing member allotment, share certificates, linkage norms, AGM voting lists, and dividend payouts.',
    complianceStandard: 'State Co-operative Societies Act & Multi-State Co-op Norms',
    keyCapabilities: [
      'Member admission, nominal-to-regular upgrades, and share transfer ledger',
      'Loan-to-share linkage calculation and share certificate printing',
      'Pro-rata annual dividend calculation with direct CBS account credit',
      'Eligible voter list preparation and AGM attendance register',
    ],
    idealFor: 'Urban Co-op Banks, DCCBs & Credit Co-operative Societies',
  },
  {
    id: 'mobile-banking',
    title: 'Mobile Banking (Mobiview)',
    subtitle: 'Mobiview · Android and iOS Application',
    shortCode: 'MOBIVIEW',
    category: 'Digital Channels',
    iconKey: 'mobileBanking',
    summary:
      'White-labeled, bank-branded native Android and iOS mobile banking application supporting IMPS/NEFT transfers, BBPS bill pay, card controls, and Positive Pay.',
    complianceStandard: 'RBI Digital Payment Security Controls (Master Direction)',
    keyCapabilities: [
      'SIM-binding device authentication, biometric login, and 2FA MPIN',
      '24x7 IMPS, NEFT, RTGS, within-bank transfers, and beneficiary cooling periods',
      'Debit card on/off, channel limit controls, and instant hotlisting',
      'Account statement PDF download, cheque stop-payment, and Positive Pay submission',
    ],
    idealFor: 'Retail & Co-operative Banks Launching Digital Channels',
  },
  {
    id: 'internet-banking',
    title: 'Internet Banking',
    subtitle: 'Retail & Corporate Web Banking System',
    shortCode: 'IBANK',
    category: 'Digital Channels',
    iconKey: 'internetBanking',
    summary:
      'Responsive view-only and transactional internet banking portal with corporate maker-checker workflows, bulk salary uploads, and tax/utility integrations.',
    complianceStandard: 'RBI Internet Banking Security & OWASP ASVS Hardened',
    keyCapabilities: [
      'Corporate multi-tier maker-checker approval matrices for SMEs & trusts',
      'Bulk salary/vendor NEFT upload and scheduled standing instructions',
      'Term deposit opening/closure, interest certificates, and loan schedules',
      'Hardware/SMS OTP authentication, virtual keyboard, and session shielding',
    ],
    idealFor: 'Commercial, Urban Co-operative, and District Banks',
  },
];

export const CLIENT_BANKS: ClientBank[] = [
  {
    id: 'hdfc',
    name: 'HDFC Bank',
    shortCode: 'HDFC',
    category: 'Private Sector Bank',
    location: 'Pan-India',
    featured: true,
    logoUrl: '/assets/aistudio/HDFC-Bank-emblem_7aacd816.png',
  },
  {
    id: 'idbi',
    name: 'IDBI Bank',
    shortCode: 'IDBI',
    category: 'Scheduled Commercial Bank',
    location: 'Pan-India',
    featured: true,
    logoUrl: '/assets/aistudio/IDBI-Bank-logo_11217a43.png',
  },
  {
    id: 'sgb',
    name: 'Saurashtra Gramin Bank',
    shortCode: 'SGB',
    category: 'Regional Rural Bank',
    location: 'Rajkot, Gujarat',
    featured: true,
    logoUrl: '/assets/aistudio/saurastra_gramin_bank_7804e383.png',
  },
  {
    id: 'valsad-dccb',
    name: 'The Valsad District Central Co-op. Bank',
    shortCode: 'VDCCB',
    category: 'District Central Co-Op Bank',
    location: 'Valsad, Gujarat',
    featured: true,
    logoUrl: '/assets/aistudio/ValsadDistrictBAnk_fce8942b.png',
  },
  {
    id: 'saraspur',
    name: 'The Saraspur Nagrik Co-op. Bank',
    shortCode: 'SNCB',
    category: 'Urban Co-Op Bank',
    location: 'Ahmedabad, Gujarat',
    featured: true,
    logoUrl: '/assets/aistudio/sarspurNagrik_6732f3b9.png',
  },
  {
    id: 'malkapur',
    name: 'Malkapur Urban Co-op. Bank',
    shortCode: 'MUCB',
    category: 'Urban Co-Op Bank',
    location: 'Maharashtra',
    featured: true,
    logoUrl: '/assets/aistudio/MalkapurUrban_4084e690.png',
  },
  {
    id: 'khamgaon',
    name: 'Khamgaon Urban Co-op. Bank',
    shortCode: 'KUCB',
    category: 'Urban Co-Op Bank',
    location: 'Buldhana, Maharashtra',
    featured: true,
    logoUrl: '/assets/aistudio/KhamgaoUrban_5b8db2a7.png',
  },
  {
    id: 'business-bank',
    name: 'The Business Co-op. Bank',
    shortCode: 'TBCB',
    category: 'Urban Co-Op Bank',
    location: 'Nashik, Maharashtra',
    featured: true,
    logoUrl: '/assets/aistudio/BussinessBank_d97b6cd4.png',
  },
  {
    id: 'gscb',
    name: 'The Gujarat State Co-op. Bank',
    shortCode: 'GSCB',
    category: 'Apex State Co-Op Bank',
    location: 'Ahmedabad, Gujarat',
    featured: true,
    logoUrl: '/assets/aistudio/TheGujaratStateCoopBank_be7a40ea.png',
  },
  {
    id: 'associate-bank',
    name: 'Associate Co-op. Bank',
    shortCode: 'ACB',
    category: 'Urban Co-Op Bank',
    location: 'Surat, Gujarat',
    featured: true,
    logoUrl: '/assets/aistudio/AssociateBank_a4ed5a35.png',
  },
  {
    id: 'abhinandan',
    name: 'Abhinandan Urban Co-op. Bank',
    shortCode: 'AUCB',
    category: 'Urban Co-Op Bank',
    location: 'Amravati, Maharashtra',
    featured: true,
    logoUrl: '/assets/aistudio/AbhinandanBank_da8c04dc.png',
  },
  {
    id: 'varachha',
    name: 'The Varachha Co-op. Bank',
    shortCode: 'VCB',
    category: 'Scheduled Urban Co-Op Bank',
    location: 'Surat, Gujarat',
    featured: true,
    logoUrl: '/assets/aistudio/TheVarchhaBank_ad0b5834.png',
  },
  {
    id: 'junagadh',
    name: 'The Junagadh Commercial Co-op. Bank',
    shortCode: 'JCCB',
    category: 'Urban Co-Op Bank',
    location: 'Junagadh, Gujarat',
    featured: true,
    logoUrl: '/assets/aistudio/TheJunagadh_3821268f.png',
  },
  {
    id: 'shivalik',
    name: 'Shivalik Mercantile Co-op. Bank',
    shortCode: 'SMCB',
    category: 'Multi-State Urban Co-Op Bank',
    location: 'Saharanpur, Uttar Pradesh',
    featured: true,
    logoUrl: '/assets/aistudio/ShivalikCoopBank_e9b131e1.png',
  },
  // Extended list revealed when clicking "View all Amazing Clients"
  {
    id: 'surat-dccb',
    name: 'The Surat District Co-op. Bank',
    shortCode: 'SDCB',
    category: 'District Central Co-Op Bank',
    location: 'Surat, Gujarat',
    featured: false,
    logoUrl: '/assets/aistudio/ThesuratPeople_0c7fef18.png',
  },
  {
    id: 'rajkot-nagrik',
    name: 'Rajkot Nagarik Sahakari Bank',
    shortCode: 'RNSB',
    category: 'Multi-State Scheduled Co-Op Bank',
    location: 'Rajkot, Gujarat',
    featured: false,
    logoUrl: '/assets/aistudio/images_6ee8a31e.png',
  },
  {
    id: 'kangra-ccb',
    name: 'The Kangra Central Co-op. Bank',
    shortCode: 'KCCB',
    category: 'District Central Co-Op Bank',
    location: 'Dharamshala, Himachal Pradesh',
    featured: false,
    logoUrl: '/assets/aistudio/images_25d475d3.jpg',
  },
  {
    id: 'ap-mahesh',
    name: 'AP Mahesh Co-op. Urban Bank',
    shortCode: 'APMCB',
    category: 'Multi-State Scheduled Co-Op Bank',
    location: 'Hyderabad, Telangana',
    featured: false,
    logoUrl: '/assets/aistudio/images_737645f5.jpg',
  },
  {
    id: 'meghalaya-coop',
    name: 'Meghalaya Co-operative Apex Bank',
    shortCode: 'MCAB',
    category: 'Apex State Co-Op Bank',
    location: 'Shillong, Meghalaya',
    featured: false,
    logoUrl: '/assets/aistudio/images_b9278cc6.jpg',
  },
  {
    id: 'rajasthan-state',
    name: 'The Rajasthan State Co-op. Bank',
    shortCode: 'RSCB',
    category: 'Apex State Co-Op Bank',
    location: 'Jaipur, Rajasthan',
    featured: false,
    logoUrl: '/assets/aistudio/images_c71b9dbe.jpg',
  },
  {
    id: 'surat-peoples',
    name: 'The Surat People’s Co-op. Bank',
    shortCode: 'SPCB',
    category: 'Scheduled Urban Co-Op Bank',
    location: 'Surat, Gujarat',
    featured: false,
    logoUrl: '/assets/aistudio/images_1554911b.jpg',
  },
  {
    id: 'kalupur-bank',
    name: 'The Kalupur Commercial Co-op. Bank',
    shortCode: 'KCCB',
    category: 'Multi-State Scheduled Co-Op Bank',
    location: 'Ahmedabad, Gujarat',
    featured: false,
    logoUrl: '/assets/aistudio/images_4f8a8b26.png',
  },
  {
    id: 'cosmos-coop',
    name: 'The Cosmos Co-op. Bank',
    shortCode: 'CCBL',
    category: 'Multi-State Scheduled Co-Op Bank',
    location: 'Pune, Maharashtra',
    featured: false,
    logoUrl: '/assets/aistudio/images_64886152.jpg',
  },
  {
    id: 'kerala-bank',
    name: 'Kerala State Co-op. Bank',
    shortCode: 'KSCB',
    category: 'Apex State Co-Op Bank',
    location: 'Thiruvananthapuram, Kerala',
    featured: false,
    logoUrl: '/assets/aistudio/kblogo-web2-light_22d7ce89.svg',
  },
  {
    id: 'apex-mp',
    name: 'MP Rajya Sahakari Bank Maryadit',
    shortCode: 'MPSCB',
    category: 'Apex State Co-Op Bank',
    location: 'Bhopal, Madhya Pradesh',
    featured: false,
    logoUrl: '/assets/aistudio/beb40244d4efc0c199cfb5d615869045-39037_01574e94.png',
  },
  {
    id: 'wb-state-coop',
    name: 'The West Bengal State Co-op. Bank',
    shortCode: 'WBSCB',
    category: 'Apex State Co-Op Bank',
    location: 'Kolkata, West Bengal',
    featured: false,
    logoUrl: '/assets/aistudio/cooplogo_ee47b1e4.webp',
  },
  {
    id: 'bihar-state-coop',
    name: 'The Bihar State Co-op. Bank',
    shortCode: 'BSCB',
    category: 'Apex State Co-Op Bank',
    location: 'Patna, Bihar',
    featured: false,
    logoUrl: '/assets/aistudio/logo_d4729410.png',
  },
  {
    id: 'tn-state-apex',
    name: 'The Tamil Nadu State Apex Co-op. Bank',
    shortCode: 'TNSCB',
    category: 'Apex State Co-Op Bank',
    location: 'Chennai, Tamil Nadu',
    featured: false,
    logoUrl: '/assets/aistudio/tnscb-logo_eafa848b.png',
  },
  {
    id: 'karnataka-apex',
    name: 'The Karnataka State Co-op. Apex Bank',
    shortCode: 'KSCAB',
    category: 'Apex State Co-Op Bank',
    location: 'Bengaluru, Karnataka',
    featured: false,
    logoUrl: '/assets/aistudio/apex-logo_e15c8433.png',
  },
  {
    id: 'meh-urban',
    name: 'The Mehsana Urban Co-op. Bank',
    shortCode: 'MUCB',
    category: 'Multi-State Scheduled Co-Op Bank',
    location: 'Mehsana, Gujarat',
    featured: false,
    logoUrl: '/assets/aistudio/mucblogo_9c1b685a.png',
  },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'viral-patel',
    quote:
      'We were in need of a solution which would take away all our headache of managing our Banking Tasks, which we had to do through a complex piece of Cheque book Printing and Mobile Banking. We engaged Shakti Infotech and to our pleasant surprise they not only provided a precise solution, but also support our team by holding their hand and patiently addressing all their queries. We would happily recommend Shakti Infotech to any organization looking for a professional solution and a wonderful experience.',
    author: 'Mr. Viral Patel',
    role: 'EDP',
    organization: 'Associate co-op. Bank',
    avatarUrl: '/assets/aistudio/ViralPatel_d2caea14.jpg',
  },
  {
    id: 'prakash-bhatt',
    quote:
      'And now on the Basis of Success of previous Projects and Services / Support We get from them, we have a blinded eye trust with them that any type of our technological requirements will be fulfilled by them and I have assured that we will do all our future technology enhancement only with Shakti Infotech if a solution is available with them or they are willing to do so for us.',
    author: 'Mr. Prakash Bhatt',
    role: 'EDP',
    organization: 'Junagadh Commercial co-op. Bank',
    avatarUrl: '/assets/aistudio/PrakashBhatt_354308c9.jpg',
  },
  {
    id: 'paresh-kelavala',
    quote:
      'Shakti Infotech is the most reliable Indian company and I believe I had hired Various Banking Software Products. They took on a very difficult project and created it in a most vivid and attractive way within the shortest possible time.',
    author: 'Mr. Paresh Kelavala',
    role: 'Asst. General Manager',
    organization: 'The Varachha Bank',
    avatarUrl: '/assets/aistudio/PareshKelavala_a19542a6.jpg',
  },
  {
    id: 'anurag-kothari',
    quote:
      'Unique themes, unique service - Shakti Infotech Not Only Produce a Wonderful product. They Guide you through making the Product work for YOU! Responsive layout and Responsive staff.. Could You ask For more?',
    author: 'Mr. Anurag Kothari',
    role: 'Chairman',
    organization: 'Arihant School',
    avatarUrl: '/assets/aistudio/AnuragKothari_05ed774b.jpg',
  },
  {
    id: 'jigish-shah',
    quote:
      'Shakti Infotech has been our prime contractors in affordable Cheque Printing Software, Virtual Clearing System for the past few years. The outstanding success of the initial projects inspired to radically expand our professional relationship. We are planning to develop some more projects along with them. Their unique capability to quickly respond to professional web design and development is noteworthy.',
    author: 'Mr. Jigish Shah',
    role: 'EDP, Asst.Manager',
    organization: 'The Gujarat State co-op. Bank',
    avatarUrl: '/assets/aistudio/JigishShah_c8c5ff7d.jpg',
  },
];


export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'aspnet-developer',
    title: 'Asp.Net Developer',
    department: 'Software Engineering',
    openings: 12,
    experience: '0 to 2 years',
    location: 'Vadodara Main Branch',
    type: 'Full-Time · On-Site',
    summary:
      'Build and maintain enterprise ASP.NET and C# modules for core banking, clearing, and financial compliance systems.',
    skills: ['ASP.NET / C#', 'SQL Server', 'MVC / Web API'],
  },
  {
    id: 'sql-database',
    title: 'SQL Database',
    department: 'Database Administration',
    openings: 4,
    experience: '0 to 2 years',
    location: 'Vadodara Main Branch',
    type: 'Full-Time · On-Site',
    summary:
      'Design, optimize, and manage high-throughput SQL Server banking databases, stored procedures, and audit reporting.',
    skills: ['SQL Server', 'Stored Procedures', 'Query Tuning'],
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    department: 'Web & Banking Applications',
    openings: 7,
    experience: '2 to 3 years',
    location: 'Vadodara Main Branch',
    type: 'Full-Time · On-Site',
    summary:
      'Develop end-to-end banking web portals and dashboards combining responsive frontends with secure backend APIs.',
    skills: ['React / Angular', '.NET / APIs', 'SQL Server'],
  },
  {
    id: 'technical-project-manager',
    title: 'Technical Project Manager',
    department: 'Project Delivery',
    openings: 1,
    experience: '1 to 3 years',
    location: 'Vadodara Main Branch',
    type: 'Full-Time · On-Site',
    summary:
      'Coordinate multi-branch banking software rollouts, sprint delivery, client stakeholder communication, and technical sign-offs.',
    skills: ['Project Planning', 'Banking Rollouts', 'Team Leadership'],
  },
  {
    id: 'qa-tester',
    title: 'QA Tester',
    department: 'Quality Assurance',
    openings: 3,
    experience: '1 to 2 years',
    location: 'Vadodara Main Branch',
    type: 'Full-Time · On-Site',
    summary:
      'Execute manual and automated functional, security, and regression testing across banking modules before bank deployment.',
    skills: ['Test Cases', 'Regression Testing', 'Bug Tracking'],
  },
  {
    id: 'hr-recruiter',
    title: 'HR Recruiter',
    department: 'Human Resources',
    openings: 2,
    experience: '2 to 3 years',
    location: 'Vadodara Main Branch',
    type: 'Full-Time · On-Site',
    summary:
      'Manage end-to-end IT talent acquisition, candidate screening, campus drives, and employee onboarding for banking product teams.',
    skills: ['IT Recruitment', 'Screening', 'Onboarding'],
  },
  {
    id: 'training',
    title: 'Training',
    department: 'Software Training & Support',
    openings: 4,
    experience: 'Fresher',
    location: 'Vadodara Main Branch',
    type: 'Full-Time · On-Site',
    summary:
      'Join our structured banking software engineering and implementation training program for fresh graduates.',
    skills: ['Core Programming', 'Database Basics', 'Banking Systems'],
  },
];
