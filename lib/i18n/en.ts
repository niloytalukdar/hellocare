const en = {
  meta: {
    appName: 'HelloCare',
    tagline: 'Care Today. Healthier Tomorrow.',
    banglaHeroLine: 'জরুরি সময়ে, পাশে আছি।',
    description:
      'A Bangla-first coordination prototype for urgent blood requests in Bangladesh, connecting patients, self-declared donors, community health workers, hospitals, and NGOs.',
  },

  navbar: {
    brandHello: 'Hello',
    brandCare: 'Care',
    home: 'Home',
    problem: 'Problem',
    howItWorks: 'How It Works',
    features: 'Features',
    forWhom: 'For Whom',
    faq: 'FAQ',
    bloodBanks: 'Blood Banks',
    about: 'About',
    help: 'Help',
    privacy: 'Privacy',
    contact: 'Contact',
    dashboard: 'Dashboard',
    requests: 'Requests',
    matching: 'Matching',
    relay: 'Relay',
    fallback: 'Fallback',
    notifications: 'Notifications',
    settings: 'Settings',
    login: 'Log In',
    register: 'Register',
    logout: 'Log Out',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    languageLabel: 'Language',
    switchToBn: 'বাংলা',
    switchToEn: 'EN',
    themeLabel: 'Theme',
    lightMode: 'Light',
    darkMode: 'Dark',
    demoModeBadge: 'Frontend Demo',
    roleLabel: 'Role',
  },

  hero: {
    badge: 'Bangla-First Coordination Prototype',
    banglaHeadline: 'জরুরি সময়ে, পাশে আছি।',
    headline: 'Care Today. Healthier Tomorrow.',
    subheadline:
      'Structured coordination for urgent blood requests across Bangladesh — turning unstructured Bangla or English messages into clear hospital-ready requests with masked contacts and community relay.',
    getStartedCta: 'Get started',
    seeDemoCta: 'See demo',
    trustLine:
      'Frontend prototype • In-app notifications only • Self-declared donor status • Privacy-masked 017••••••42 contacts',
    visualBadge: '3D Glass Preview',
    visualStaticBadge: 'Static Glass View',
    primaryCta: 'Create Urgent Request',
    secondaryCta: 'Register as Donor',
    exploreWorkflowCta: 'See How It Works',
    quickParserEyebrow: 'Quick Request Card',
    quickParserTitle: 'Try the Simulated Bangla/English Intake Parser',
    quickParserSubtitle:
      'Paste a sample blood request message in Bangla or English. Missing details stay blank — nothing is guessed.',
    quickParserPlaceholder:
      'Example: জরুরি O+ ২ ব্যাগ রক্ত লাগবে ঢাকা মেডিকেল কলেজ হাসপাতালে আজকে',
    quickParserSampleBtn: 'Load Bangla sample',
    quickParserSampleText:
      'জরুরি O+ ২ ব্যাগ রক্ত লাগবে ঢাকা মেডিকেল কলেজ হাসপাতালে আজকে',
    quickParserButton: 'Extract Fields',
    quickParserReset: 'Reset',
    quickParserContinueCta: 'Open Role Demo',
    quickParserResultTitle: 'Detected Fields (Rule-Based Demo)',
    quickParserUndetected: 'Not detected',
    quickParserNote:
      'Simulated local parser only — always verify blood group, units, and hospital details manually.',
    parserFields: {
      bloodGroup: 'Blood Group',
      units: 'Units / Bags',
      hospital: 'Hospital',
      urgency: 'Urgency',
      requiredDate: 'Required Date',
    },
    emergencyLine: 'National emergency: 999',
    emergencyVerify: 'Verify local emergency numbers',
    simulatedBanner:
      'Frontend prototype with simulated coordination workflows and sample data.',
  },

  honestyStrip: {
    badge: 'Honest Scope',
    title: 'Built with strict transparency — what this prototype does and does not do',
    items: [
      {
        title: 'Frontend-only simulation',
        detail: 'Runs locally in your browser with simulated fixtures — no backend or live database.',
      },
      {
        title: 'In-app coordination only',
        detail: 'Contact previews stay masked (017••••••42) and no automated messages are sent.',
      },
      {
        title: 'No fake numbers or % match scores',
        detail: 'Uses transparent reason tags only. Donors carry "Availability self-declared" status.',
      },
      {
        title: 'Hospital clinical boundary',
        detail: 'Cross-matching stays at licensed hospitals. National emergency: 999 — Verify local emergency numbers.',
      },
    ],
  },

  problem: {
    eyebrow: 'Why Coordination Breaks Down',
    title: 'Urgent blood searches often happen in scattered chats under high stress',
    subtitle:
      'Families and attendants spend precious minutes repeating missing details across social feeds and phone calls without clear status visibility.',
    cards: [
      {
        title: 'Unstructured emergency messages',
        description:
          'Posts frequently miss unit counts, exact hospital wards, or clear blood group notation, leading to repeated follow-up calls.',
      },
      {
        title: 'Exposed personal phone numbers',
        description:
          'Sharing full phone numbers publicly on social channels risks unwanted calls long after a request is resolved.',
      },
      {
        title: 'No shared relay status',
        description:
          'Attendants, donors, and community coordinators have no clear view of whether someone is already responding or heading to the hospital.',
      },
      {
        title: 'Unclear fallback paths',
        description:
          'When no nearby self-declared donor responds, families need immediate guidance toward blood bank directories and hospital desks.',
      },
    ],
  },

  solution: {
    eyebrow: 'The HelloCare Approach',
    title: 'Calm, bilingual coordination built for real-world handoffs',
    subtitle:
      'Designed around clear intake, privacy-preserving masking, and transparent coordination between families, volunteers, and hospital staff.',
    pillars: [
      {
        title: 'Bangla-first structured intake',
        description:
          'Captures blood group, bags needed, hospital name, district, and urgency clearly in both Bangla and English.',
      },
      {
        title: 'Reason tags instead of black-box scores',
        description:
          'Displays plain reasons like same blood group, distance band, and self-declared availability — never opaque percentages.',
      },
      {
        title: 'Masked phone coordination',
        description:
          'Protects privacy by showing masked numbers such as 017••••••42 inside simulated relay views.',
      },
      {
        title: 'CHW & hospital relay with fallback',
        description:
          'Supports guided handoffs through community health workers, hospital blood desks, and curated fallback options.',
      },
    ],
    cta: 'Explore the 4-Stage Workflow',
    aboutLink: 'Read Project Scope & Team',
  },

  howItWorks: {
    eyebrow: 'Coordination Flow',
    title: 'How urgent request coordination works',
    subtitle:
      'Four transparent stages from initial intake to hospital confirmation — clearly marking what is self-declared and what requires hospital screening.',
    steps: [
      {
        step: '01',
        title: 'Submit or parse request',
        description:
          'Enter details manually or test the simulated Bangla/English parser. Undetected fields remain empty for manual entry.',
      },
      {
        step: '02',
        title: 'Review reason-tagged matches',
        description:
          'View code-named demo donors with self-declared availability, distance band, and transparent reason tags.',
      },
      {
        step: '03',
        title: 'Coordinate through relay',
        description:
          'Track timeline milestones with community health workers and masked contact handoffs.',
      },
      {
        step: '04',
        title: 'Fallback & hospital screening',
        description:
          'Escalate to the blood bank directory or emergency guidance if needed. Clinical eligibility and cross-matching happen only at the hospital.',
      },
    ],
    cta: 'Read Detailed Workflow',
  },

  features: {
    eyebrow: 'Prototype Capabilities',
    title: 'Built with strict safety and transparency guardrails',
    subtitle:
      'Every component reflects real coordination constraints rather than inflated claims.',
    items: [
      {
        title: 'Bangla & English toggle',
        description:
          'Instant switching between natural Bangla and English across every route, form, and dashboard.',
      },
      {
        title: 'Simulated Bangla-first parser',
        description:
          'Rule-based extraction for A+/A-/B+/B-/AB+/AB-/O+/O-, English & Bangla unit digits (০-৯), known hospitals, and urgency cues.',
      },
      {
        title: 'Reason-tag matching',
        description:
          'Shows concrete tags like Same blood group, Within 3km, and Available now — without percentage match scores.',
      },
      {
        title: 'Self-declared donor status',
        description:
          'Explicitly labels donor readiness as Availability self-declared and reserves medical clearance for hospital professionals.',
      },
      {
        title: 'Masked phone protection',
        description:
          'Formats every contact preview as 017••••••42 so raw phone numbers are never exposed in coordination cards.',
      },
      {
        title: 'Six role-focused dashboards',
        description:
          'Dedicated demo views for Patient/Attendant, Donor, CHW, Hospital Desk, NGO Coordinator, and System Admin.',
      },
    ],
  },

  forWhom: {
    eyebrow: 'Who Coordinates on HelloCare',
    title: 'Role-specific workspaces for every participant',
    subtitle:
      'Explore workspaces tailored for patients/attendants, voluntary donors, CHWs, hospital desks, and NGO coordinators — plus full role switching in the demo hub.',
    adminNoteCta: 'Switch across all 6 demo roles (including Admin)',
    exploreDashboard: 'Open Demo View',
    testimonialsTitle: 'Community Research Placeholders',
    testimonialsSubtitle:
      'These cards mark where validated feedback will live after field interviews.',
    testimonialSampleLabel: 'Sample — to be replaced after user interviews',
    testimonials: [
      {
        role: 'Patient Attendant (Sample)',
        district: 'Dhaka',
        quote:
          'Sample placeholder — to be replaced after user interviews with families who coordinated urgent blood requests at public medical colleges.',
        label: 'Sample — to be replaced after user interviews',
      },
      {
        role: 'Voluntary Donor (Sample)',
        district: 'Chattogram',
        quote:
          'Sample placeholder — to be replaced after user interviews exploring how donors prefer masked contact and distance-band notices.',
        label: 'Sample — to be replaced after user interviews',
      },
      {
        role: 'Community Health Worker (Sample)',
        district: 'Sylhet',
        quote:
          'Sample placeholder — to be replaced after user interviews examining local CHW relay workflows and hospital desk handoffs.',
        label: 'Sample — to be replaced after user interviews',
      },
    ],
  },

  dashboardPreview: {
    eyebrow: 'Workspace Preview',
    title: 'Inspect the coordination workspace in your browser',
    subtitle:
      'Preview simulated request intake, reason-tagged candidate cards, and fallback pathways inside the glass browser frame.',
    browserUrl: 'hellocare.demo/dashboard/patient',
    openDemoCta: 'Enter Demo Workspaces',
    tabs: {
      requests: 'Urgent Requests',
      matching: 'Reason-Tag Matching',
      fallback: 'Fallback & 999',
    },
    noScoresNote: 'No percentage match scores — reason tags only',
    fallbackTitle: 'Fallback directory & emergency desk guidance',
    fallbackDescription:
      'When no nearby donor confirms in time, attendants switch to district blood banks and hospital transfusion desks without losing context.',
    fallbackChecklistPreview: [
      'Filter simulated district blood banks by group',
      'Contact hospital transfusion desk with requisition slip',
      'National emergency: 999 — Verify local emergency numbers',
    ],
  },

  sdg3: {
    eyebrow: 'Global Health Context',
    badge: 'Target wording to be verified',
    title: 'Aligned with UN SDG 3: Good Health and Well-Being',
    description:
      'HelloCare investigates how clear bilingual blood request formatting, privacy masking, and community coordination can reduce avoidable confusion for attendants and blood banks in Bangladesh.',
    verificationNote: 'Target wording to be verified',
    verificationDetail:
      'Exact SDG 3 sub-target phrasing and measurable field baselines are held until ethics review and user interviews complete.',
    points: [
      {
        title: 'Faster clarity without unsafe claims',
        description: 'Structured EN/BN requests cut down repeated missing details across hurried calls.',
      },
      {
        title: 'Protected participant privacy',
        description: 'Masked 017••••••42 phone views shield families and volunteer donors from public spam.',
      },
      {
        title: 'Clinical rigor stays at hospitals',
        description: 'Donor status remains Availability self-declared; cross-matching belongs in hospital labs.',
      },
    ],
  },

  faq: {
    eyebrow: 'Frequently Asked Questions',
    title: 'Clear answers about scope, safety, and simulation',
    subtitle: 'Understanding what this prototype demonstrates and what clinical steps stay with hospitals.',
    items: [
      {
        question: 'Is HelloCare connected to live hospitals or sending real alerts?',
        answer:
          'No. This is a frontend-only coordination prototype. All requests, donor profiles, blood bank listings, and notifications are simulated demo items marked with a Simulated Demo badge.',
      },
      {
        question: 'Why does HelloCare avoid percentage match scores?',
        answer:
          'Blood coordination should never look like an opaque algorithm. Instead of percentage scores, HelloCare displays explicit reason tags such as Same blood group, Within 3km, and Available now.',
      },
      {
        question: 'What does "Availability self-declared" mean?',
        answer:
          'It means a donor has self-reported their willingness and availability to coordinate. HelloCare never makes clinical clearance determinations; screening, hemoglobin checks, and cross-matching are conducted strictly by licensed hospital or blood bank staff.',
      },
      {
        question: 'Why are phone numbers displayed like 017••••••42?',
        answer:
          'To protect participant privacy during coordination, full phone numbers are masked across request cards, donor lists, and directories.',
      },
      {
        question: 'How are demo accounts stored in this prototype?',
        answer:
          'All demo sessions and language choices are stored locally in your browser via localStorage. No external server, database, or messaging gateway is connected.',
      },
      {
        question: 'What should someone do in an immediate life-threatening emergency?',
        answer:
          'Contact emergency services immediately: National emergency: 999, and verify local emergency numbers and the nearest hospital emergency desk.',
      },
    ],
  },

  contact: {
    eyebrow: 'Reach Out',
    title: 'Share prototype feedback or pilot inquiries',
    subtitle:
      'Use this simulated feedback form to preview how coordination feedback is captured locally.',
    description:
      'This frontend prototype does not transmit emails or store messages on a server. Submitting shows a local confirmation only.',
    nameLabel: 'Your Name',
    namePlaceholder: 'Enter your name or organization',
    emailLabel: 'Email Address',
    emailPlaceholder: 'name@example.org',
    topicLabel: 'Topic',
    topicOptions: {
      feedback: 'Prototype Usability Feedback',
      hospital: 'Hospital / Blood Desk Collaboration',
      ngo: 'NGO / Volunteer Network',
      research: 'User Interview Participation',
    },
    messageLabel: 'Message',
    messagePlaceholder: 'Write your feedback or question in Bangla or English...',
    submitButton: 'Submit Feedback (Demo)',
    demoBadge: 'Demo — message not sent',
    resetButton: 'Send another demo note',
    toastTitle: 'Feedback saved locally (Demo)',
    toastMessage: 'Your form passed local validation. No network message or email was sent.',
    submittedTitle: 'Feedback Recorded Locally (Simulated)',
    submittedNotice:
      'No real email or backend message was sent. Thank you for testing the HelloCare frontend prototype.',
    emergencyTitle: 'Immediate Emergency Guidance',
    emergencyLine: 'National emergency: 999',
    emergencyVerify: 'Verify local emergency numbers',
  },

  footer: {
    tagline: 'Care Today. Healthier Tomorrow.',
    banglaTagline: 'জরুরি সময়ে, পাশে আছি।',
    navigationTitle: 'Platform',
    resourcesTitle: 'Resources & Safety',
    emergencyTitle: 'Emergency',
    emergencyLine: 'National emergency: 999',
    emergencyVerify: 'Verify local emergency numbers',
    prototypeBadge: 'Frontend Coordination Prototype • Simulated Data',
    githubPlaceholder: 'GitHub Repository (Placeholder)',
    copyright: 'HelloCare Prototype. Built for community blood coordination research in Bangladesh.',
  },

  disclaimer: {
    title: 'Coordination & Safety Disclaimer',
    short:
      'HelloCare is a frontend coordination prototype using simulated data. Donor availability is self-declared. Clinical screening and cross-matching happen only at licensed hospitals. National emergency: 999 — verify local emergency numbers.',
    full:
      'HelloCare is a frontend-only coordination interface created for demonstration and usability research in Bangladesh. It does not provide medical advice, diagnosis, laboratory screening, or live emergency dispatch. Donor status is strictly self-declared availability and never implies medical eligibility. Blood typing, infectious screening, and cross-matching must always be performed by qualified medical staff at a licensed hospital or blood bank. In any emergency, call National emergency: 999 and verify local emergency numbers.',
    emergencyLine: 'National emergency: 999',
    emergencyVerify: 'Verify local emergency numbers',
    selfDeclaredNote: 'Availability self-declared — clinical screening happens only at hospitals.',
  },

  about: {
    eyebrow: 'Project Scope & Transparency',
    title: 'About HelloCare',
    subtitle: 'A Bangla-first coordination prototype designed for clarity under urgency.',
    missionTitle: 'Why We Built This Prototype',
    missionBody:
      'In Bangladesh, urgent blood requests frequently begin as hurried messages shared across family chats and community groups. HelloCare explores how a bilingual, privacy-respecting interface can help structure requests, guide handoffs, and present realistic fallback directories without making false medical or operational claims.',
    principlesTitle: 'Core Design Principles',
    principles: [
      {
        title: 'Bangla-first clarity',
        description:
          'Every workflow supports natural Bangla and English side by side, including Bangla digit (০-৯) parsing.',
      },
      {
        title: 'No fabricated metrics or fake guarantees',
        description:
          'All sample views carry visible Simulated Demo badges and avoid invented impact figures or percentage match scores.',
      },
      {
        title: 'Clear boundary before clinical care',
        description:
          'HelloCare coordinates communication only. Donors show Availability self-declared status, while hospitals handle all medical screening.',
      },
      {
        title: 'Privacy by default',
        description:
          'Phone numbers are masked (such as 017••••••42) across dashboards, candidate lists, and blood bank cards.',
      },
    ],
    transparencyTitle: 'Implemented vs. Simulated vs. Planned',
    transparencySubtitle:
      'Every capability is openly categorized so clinicians, partners, and reviewers know what runs today versus what requires backend infrastructure later.',
    columns: {
      implemented: {
        badge: 'Implemented in UI',
        title: 'Implemented',
        items: [
          'Bilingual English & Bangla dictionary switching saved in localStorage',
          'Light & Dark glass design system with reduced-motion accessibility',
          'Client-side Zod form validation across contact, onboarding, and request forms',
          'Phone masking helper displaying contacts as 017••••••42 everywhere',
          'Static SVG & guarded React Three Fiber hero visuals',
        ],
      },
      simulated: {
        badge: 'Simulated Demo',
        title: 'Simulated',
        items: [
          'Rule-based Bangla/English free-text intake parser (no live AI API)',
          'Reason-tagged donor shortlists using sample profiles (no % scores)',
          'Guided coordination relay timelines and CHW handoff notes',
          '6 role workspaces and localStorage demo authentication session',
          'Sample district blood bank directory and local feedback form',
        ],
      },
      planned: {
        badge: 'Roadmap / Not Built',
        title: 'Planned',
        items: [
          'Field interviews with attendants, voluntary donors, and CHWs',
          'Hospital blood desk pilot integration & verified facility onboarding',
          'Privacy-preserving backend APIs and access governance',
          'Community blood bank stock update protocol verification',
          'Formal accessibility & clinical safety review before any pilot',
        ],
      },
    },
    futurePlansTitle: 'Future Exploration Priorities',
    futurePlanChips: [
      'User interviews in public hospitals',
      'CHW handoff usability study',
      'Verified hospital desk onboarding',
      'Privacy-safe contact relay backend',
      'District blood bank hours audit',
      'WCAG AA contrast & screen-reader review',
    ],
    teamTitle: 'Team & Contributors',
    teamSubtitle:
      'Placeholder cards representing the multidisciplinary roles needed before a real hospital pilot.',
    teamPlaceholderBadge: 'Sample — to be finalized with project contributors',
    teamMembers: [
      {
        name: 'Product & UX Design Lead (Placeholder)',
        role: 'Bangla-First Interface & Usability',
        bio: 'Responsible for calm emergency readability, Bangla typography, and interview-led iteration.',
      },
      {
        name: 'Clinical Advisor Role (Placeholder)',
        role: 'Hospital Screening Boundaries',
        bio: 'Reviews copy to ensure cross-matching, eligibility, and blood bank standards remain clear.',
      },
      {
        name: 'Community Coordination Partner (Placeholder)',
        role: 'CHW & Voluntary Donor Fieldwork',
        bio: 'Guides realistic relay handoffs and district-level fallback workflows in Bangladesh.',
      },
    ],
    statusTitle: 'Current Prototype Status',
    statusBody:
      'HelloCare currently operates strictly on the frontend with simulated data and local browser storage. No backend, database, external messaging, or live hospital integration is active yet.',
  },

  privacy: {
    eyebrow: 'Draft Policy',
    draftBadge: 'Draft — Prototype Local Mode',
    title: 'Privacy & Data Handling (Draft)',
    subtitle: 'How this frontend prototype handles inputs, phone masking, and demo sessions.',
    lastUpdated: 'Draft Policy • Local Browser Mode Only',
    summaryTitle: 'Key Commitments at a Glance',
    summaryPoints: [
      'No server storage: demo state stays strictly inside your browser localStorage.',
      'Phone masking: sample and entered numbers render masked like 017••••••42.',
      'Phone number format check only: this prototype never verifies phone numbers via external gateways.',
    ],
    manageSettingsCta: 'Review Local Data in Settings',
    sections: [
      {
        title: '1. Local-only demo session',
        body: 'Demo login and language preferences are saved only in your browser localStorage (keys hellocare-session and hellocare-lang). Nothing is sent to a remote server.',
      },
      {
        title: '2. Phone number masking',
        body: 'To reduce unwanted exposure, phone numbers are formatted with masking such as 017••••••42 across UI views. Never enter sensitive real-world personal data when testing this prototype.',
      },
      {
        title: '3. Frontend-only simulation boundary',
        body: 'This application runs entirely in the browser with static simulated fixtures and does not dispatch external messages, server emails, or live API requests.',
      },
      {
        title: '4. Self-declared availability boundary',
        body: 'Donor profiles only represent self-declared willingness to coordinate. Medical history and clinical eligibility belong strictly inside hospital and blood bank screening rooms.',
      },
    ],
  },

  disclaimerPage: {
    eyebrow: 'Safety & Operational Notice',
    draftBadge: 'Draft Disclaimer',
    title: 'Disclaimer & Clinical Boundaries',
    subtitle:
      'Important scope limits on simulation, self-declared donor status, hospital screening, and emergency escalation.',
    scopeTitle: 'What HelloCare Is — and Is Not',
    scopeItems: [
      {
        title: 'Coordination UI only, not medical care',
        description:
          'HelloCare does not diagnose conditions, issue prescriptions, interpret lab results, or guarantee unit availability.',
      },
      {
        title: 'Availability self-declared — never medical eligibility',
        description:
          'Listed candidates have only declared willingness to coordinate. Screening, hemoglobin tests, and compatibility belong strictly to qualified hospital staff.',
      },
      {
        title: 'No automated alerts or live backend',
        description:
          'All cards, counts, and relay timelines are simulated fixtures running locally in your browser without SMS, OTP, email, or hospital EHR links.',
      },
      {
        title: 'Verify blood bank details directly',
        description:
          'District blood bank entries are sample demonstrations. Families and hospital staff must call and confirm live stock directly.',
      },
    ],
    emergencyTitle: 'Immediate Emergency Guidance',
    backHomeCta: 'Back to Home',
    viewHowItWorksCta: 'View How It Works',
  },

  notFound: {
    code: '404',
    badge: 'Route Not Found',
    title: 'We could not find that HelloCare page',
    description:
      'The address you opened does not match a route in this frontend coordination prototype. Head back to the landing page or explore the four-stage workflow.',
    backHomeCta: 'Back to Home',
    howItWorksCta: 'See How It Works',
  },

  illustrations: {
    heroStaticTitle: 'HelloCare translucent glass blood drop and medical care cross',
    heroStaticDesc: 'Calm glassmorphic emblem combining a translucent care drop with a teal cross.',
    heroSideTitle: 'Two protective hands holding a luminous drop above a Dhaka skyline',
    heroSideDesc:
      'Community hands supporting urgent blood coordination over stylized Dhaka landmarks including Shaheed Minar and the National Parliament silhouette.',
    loginTitle: 'HelloCare privacy-first shield and masked coordination emblem',
    loginDesc: 'Decorative illustration showing calm coordination cards and masked 017••••••42 contact protection.',
  },

  howItWorksPage: {
    eyebrow: 'Four-Stage Request Journey',
    title: 'How HelloCare Coordination Works',
    subtitle: 'Step-by-step walkthrough from urgent Bangla/English intake to hospital handoff and fallback.',
    intro:
      'Every step in HelloCare separates coordination logistics from clinical medical responsibility, ensuring families, donors, CHWs, and hospital desks share clear expectations.',
    stepperTitle: 'Four Stages of Urgent Request Coordination',
    stepperSubtitle: 'Click any stage to inspect its inputs, safeguards, and handoff details.',
    journeySteps: [
      {
        step: 1,
        title: 'Write request',
        description: 'Bangla or English intake',
      },
      {
        step: 2,
        title: 'Check details',
        description: 'Verify blank & parsed fields',
      },
      {
        step: 3,
        title: 'Shortlist donors',
        description: 'Reason tags, no % scores',
      },
      {
        step: 4,
        title: 'Track and fall back',
        description: 'Relay timeline & blood banks',
      },
    ],
    smartRelay: {
      eyebrow: 'Smart Relay',
      title: 'Coordinating handoffs cleanly without exposing phone numbers',
      description:
        'Unstructured social posts leave attendants answering repeated calls while unsure who is traveling. Smart Relay organizes coordination into clear, time-boxed handoff steps across attendants, CHWs, self-declared donors, and hospital blood desks.',
      badge: 'Simulated Relay Pattern',
      highlights: [
        {
          title: 'Masked 017••••••42 contact layer',
          description: 'Keeps personal numbers private while coordinators confirm readiness.',
        },
        {
          title: 'Visible milestone status',
          description: 'Everyone coordinating sees whether a donor or CHW has already picked up the handoff.',
        },
        {
          title: 'Early fallback escalation',
          description: 'Guides attendants toward district blood banks and hospital desks instead of waiting idly.',
        },
      ],
    },
    timelinePreviewTitle: 'Simulated Journey Timeline Preview',
    stages: [
      {
        step: 'Stage 1',
        title: 'Structured Intake & Simulated Parsing',
        summary:
          'Patients or attendants paste an urgent Bangla or English text or fill the structured form directly.',
        details: [
          'Detects explicit blood groups (A+, A-, B+, B-, AB+, AB-, O+, O-) in Bangla or English.',
          'Extracts unit/bag counts written in English or Bangla digits (০-৯).',
          'Recognizes common Bangladesh medical colleges and hospitals without guessing unknown names.',
          'Leaves undetected fields null so users fill missing details consciously.',
        ],
      },
      {
        step: 'Stage 2',
        title: 'Reason-Tagged Matching (No Percentages)',
        summary:
          'Displays code-named simulated donors (such as Donor A12) with transparent reason tags.',
        details: [
          'Tags explain why a candidate appears: Same blood group, Within 3km, Available now, Recent donor.',
          'Status always reads Availability self-declared — clinical screening stays with hospital staff.',
          'No opaque percentage score is ever calculated or displayed.',
        ],
      },
      {
        step: 'Stage 3',
        title: 'Guided Relay & Masked Handoff',
        summary:
          'Community Health Workers (CHWs) and coordinators track each milestone on a shared timeline.',
        details: [
          'Phone contacts stay masked (017••••••42) during initial coordination.',
          'Timeline tracks intake, coordinator assignment, donor outreach, hospital desk notice, and confirmation.',
        ],
      },
      {
        step: 'Stage 4',
        title: 'Fallback Directory & Emergency Guidance',
        summary:
          'If no local match responds quickly, users switch cleanly to fallback pathways.',
        details: [
          'Browse the simulated Blood Bank Directory filtered by district and blood group.',
          'Escalate to a hospital blood desk or CHW relay coordinator.',
          'Always surfaces National emergency: 999 with reminder to Verify local emergency numbers.',
        ],
      },
    ],
    safetyRulesTitle: 'Non-Negotiable Safety Guardrails',
    safetyRules: [
      'Hospital cross-matching and infectious screening are mandatory before transfusion.',
      'Donor availability is self-declared and can change at any time.',
      'National emergency: 999 — always verify local emergency numbers.',
    ],
  },

  login: {
    title: 'Sign In to HelloCare Demo',
    subtitle: 'Use the simulated form or jump straight into a role dashboard locally.',
    demoNotice:
      'Frontend demo session only — stored locally in your browser without external server or messaging verification.',
    identifierLabel: 'Phone Number or Display ID',
    identifierPlaceholder: '017XXXXXXXX',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Minimum 8 characters',
    roleLabel: 'Select Role Workspace',
    displayNameLabel: 'Display Name',
    displayNamePlaceholder: 'e.g. Rahim (Attendant)',
    submitButton: 'Enter Demo Workspace',
    quickDemoTitle: 'Quick Demo Role Access',
    quickDemoSubtitle: 'Launch any of the 6 role workspaces immediately with one click.',
    noAccount: 'Need to preview onboarding?',
    registerLink: 'Go to Demo Registration',
  },

  register: {
    title: 'Register for HelloCare (Demo)',
    subtitle: 'Four-step guided registration preview with bilingual validation.',
    demoNotice:
      'Simulated registration stored only in browser localStorage. No server account or external verification is created.',
    steps: [
      { step: 1, title: 'Role & Name', description: 'Choose how you coordinate' },
      { step: 2, title: 'Contact & District', description: 'Phone format and district' },
      { step: 3, title: 'Coordination Details', description: 'Blood group or desk details' },
      { step: 4, title: 'Security & Consent', description: 'Password and safety terms' },
    ],
    roleLabel: 'I am joining as',
    displayNameLabel: 'Display Name or Alias',
    displayNamePlaceholder: 'Enter preferred display name',
    phoneLabel: 'Bangladesh Mobile Number',
    phonePlaceholder: '017XXXXXXXX',
    phoneHint: 'Displayed masked (e.g. 017••••••42) across coordination views.',
    emailLabel: 'Email (Optional)',
    emailPlaceholder: 'name@example.org',
    districtLabel: 'District',
    districtPlaceholder: 'Select your district',
    bloodGroupLabel: 'Self-Declared Blood Group',
    bloodGroupPlaceholder: 'Select blood group',
    organizationLabel: 'Hospital / NGO / Community Area',
    organizationPlaceholder: 'e.g. Dhaka Medical Desk or Ward 4 CHW',
    selfDeclaredLabel: 'Availability Self-Declaration',
    selfDeclaredCheckbox:
      'I understand donor readiness is strictly "Availability self-declared" and medical screening happens only at a hospital.',
    passwordLabel: 'Password',
    passwordPlaceholder: 'At least 8 characters',
    confirmPasswordLabel: 'Confirm Password',
    confirmPasswordPlaceholder: 'Re-enter password',
    acceptDisclaimer:
      'I understand this is a frontend coordination prototype and not a medical or emergency service.',
    acceptPrivacy:
      'I agree to local browser storage for this demo session and masked phone display.',
    nextButton: 'Continue',
    backButton: 'Back',
    submitButton: 'Complete Demo Registration',
    haveAccount: 'Already testing a demo role?',
    loginLink: 'Sign In Instead',
  },

  roles: {
    patient: {
      label: 'Patient / Attendant',
      shortLabel: 'Patient',
      description: 'Post urgent blood requests, review reason-tagged matches, and follow relay progress.',
      dashboardTitle: 'Patient & Attendant Workspace',
    },
    donor: {
      label: 'Voluntary Donor',
      shortLabel: 'Donor',
      description: 'Set self-declared availability, view nearby district requests, and coordinate safely.',
      dashboardTitle: 'Voluntary Donor Workspace',
    },
    chw: {
      label: 'Community Health Worker',
      shortLabel: 'CHW',
      description: 'Assist families with intake verification, coordinate donor relays, and trigger fallback support.',
      dashboardTitle: 'CHW Relay Workspace',
    },
    hospital: {
      label: 'Hospital Blood Desk',
      shortLabel: 'Hospital',
      description: 'Monitor incoming blood requests, manage simulated blood bank stock notes, and confirm handoffs.',
      dashboardTitle: 'Hospital Blood Desk',
    },
    ngo: {
      label: 'NGO Coordinator',
      shortLabel: 'NGO',
      description: 'Coordinate volunteer donor drives, district coverage, and community awareness campaigns.',
      dashboardTitle: 'NGO Coordination Hub',
    },
    admin: {
      label: 'System Admin',
      shortLabel: 'Admin',
      description: 'Inspect simulated demo accounts, partner directories, moderation reports, and audit logs.',
      dashboardTitle: 'Prototype Admin Console',
    },
  },

  dashboard: {
    common: {
      welcome: 'Welcome',
      roleBadge: 'Active Demo Role',
      switchRole: 'Switch Demo Role',
      simulatedWarning:
        'All records, metrics, and statuses below are simulated prototype fixtures.',
      statsDisclaimer: 'Simulated sample counts — not live operational metrics',
      quickActions: 'Quick Actions',
      recentActivity: 'Recent Simulated Activity',
      viewAllRequests: 'View All Requests',
      createRequest: 'New Blood Request',
      openBloodBanks: 'Blood Bank Directory',
      openFallback: 'Fallback Options',
      openNotifications: 'Notifications',
      noData: 'No simulated items match the current filter.',
    },
    patient: {
      title: 'Patient & Attendant Dashboard',
      subtitle: 'Coordinate urgent blood needs with structured tracking and fallback pathways.',
      createRequestCta: 'Create Urgent Request',
      activeRequestsTitle: 'Your Simulated Active Requests',
      matchingSummaryTitle: 'Reason-Tagged Candidate Preview',
      relayStatusTitle: 'Latest Relay Timeline',
      fallbackCta: 'View Fallback & Blood Banks',
      emptyState: 'No simulated patient requests yet. Create a demo request to begin.',
    },
    donor: {
      title: 'Voluntary Donor Dashboard',
      subtitle: 'Manage your self-declared readiness and respond to nearby district requests.',
      availabilityCardTitle: 'Self-Declared Coordination Status',
      availabilityToggleLabel: 'Toggle Self-Declared Availability',
      availabilityBadge: 'Availability self-declared',
      bloodGroupLabel: 'Declared Blood Group',
      districtLabel: 'Preferred District',
      lastDeclarationLabel: 'Last Updated (Demo)',
      nearbyRequestsTitle: 'Nearby Simulated Requests',
      respondCta: 'Offer Coordination (Demo)',
      respondedNotice: 'Coordination intent recorded locally (Simulated Demo).',
      safetyReminder:
        'Reminder: HelloCare never determines medical eligibility. Final screening happens at the hospital blood bank.',
    },
    chw: {
      title: 'CHW Field Relay Dashboard',
      subtitle: 'Support attendants with accurate request details and timely donor-to-hospital relays.',
      assignedCasesTitle: 'Assigned Coordination Cases',
      verificationQueueTitle: 'Intake Check Queue',
      relayAssistTitle: 'Active Relay Handoffs',
      fieldNotesLabel: 'Field Coordination Note',
      escalateCta: 'Escalate to Fallback',
      communityDispatchNote:
        'All CHW assignments shown here are simulated for workflow evaluation.',
    },
    hospital: {
      title: 'Hospital Blood Desk Dashboard',
      subtitle: 'Review incoming request handoffs alongside simulated inventory reference cards.',
      incomingRequestsTitle: 'Incoming Request Queue',
      inventoryTitle: 'Simulated Unit Reference Board',
      bedsAndUnitsTitle: 'Transfusion Desk Readiness (Simulated)',
      crossMatchReminder:
        'Clinical rule: Every unit must undergo formal ABO/Rh typing and cross-matching in the hospital lab.',
      acknowledgeCta: 'Acknowledge Handoff',
      updateStockCta: 'Adjust Demo Count',
    },
    ngo: {
      title: 'NGO & Volunteer Network Hub',
      subtitle: 'Organize district blood-awareness drives and community volunteer coverage.',
      campaignsTitle: 'Simulated Community Campaigns',
      volunteerCoverageTitle: 'District Coordination Coverage (Demo)',
      districtOutreachTitle: 'Outreach Priorities',
      createCampaignCta: 'Preview New Campaign',
      coordinatorNote:
        'All campaign figures represent simulated planning data rather than live registrations.',
    },
    admin: {
      title: 'Prototype Admin Console',
      subtitle: 'Review simulated participants, partner organizations, safety reports, and audit logs.',
      tabs: {
        users: 'Demo Users',
        orgs: 'Organizations',
        reports: 'Safety Reports',
        auditLog: 'Audit Log',
      },
      moderationNote:
        'Read-only simulated administrative log — phone numbers remain masked across all tables.',
      systemModeLabel: 'Environment: Frontend Prototype Only',
    },
  },

  requests: {
    title: 'Urgent Blood Requests',
    subtitle: 'Browse simulated requests or create a structured Bangla/English request locally.',
    newRequestTitle: 'Create Urgent Blood Request',
    newRequestSubtitle:
      'Use the simulated parser for quick Bangla/English intake or fill every field manually.',
    parserBannerTitle: 'Simulated Bangla / English Request Parser',
    parserBannerSubtitle:
      'Paste free text below. Only explicitly detected values fill in — undetected fields remain blank.',
    parserInputLabel: 'Paste Request Message',
    parserInputPlaceholder:
      'e.g. Urgent need 2 bags B+ blood at Mitford Hospital tomorrow, or জরুরি ২ ব্যাগ ও পজিটিভ রক্ত দরকার ঢাকা মেডিকেলে',
    parseButton: 'Parse Message',
    clearButton: 'Clear',
    parsedPreviewTitle: 'Extraction Summary',
    undetectedField: 'Not detected — please enter manually',
    form: {
      patientAliasLabel: 'Patient Alias or Initials',
      patientAliasPlaceholder: 'e.g. Patient R.K. (avoid full sensitive details)',
      bloodGroupLabel: 'Required Blood Group',
      unitsLabel: 'Units / Bags Needed',
      urgencyLabel: 'Urgency Level',
      hospitalLabel: 'Hospital Name',
      hospitalPlaceholder: 'e.g. Dhaka Medical College Hospital',
      districtLabel: 'District',
      requiredDateLabel: 'Required By Date',
      contactPhoneLabel: 'Attendant Contact Phone',
      contactPhonePlaceholder: '017XXXXXXXX',
      contactPhoneMaskNote: 'Shown masked (e.g. 017••••••42) in shared request feeds.',
      notesLabel: 'Ward / Additional Coordination Notes',
      notesPlaceholder: 'Ward number, gate landmark, or preferred coordination hours',
      submitButton: 'Publish Simulated Request',
      submittedNotice: 'Simulated request added to your local session view.',
    },
    listTitle: 'Simulated Active Requests',
    filters: {
      all: 'All',
      critical: 'Critical',
      open: 'Open',
      coordinating: 'Coordinating',
      fulfilled: 'Fulfilled',
    },
    detail: {
      requestId: 'Request ID',
      status: 'Status',
      unitsNeeded: 'Bags Needed',
      hospital: 'Hospital',
      district: 'District',
      requiredBy: 'Required By',
      maskedContact: 'Masked Contact',
      timeline: 'Coordination Timeline',
      openMatching: 'View Reason-Tagged Matches',
      openRelay: 'Open Relay View',
      openFallback: 'Fallback Options',
    },
  },

  matching: {
    title: 'Reason-Tagged Candidate Matching',
    subtitle: 'Transparent coordination factors without percentage match scores.',
    policyBanner:
      'Reason tags only — no percentage compatibility scores. Donor status is strictly Availability self-declared; medical screening happens only at the hospital.',
    candidatesTitle: 'Simulated Donor Candidates',
    codeNameLabel: 'Code Name',
    declaredGroupLabel: 'Declared Blood Group',
    distanceBandLabel: 'Distance Band',
    availabilityStatusLabel: 'Status',
    availabilityValue: 'Availability self-declared',
    reasonTagsLabel: 'Why Listed (Reason Tags)',
    maskedPhoneLabel: 'Masked Contact',
    notifyRelayCta: 'Request Relay Handoff (Demo)',
    relayQueuedNotice: 'Simulated relay handoff queued for this candidate.',
    noScoreNote: 'No percentage score shown by design',
    emptyState: 'No simulated candidates match the selected blood group or district.',
  },

  relay: {
    title: 'Guided Coordination Relay',
    subtitle: 'Track step-by-step handoffs between attendant, CHW, donor, and hospital desk.',
    timelineTitle: 'Request Relay Timeline',
    steps: [
      'Request Logged',
      'CHW / Coordinator Assigned',
      'Masked Donor Outreach',
      'Hospital Desk Notified',
      'Arrival & Lab Handover',
    ],
    activeRelayTitle: 'Active Relay Summary',
    chwSupportTitle: 'Community Health Worker Assistance',
    addNoteLabel: 'Add Simulated Coordination Update',
    addNotePlaceholder: 'Write a short coordination note (no full phone numbers)...',
    sendNoteButton: 'Add Timeline Note',
    escalationLink: 'Need another option? Open Fallback Pathway',
    demoRelayNotice:
      'Simulated timeline only — no live call routing, external messaging, or hospital EHR connection.',
  },

  fallback: {
    title: 'Fallback & Escalation Pathway',
    subtitle:
      'Practical next steps when nearby self-declared donors are unavailable or unresponsive.',
    whenToUse:
      'Activate fallback coordination immediately if no donor confirms within your target window or if surgery timing tightens.',
    actionsTitle: 'Recommended Fallback Pathways',
    bloodBanksCta: 'Search Blood Bank Directory',
    chwRelayCta: 'Request CHW Desk Escalation',
    hospitalDeskCta: 'Check Hospital Blood Desk Guidance',
    emergencyCardTitle: 'Emergency Support',
    emergencyLine: 'National emergency: 999',
    emergencyVerify: 'Verify local emergency numbers',
    checklistTitle: 'Attendant Readiness Checklist',
    checklist: [
      'Confirm signed hospital blood requisition slip and exact blood group.',
      'Confirm whether whole blood, packed red cells, or platelets are needed.',
      'Contact licensed blood banks directly to verify real-time stock and cross-matching.',
      'For acute emergencies, call National emergency: 999 and verify local emergency numbers.',
    ],
  },

  bloodBanks: {
    title: 'Blood Bank Directory (Simulated)',
    subtitle: 'Reference directory across districts — always confirm availability directly with the blood bank.',
    searchPlaceholder: 'Search blood bank name or area...',
    filterDistrict: 'Filter by District',
    filterBloodGroup: 'Filter by Blood Group',
    allDistricts: 'All Districts',
    allBloodGroups: 'All Blood Groups',
    directoryNotice:
      'Simulated directory entries for prototype demonstration. Always call and verify live stock, licensing, and cross-matching hours directly.',
    columns: {
      name: 'Blood Bank',
      district: 'District',
      type: 'Facility Type',
      availableGroups: 'Listed Groups (Demo)',
      hours: 'Hours',
      maskedContact: 'Masked Contact',
      status: 'Directory Note',
    },
    emptyState: 'No simulated blood bank entries match your search filters.',
  },

  notifications: {
    title: 'Notifications',
    subtitle: 'Simulated coordination updates, relay notices, and safety reminders.',
    markAllRead: 'Mark All as Read',
    unreadBadge: 'Unread',
    emptyState: 'You are caught up on all simulated notifications.',
    categories: {
      all: 'All',
      request: 'Requests',
      relay: 'Relay',
      system: 'Safety & Demo',
    },
    simulatedNote:
      'Notifications are simulated locally in the frontend. No push or external alerts are sent.',
  },

  help: {
    title: 'Help & Coordination Guide',
    subtitle: 'Guidance on using HelloCare safely during urgent coordination.',
    guidesTitle: 'Quick Reference Guides',
    guides: [
      {
        title: 'Posting a clear blood request',
        description:
          'Include exact blood group (with + or -), number of bags, hospital name, district, and urgency.',
      },
      {
        title: 'Reading reason tags safely',
        description:
          'Reason tags explain matching logic (like Same blood group or Within 3km) without misleading percentage scores.',
      },
      {
        title: 'Understanding self-declared availability',
        description:
          'Donors declare their availability themselves. Medical suitability is always verified by hospital laboratory staff.',
      },
      {
        title: 'Using fallback directories early',
        description:
          'Do not wait passively on a single lead — check hospital blood desks and licensed blood banks in parallel.',
      },
    ],
    emergencySectionTitle: 'Emergency Numbers & Verification',
    emergencyLine: 'National emergency: 999',
    emergencyVerify: 'Verify local emergency numbers',
    faqLink: 'Read Frequently Asked Questions',
    contactLink: 'Send Prototype Feedback',
  },

  settings: {
    title: 'Workspace Settings',
    subtitle: 'Manage language, appearance, demo profile, and local browser session.',
    languageSection: {
      title: 'Language Preference',
      description: 'Switch the interface between English and Bangla (saved in localStorage).',
      enLabel: 'English (Default)',
      bnLabel: 'বাংলা (Bangla)',
    },
    themeSection: {
      title: 'Appearance Theme',
      description: 'Choose Light glass surface (default) or Dark midnight glass mode.',
      lightLabel: 'Light Mode',
      darkLabel: 'Dark Mode',
    },
    roleSection: {
      title: 'Demo Role & Display Name',
      description: 'Update how your local demo session appears across workspaces.',
      displayNameLabel: 'Display Name',
      roleLabel: 'Demo Role',
      saveButton: 'Save Local Profile',
      savedMessage: 'Local demo session updated.',
    },
    privacySection: {
      title: 'Privacy Defaults',
      maskedPhoneNotice:
        'All phone previews stay masked (017••••••42) across coordination interfaces.',
    },
    sessionSection: {
      title: 'Local Demo Session Data',
      description: 'Clear the locally stored demo session from this browser.',
      clearButton: 'Clear Demo Session',
      clearedMessage: 'Demo session cleared from localStorage.',
    },
  },

  common: {
    appName: 'HelloCare',
    tagline: 'Care Today. Healthier Tomorrow.',
    banglaHeroLine: 'জরুরি সময়ে, পাশে আছি।',
    simulatedBadge: 'Simulated Demo',
    availabilitySelfDeclared: 'Availability self-declared',
    sampleTestimonialLabel: 'Sample — to be replaced after user interviews',
    nationalEmergency: 'National emergency: 999',
    verifyEmergencyNumbers: 'Verify local emergency numbers',
    districtsLabel: 'District',
    selectDistrict: 'Select district',
    selectBloodGroup: 'Select blood group',
    buttons: {
      submit: 'Submit',
      cancel: 'Cancel',
      save: 'Save',
      edit: 'Edit',
      delete: 'Delete',
      back: 'Back',
      next: 'Next',
      close: 'Close',
      confirm: 'Confirm',
      search: 'Search',
      filter: 'Filter',
      reset: 'Reset',
      viewDetails: 'View Details',
      viewAll: 'View All',
      copy: 'Copy',
      copied: 'Copied',
      apply: 'Apply',
      continue: 'Continue',
      getStarted: 'Get Started',
      learnMore: 'Learn More',
    },
    labels: {
      loading: 'Loading...',
      empty: 'No items available',
      error: 'Something needs attention',
      success: 'Done',
      warning: 'Please note',
      info: 'Information',
      optional: 'Optional',
      required: 'Required',
      district: 'District',
      bloodGroup: 'Blood Group',
      units: 'Units',
      bags: 'Bags',
      hospital: 'Hospital',
      date: 'Date',
      time: 'Time',
      phone: 'Phone',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      name: 'Name',
      role: 'Role',
      status: 'Status',
      urgency: 'Urgency',
      notes: 'Notes',
      distance: 'Distance Band',
      codeName: 'Code Name',
      reasonTags: 'Reason Tags',
      demoOnly: 'Simulated Demo Only',
    },
    status: {
      open: 'Open',
      coordinating: 'Coordinating',
      matched: 'Candidates Listed',
      inRelay: 'In Relay',
      fulfilled: 'Handover Confirmed',
      closed: 'Closed',
      pending: 'Pending',
      verified: 'Desk Verified',
      available: 'Available now',
      standby: 'On standby',
      unavailable: 'Currently unavailable',
      active: 'Active',
      paused: 'Paused',
      escalated: 'Escalated to Fallback',
    },
    urgencyLevels: {
      critical: 'Critical (Immediate)',
      urgent: 'Urgent (Today)',
      standard: 'Scheduled / Planned',
    },
    bloodGroups: {
      'A+': 'A+',
      'A-': 'A-',
      'B+': 'B+',
      'B-': 'B-',
      'AB+': 'AB+',
      'AB-': 'AB-',
      'O+': 'O+',
      'O-': 'O-',
    },
    districts: {
      placeholder: 'Select a district (64 districts)',
      all: 'All 64 Districts',
    },
    validation: {
      required: 'This field is required.',
      phoneInvalid: 'Enter a valid 11-digit Bangladesh number in 01XXXXXXXXX format.',
      passwordMin: 'Password must be at least 8 characters long.',
      passwordMismatch: 'Passwords do not match.',
      emailInvalid: 'Enter a valid email address.',
      nameMin: 'Please enter at least 2 characters.',
      roleRequired: 'Please select a coordination role.',
      bloodGroupRequired: 'Please select a valid blood group (A+, A-, B+, B-, AB+, AB-, O+, O-).',
      districtRequired: 'Please select a district.',
      unitsRange: 'Units needed must be between 1 and 10 bags.',
      hospitalMin: 'Please enter the hospital name (at least 3 characters).',
      urgencyRequired: 'Please select an urgency level.',
      dateRequired: 'Please provide the required date.',
      consentRequired: 'Please confirm this acknowledgement to continue.',
      messageMin: 'Please enter at least 10 characters.',
    },
  },
} as const;

type DeepString<T> = T extends string
  ? string
  : T extends number
  ? number
  : T extends boolean
  ? boolean
  : T extends readonly (infer U)[]
  ? readonly DeepString<U>[]
  : T extends object
  ? { readonly [K in keyof T]: DeepString<T[K]> }
  : T;

export type Dictionary = DeepString<typeof en>;
export { en };
export default en;
