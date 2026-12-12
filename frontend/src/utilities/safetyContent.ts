import type { VerificationTask } from '../types';

export interface CyberSafetyTopic {
  id: string;
  title: string;
  category: string;
  accentTone: 'lavender' | 'blue' | 'mint' | 'pink';
  explanation: string;
  warningSigns: string[];
  preventiveActions: string[];
}

export interface TrustedResourceLink {
  name: string;
  url: string;
  description: string;
  category: string;
}

export const DEFAULT_VERIFICATION_TASKS: VerificationTask[] = [
  {
    id: 'verify-1',
    order: 1,
    title: 'Independently locate the organization’s official website',
    description:
      'Search for the organization directly in a new browser tab instead of clicking links inside the email, WhatsApp forward, or Telegram message.',
    category: 'Identity',
    completed: false,
  },
  {
    id: 'verify-2',
    order: 2,
    title: 'Check the official careers or scholarship portal',
    description:
      'Open the verified Careers, Internships, or Scholarships section on the organization’s official domain to see if this notice is listed.',
    category: 'Domain',
    completed: false,
  },
  {
    id: 'verify-3',
    order: 3,
    title: 'Confirm that the opportunity is officially advertised',
    description:
      'Compare the role title, reference number, eligibility criteria, and dates against official announcements or press releases.',
    category: 'Identity',
    completed: false,
  },
  {
    id: 'verify-4',
    order: 4,
    title: 'Compare the sender email address with official contact information',
    description:
      'Inspect the full sender domain carefully. Watch for free webmail accounts (@gmail.com) or subtle lookalike misspellings.',
    category: 'Domain',
    completed: false,
  },
  {
    id: 'verify-5',
    order: 5,
    title: 'Verify the application URL',
    description:
      'Check that the application form sits on the organization’s legitimate HTTPS domain or an officially linked hiring/scholarship platform.',
    category: 'Domain',
    completed: false,
  },
  {
    id: 'verify-6',
    order: 6,
    title: 'Confirm any registration or application fee requirements',
    description:
      'Legitimate internships and jobs rarely charge security deposits, kit fees, or document verification charges via UPI or personal accounts.',
    category: 'Financial',
    completed: false,
  },
  {
    id: 'verify-7',
    order: 7,
    title: 'Avoid sharing OTPs, passwords, and banking credentials',
    description:
      'Never share one-time passwords, PINs, CVV numbers, net-banking logins, or sensitive identity documents over chat apps or unverified forms.',
    category: 'Security',
    completed: false,
  },
  {
    id: 'verify-8',
    order: 8,
    title: 'Contact the college placement cell if necessary',
    description:
      'If the notice claims campus affiliation or institutional endorsement, verify directly with your college Training & Placement Office or faculty coordinator.',
    category: 'Process',
    completed: false,
  },
  {
    id: 'verify-9',
    order: 9,
    title: 'Confirm the recruitment or selection process',
    description:
      'Check whether interviews, assessments, and offer letters follow a structured, realistic evaluation process rather than instant selection without screening.',
    category: 'Process',
    completed: false,
  },
  {
    id: 'verify-10',
    order: 10,
    title: 'Review the opportunity before applying',
    description:
      'Pause and review every detail calmly. Artificial countdowns and pressure to act within hours are classic social-engineering tactics.',
    category: 'Security',
    completed: false,
  },
];

export const CYBER_SAFETY_TOPICS: CyberSafetyTopic[] = [
  {
    id: 'fake-internship-offers',
    title: 'Fake internship offers',
    category: 'Campus & Early Career',
    accentTone: 'lavender',
    explanation:
      'Fraudulent internship offers often promise prestigious company names, guaranteed certificates, and remote flexibility while steering students toward paid "training modules" or personal data harvesting.',
    warningSigns: [
      'Direct selection without any technical test or interview.',
      'Requirement to pay an onboarding, ID card, or certificate fee.',
      'Offer letters sent from generic free email addresses instead of corporate domains.',
    ],
    preventiveActions: [
      'Cross-check the internship ID on the company’s official careers portal.',
      'Ask your college placement cell if the organization is recruiting on campus.',
      'Refuse any payment request required to "unlock" an internship offer.',
    ],
  },
  {
    id: 'fraudulent-job-advertisements',
    title: 'Fraudulent job advertisements',
    category: 'Employment Scams',
    accentTone: 'blue',
    explanation:
      'Scammers copy real corporate job descriptions and repost them on messaging groups or lookalike portals to collect applicant resumes, identity documents, or processing fees.',
    warningSigns: [
      'Vague job responsibilities paired with unusually high entry-level pay.',
      'Recruiters communicating exclusively via WhatsApp or Telegram.',
      'Requests for refundable security deposits before joining.',
    ],
    preventiveActions: [
      'Verify the recruiter’s profile and official corporate email domain.',
      'Search the exact job code on the company’s official website.',
      'Never transfer money for background checks, laptops, or interview scheduling.',
    ],
  },
  {
    id: 'scholarship-scams',
    title: 'Scholarship scams',
    category: 'Academic Grants',
    accentTone: 'mint',
    explanation:
      'Fake scholarship notices target students with claims of guaranteed government or corporate grants, asking for bank details, processing fees, or Aadhaar copies to disburse funds.',
    warningSigns: [
      'Claims that you won a scholarship you never applied for.',
      'Requests for UPI collect approval or processing charges to receive grant money.',
      'Misspelled URLs mimicking official scholarship portals.',
    ],
    preventiveActions: [
      'Verify government schemes exclusively through the National Scholarship Portal (scholarships.gov.in).',
      'Remember that receiving money never requires entering your UPI PIN or sharing an OTP.',
      'Confirm private foundation grants via official institutional circulars.',
    ],
  },
  {
    id: 'company-impersonation',
    title: 'Company impersonation',
    category: 'Brand Spoofing',
    accentTone: 'pink',
    explanation:
      'Attackers misuse logos, letterhead templates, and executive names of well-known IT firms, banks, and universities to lend false credibility to fraudulent notices.',
    warningSigns: [
      'Domains using extra hyphens or words like "-careers-india.com" or ".xyz".',
      'Poorly formatted PDF offer letters with mismatched fonts or blurry seals.',
      'Phone numbers that do not match the company’s published switchboard.',
    ],
    preventiveActions: [
      'Inspect the domain name character by character before trusting any logo.',
      'Contact the organization through their verified Contact Us page.',
      'Avoid trusting forwarded PDFs without verifying the issuing domain.',
    ],
  },
  {
    id: 'phishing-links',
    title: 'Phishing links',
    category: 'Credential & Link Safety',
    accentTone: 'blue',
    explanation:
      'Shortened links and lookalike login pages trick applicants into entering their university email passwords, cloud storage credentials, or banking logins.',
    warningSigns: [
      'Bitly or shortened URLs masking the real destination.',
      'Forms hosted on unrelated domains asking you to "Sign in with Google/Microsoft" via custom fields.',
      'Urgent alerts claiming your application will expire unless you click immediately.',
    ],
    preventiveActions: [
      'Type official portal addresses manually instead of tapping forwarded links.',
      'Inspect the full domain in your browser’s address bar before entering any credential.',
      'Use multi-factor authentication on your student and personal email accounts.',
    ],
  },
  {
    id: 'fraudulent-registration-fees',
    title: 'Fraudulent registration fees',
    category: 'Financial Protection',
    accentTone: 'pink',
    explanation:
      'Many deceptive recruiters demand small "refundable" fees (₹199 to ₹2,500) for registration, documentation, or assessment slots, then disappear once payment clears.',
    warningSigns: [
      'Payment requested via personal UPI IDs, QR codes, or wallet transfers.',
      'Promises that the fee will be reimbursed with the first stipend.',
      'Threats that your shortlisted seat will be reassigned if you do not pay today.',
    ],
    preventiveActions: [
      'Treat upfront payment demands for jobs or corporate internships as a severe red flag.',
      'Verify any legitimate exam fee (such as official national tests) only on official portals.',
      'Never scan QR codes sent by unverified recruiters.',
    ],
  },
  {
    id: 'fake-training-programmes',
    title: 'Fake training programmes',
    category: 'Upskilling & Bootcamps',
    accentTone: 'lavender',
    explanation:
      'Disguised as "industrial internship + placement guarantee" programmes, deceptive training offers market unpaid or low-value coursework as guaranteed corporate employment.',
    warningSigns: [
      'Ambiguity between being hired as an intern versus paying to attend classes.',
      '100% placement guarantees with famous logos shown without verified partnerships.',
      'Pressure to pay an immediate seat-booking deposit.',
    ],
    preventiveActions: [
      'Read the fine print to confirm whether you are applying for employment or purchasing a course.',
      'Verify claimed industry certifications directly with the certifying body.',
      'Seek independent alumni reviews before paying for any training.',
    ],
  },
  {
    id: 'otp-and-credential-theft',
    title: 'OTP and credential theft',
    category: 'Account Takeover',
    accentTone: 'pink',
    explanation:
      'Attackers pose as HR verification teams or scholarship helpdesks and ask applicants to read back an OTP or share account recovery codes for "identity verification".',
    warningSigns: [
      'Any request for an SMS OTP, Aadhaar OTP, bank PIN, or account password.',
      'Claims that an OTP is needed to cancel a fee or verify your bank account for stipend credit.',
      'Requests to install remote-desktop or screen-sharing apps during verification.',
    ],
    preventiveActions: [
      'Never share any OTP, password, or remote screen control with a recruiter.',
      'If an OTP was shared accidentally, change passwords and alert your bank immediately.',
      'Enable account alerts on your banking and primary email accounts.',
    ],
  },
  {
    id: 'artificial-urgency',
    title: 'Artificial urgency',
    category: 'Social Engineering',
    accentTone: 'lavender',
    explanation:
      'Scammers create artificial time pressure—"pay within 2 hours" or "last 3 slots remaining"—to stop students from consulting parents, mentors, or placement officers.',
    warningSigns: [
      'Countdown deadlines shorter than 24 hours for paying fees or submitting bank info.',
      'Claims that verifying with your college will cause you to forfeit your spot.',
      'Repeated late-night messages urging instant action.',
    ],
    preventiveActions: [
      'Legitimate employers allow reasonable time to review offer terms.',
      'Pause and consult a faculty advisor or placement officer whenever pressured.',
      'Treat urgency paired with payment requests as an immediate stop signal.',
    ],
  },
  {
    id: 'unrealistic-compensation-promises',
    title: 'Unrealistic compensation promises',
    category: 'Lure Detection',
    accentTone: 'mint',
    explanation:
      'Offers promising extraordinary stipends or salaries for simple data-entry, form-filling, or zero-experience remote roles are designed to bypass healthy skepticism.',
    warningSigns: [
      'High monthly pay (e.g., ₹45,000+ stipend) for basic copy-paste or 1-hour tasks.',
      'No technical requirements, portfolio review, or interview required.',
      'Claims of guaranteed bonus payouts upon completing initial deposits.',
    ],
    preventiveActions: [
      'Compare compensation against standard industry ranges for your experience level.',
      'Be cautious of "task-based" part-time income offers promoted on messaging apps.',
      'Verify the company’s actual business model and physical presence.',
    ],
  },
  {
    id: 'personal-data-protection',
    title: 'Personal data protection',
    category: 'Identity Hygiene',
    accentTone: 'blue',
    explanation:
      'Even without financial fees, fraudulent job forms harvest PAN numbers, Aadhaar scans, signatures, and bank passbook photos for identity theft and mule-account fraud.',
    warningSigns: [
      'Requests for full KYC documents (Aadhaar, PAN, bank passbook) at the initial application stage.',
      'Unencrypted Google Forms or chat messages collecting sensitive ID scans.',
      'Requests for selfies holding government IDs before a formal offer is issued.',
    ],
    preventiveActions: [
      'Share only minimal resume details (name, academic track, contact email) during initial screening.',
      'Redact sensitive numbers before sharing sample notices or screenshots.',
      'Use official Masked Aadhaar only when legitimately required after offer verification.',
    ],
  },
  {
    id: 'safe-online-application-practices',
    title: 'Safe online application practices',
    category: 'Daily Habits',
    accentTone: 'mint',
    explanation:
      'Building consistent verification habits protects your finances, academic reputation, and digital identity across campus placements and external applications.',
    warningSigns: [
      'Applying hurriedly from forwarded WhatsApp screenshots without checking the source.',
      'Reusing your primary banking or university password on external job portals.',
      'Opening unfamiliar `.exe`, `.apk`, or macro-enabled attachment files sent as "assignment tasks".',
    ],
    preventiveActions: [
      'Maintain a dedicated resume email with unique passwords and 2FA enabled.',
      'Verify every notice against official portals and college placement announcements.',
      'Keep records (screenshots, sender headers, URLs) whenever something feels suspicious.',
    ],
  },
];

export const TRUSTED_RESOURCES: TrustedResourceLink[] = [
  {
    name: 'National Career Service (NCS)',
    url: 'https://www.ncs.gov.in/',
    description: 'Official Ministry of Labour & Employment portal for verified job listings and career services.',
    category: 'Careers & Jobs',
  },
  {
    name: 'CERT-In',
    url: 'https://www.cert-in.org.in/',
    description: 'Indian Computer Emergency Response Team advisories, vulnerability notes, and cyber security alerts.',
    category: 'Cyber Advisory',
  },
  {
    name: 'National Scholarship Portal',
    url: 'https://scholarships.gov.in/',
    description: 'Official central portal for verified government scholarship schemes and status tracking.',
    category: 'Scholarships',
  },
  {
    name: 'Indian Cyber Crime Coordination Centre (I4C)',
    url: 'https://i4c.mha.gov.in/',
    description: 'Ministry of Home Affairs initiative for cybercrime prevention, awareness, and coordination.',
    category: 'Cyber Awareness',
  },
  {
    name: 'National Cyber Crime Reporting Portal',
    url: 'https://cybercrime.gov.in/',
    description: 'Official Government of India portal to report financial cyber fraud and online scams.',
    category: 'Incident Reporting',
  },
];

export const CYBER_SAFETY_TIPS: string[] = [
  'Never share an OTP, banking PIN, or Aadhaar OTP to "receive" a scholarship grant or stipend—authentication codes are never required to credit money.',
  'Always verify campus or corporate internship notices on the organization’s official website in a separate browser tab before submitting documents.',
  'Be cautious when an offer demands a "refundable registration fee" via personal UPI within a few hours—artificial urgency is a primary social-engineering signal.',
  'Inspect the full sender email domain carefully: lookalike domains often swap letters or append words like "-careers" to mimic well-known companies.',
];
