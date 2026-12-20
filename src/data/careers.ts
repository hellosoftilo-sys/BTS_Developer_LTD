export type DepartmentKey =
  | "all"
  | "engineering"
  | "architecture"
  | "sales-marketing"
  | "operations";

export interface DepartmentOption {
  key: DepartmentKey;
  labelEn: string;
  labelBn: string;
}

export interface JobOpening {
  id: string;
  department: Exclude<DepartmentKey, "all">;
  departmentLabelEn: string;
  departmentLabelBn: string;
  titleEn: string;
  titleBn: string;
  employmentTypeEn: string;
  employmentTypeBn: string;
  locationEn: string;
  locationBn: string;
  experienceEn: string;
  experienceBn: string;
  summaryEn: string;
  summaryBn: string;
  responsibilitiesEn: string[];
  responsibilitiesBn: string[];
  requirementsEn: string[];
  requirementsBn: string[];
}

export interface CulturePillar {
  id: string;
  iconName: "building" | "shield" | "trending" | "handshake";
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
}

export interface HiringStep {
  stepEn: string;
  stepBn: string;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
}

export const DEPARTMENTS: DepartmentOption[] = [
  { key: "all", labelEn: "All", labelBn: "সকল বিভাগ" },
  { key: "engineering", labelEn: "Engineering", labelBn: "ইঞ্জিনিয়ারিং" },
  { key: "architecture", labelEn: "Architecture", labelBn: "আর্কিটেকচার" },
  {
    key: "sales-marketing",
    labelEn: "Sales & Marketing",
    labelBn: "সেলস ও মার্কেটিং",
  },
  { key: "operations", labelEn: "Operations", labelBn: "অপারেশনস" },
];

export const CULTURE_PILLARS: CulturePillar[] = [
  {
    id: "legacy",
    iconName: "building",
    titleEn: "19+ Years of Legacy",
    titleBn: "১৯+ বছরের ঐতিহ্য ও আস্থা",
    descEn:
      "Established in Feni since 2007, trusted across landmark residential and commercial developments.",
    descBn:
      "২০০৭ সাল থেকে ফেনীতে প্রতিষ্ঠিত, আবাসিক ও বাণিজ্যিক স্থাপনায় দীর্ঘদিনের আস্থার প্রতীক।",
  },
  {
    id: "engineering",
    iconName: "shield",
    titleEn: "Engineering Excellence",
    titleBn: "প্রকৌশলগত উৎকর্ষতা",
    descEn:
      "Modern RCC standards, earthquake-resilient architecture, and disciplined hands-on site leadership.",
    descBn:
      "আধুনিক আরসিসি মানদণ্ড, ভূমিকম্প-সহনীয় নকশা এবং দক্ষ সাইট তত্ত্বাবধানে কাজ করার সুযোগ।",
  },
  {
    id: "growth",
    iconName: "trending",
    titleEn: "Career Growth & Mentorship",
    titleBn: "ক্যারিয়ার উন্নয়ন ও মেন্টরশিপ",
    descEn:
      "Structured progression from junior engineer or executive to senior project leadership.",
    descBn:
      "জুনিয়র ইঞ্জিনিয়ার বা এক্সিকিউটিভ থেকে প্রজেক্ট লিড হিসেবে গড়ে ওঠার সুশৃঙ্খল সুযোগ।",
  },
  {
    id: "culture",
    iconName: "handshake",
    titleEn: "Transparent & Ethical Culture",
    titleBn: "স্বচ্ছ ও নৈতিক কর্মপরিবেশ",
    descEn:
      "On-time compensation, safe work environments, and respectful, collaborative project teams.",
    descBn:
      "সময়মতো বেতন-ভাতা, নিরাপদ কর্মক্ষেত্র এবং পারস্পরিক শ্রদ্ধাশীল টিমওয়ার্ক।",
  },
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "site-civil-engineer",
    department: "engineering",
    departmentLabelEn: "Engineering",
    departmentLabelBn: "ইঞ্জিনিয়ারিং",
    titleEn: "Site Civil Engineer",
    titleBn: "সাইট সিভিল ইঞ্জিনিয়ার",
    employmentTypeEn: "Full-time",
    employmentTypeBn: "ফুল-টাইম",
    locationEn: "Feni, Bangladesh",
    locationBn: "ফেনী, বাংলাদেশ",
    experienceEn: "2–4 Years Exp",
    experienceBn: "২–৪ বছরের অভিজ্ঞতা",
    summaryEn:
      "Lead day-to-day structural execution, rebar & concrete quality checks, and contractor coordination across multi-story residential sites in Feni.",
    summaryBn:
      "ফেনীতে বহুতল আবাসিক প্রকল্পের দৈনন্দিন নির্মাণ কাজ, রড ও কংক্রিটের মান যাচাই এবং ঠিকাদার সমন্বয় পরিচালনা করা।",
    responsibilitiesEn: [
      "Supervise piling, RCC casting, masonry, and finishing works strictly as per structural drawings and BNBC standards.",
      "Verify reinforcement detailing, bar bending schedules, concrete slump/cube testing, and curing schedules.",
      "Prepare daily site progress reports, material requisitions, and coordinate closely with the Project Manager.",
      "Enforce on-site safety protocols and quality assurance checklists for subcontractors and labor teams.",
    ],
    responsibilitiesBn: [
      "স্ট্রাকচারাল ড্রয়িং এবং বিএনবিসি মানদণ্ড অনুযায়ী পাইলিং, আরসিসি ঢালাই, গাঁথুনি ও ফিনিশিং কাজ তদারকি করা।",
      "রড বাইন্ডিং, বিবিএস (BBS), কংক্রিট স্লাম্প/কিউব টেস্ট এবং কিউরিং সময়সূচি যাচাই করা।",
      "দৈনিক কাজের অগ্রগতি প্রতিবেদন, মালামালের চাহিদাপত্র তৈরি এবং প্রজেক্ট ম্যানেজারের সাথে সমন্বয় করা।",
      "সাইটে নিরাপত্তা বিধি ও গুণগত মান যাচাইয়ের চেকলিস্ট কঠোরভাবে অনুসরণ নিশ্চিত করা।",
    ],
    requirementsEn: [
      "B.Sc. in Civil Engineering (or Diploma in Civil Engineering with strong multi-story site experience).",
      "2–4 years of hands-on residential or commercial building construction supervision experience.",
      "Proficiency in reading architectural & structural drawings, AutoCAD, and MS Excel.",
      "Strong leadership, problem-solving mindset, and willingness to be stationed at Feni project sites.",
    ],
    requirementsBn: [
      "সিভিল ইঞ্জিনিয়ারিংয়ে বি.এসসি (অথবা বহুতল ভবন নির্মাণে বাস্তব অভিজ্ঞতাসম্পন্ন ডিপ্লোমা)।",
      "আবাসিক বা বাণিজ্যিক ভবন নির্মাণে ২–৪ বছরের সরাসরি সাইট তদারকির অভিজ্ঞতা।",
      "আর্কিটেকচারাল ও স্ট্রাকচারাল ড্রয়িং পড়া, অটোক্যাড এবং এমএস এক্সেলে দক্ষতা।",
      "নেতৃত্বের গুণাবলি, সমস্যা সমাধানের দক্ষতা এবং ফেনীর প্রকল্প সাইটে কাজ করার মানসিকতা।",
    ],
  },
  {
    id: "junior-architect",
    department: "architecture",
    departmentLabelEn: "Architecture",
    departmentLabelBn: "আর্কিটেকচার",
    titleEn: "Junior Architect (AutoCAD & 3D)",
    titleBn: "জুনিয়র আর্কিটেক্ট (অটোক্যাড ও থ্রিডি)",
    employmentTypeEn: "Full-time",
    employmentTypeBn: "ফুল-টাইম",
    locationEn: "Feni, Bangladesh",
    locationBn: "ফেনী, বাংলাদেশ",
    experienceEn: "1–3 Years Exp",
    experienceBn: "১–৩ বছরের অভিজ্ঞতা",
    summaryEn:
      "Translate client requirements and modern space-planning principles into functional floor plans, working drawings, and photorealistic 3D visualizations.",
    summaryBn:
      "আধুনিক স্পেস-প্ল্যানিং নীতিমালা অনুসরণ করে ফ্লোর প্ল্যান, ওয়ার্কিং ড্রয়িং এবং বাস্তবসম্মত থ্রিডি ভিজ্যুয়ালাইজেশন তৈরি করা।",
    responsibilitiesEn: [
      "Develop conceptual layouts, municipal submission drawings, and detailed architectural working drawings.",
      "Create exterior facades and interior 3D renders using SketchUp, 3ds Max / V-Ray, or Lumion.",
      "Coordinate with structural and MEP engineers to ensure clash-free, buildable apartment layouts.",
      "Conduct periodic site visits to verify architectural finishes, facade proportions, and material samples.",
    ],
    responsibilitiesBn: [
      "কনসেপচুয়াল লেআউট, পৌরসভা অনুমোদনের ড্রয়িং এবং বিস্তারিত আর্কিটেকচারাল ওয়ার্কিং ড্রয়িং তৈরি করা।",
      "স্কেচআপ, থ্রিডিএস ম্যাক্স / ভি-রে বা লুমিয়নের মাধ্যমে এক্সটেরিয়র ও ইন্টেরিয়র থ্রিডি রেন্ডার তৈরি করা।",
      "স্ট্রাকচারাল ও এমইপি ইঞ্জিনিয়ারদের সাথে সমন্বয় করে ত্রুটিমুক্ত অ্যাপার্টমেন্ট লেআউট নিশ্চিত করা।",
      "নির্মাণাধীন সাইট পরিদর্শন করে ফিনিশিং ও ম্যাটেরিয়ালের মান যাচাই করা।",
    ],
    requirementsEn: [
      "B.Arch from a recognized university.",
      "1–3 years of experience in residential or mixed-use architectural design and visualization.",
      "Strong command of AutoCAD, SketchUp/3ds Max, Lumion/V-Ray, and Adobe Photoshop.",
      "Portfolio demonstrating space efficiency, natural ventilation, and clean facade aesthetics.",
    ],
    requirementsBn: [
      "স্বীকৃত বিশ্ববিদ্যালয় থেকে বি.আর্ক (B.Arch) ডিগ্রি।",
      "আবাসিক বা কমার্শিয়াল আর্কিটেকচারাল ডিজাইন ও ভিজ্যুয়ালাইজেশনে ১–৩ বছরের অভিজ্ঞতা।",
      "অটোক্যাড, স্কেচআপ/থ্রিডিএস ম্যাক্স, লুমিয়ন/ভি-রে এবং অ্যাডোবি ফটোশপে দক্ষতা।",
      "কার্যকর স্পেস প্ল্যানিং ও আধুনিক ফ্যাসাদ ডিজাইনের পোর্টফোলিও।",
    ],
  },
  {
    id: "real-estate-sales-executive",
    department: "sales-marketing",
    departmentLabelEn: "Sales & Marketing",
    departmentLabelBn: "সেলস ও মার্কেটিং",
    titleEn: "Real Estate Sales & Client Executive",
    titleBn: "রিয়েল এস্টেট সেলস ও ক্লায়েন্ট এক্সিকিউটিভ",
    employmentTypeEn: "Full-time",
    employmentTypeBn: "ফুল-টাইম",
    locationEn: "Feni, Bangladesh",
    locationBn: "ফেনী, বাংলাদেশ",
    experienceEn: "1–3 Years Exp",
    experienceBn: "১–৩ বছরের অভিজ্ঞতা",
    summaryEn:
      "Guide prospective homeowners and investors through BTS Developer's LTD projects, conduct site visits, and build long-term client trust.",
    summaryBn:
      "সম্ভাব্য ক্রেতা ও বিনিয়োগকারীদের বিটিএস ডেভেলপারস লিমিটেডের প্রকল্পসমূহ উপস্থাপন করা, সাইট ভিজিট পরিচালনা এবং দীর্ঘমেয়াদী আস্থা তৈরি করা।",
    responsibilitiesEn: [
      "Respond to client inquiries, present project floor plans and specifications, and arrange guided site visits.",
      "Build and maintain a healthy pipeline of apartment buyers and landowner leads in Feni and expatriate communities.",
      "Coordinate booking documentation, payment schedules, and handover milestones with the accounts and legal teams.",
      "Support local marketing campaigns, property fairs, and digital lead follow-ups.",
    ],
    responsibilitiesBn: [
      "ক্লায়েন্টদের প্রশ্নের উত্তর দেওয়া, ফ্লোর প্ল্যান ও স্পেসিফিকেশন উপস্থাপন এবং সাইট ভিজিট পরিচালনা করা।",
      "ফেনী ও প্রবাসী ক্রেতাদের সাথে সুসম্পর্ক বজায় রাখা এবং নতুন সেলস লিড তৈরি করা।",
      "বুকিং ডকুমেন্টেশন, পেমেন্ট শিডিউল ও হ্যান্ডওভার প্রক্রিয়ায় অ্যাকাউন্টস ও লিগ্যাল টিমের সাথে সমন্বয় করা।",
      "স্থানীয় মার্কেটিং ক্যাম্পেইন, প্রপার্টি ফেয়ার এবং ডিজিটাল লিড ফলো-আপে সহায়তা করা।",
    ],
    requirementsEn: [
      "Bachelor's degree in Business, Marketing, or a related discipline.",
      "1–3 years of experience in real estate sales, banking, or consultative client advisory.",
      "Excellent communication skills in both Bangla and English, with a customer-first attitude.",
      "Strong negotiation skills, integrity, and familiarity with Feni's real estate landscape.",
    ],
    requirementsBn: [
      "ব্যবসায় প্রশাসন, মার্কেটিং বা সংশ্লিষ্ট বিষয়ে স্নাতক ডিগ্রি।",
      "রিয়েল এস্টেট সেলস, ব্যাংকিং বা ক্লায়েন্ট সার্ভিসে ১–৩ বছরের অভিজ্ঞতা।",
      "বাংলা ও ইংরেজিতে সাবলীল যোগাযোগ দক্ষতা এবং গ্রাহক-বান্ধব মানসিকতা।",
      "আলোচনার দক্ষতা, সততা এবং ফেনীর রিয়েল এস্টেট বাজার সম্পর্কে ধারণা।",
    ],
  },
  {
    id: "project-quantity-surveyor",
    department: "operations",
    departmentLabelEn: "Operations",
    departmentLabelBn: "অপারেশনস",
    titleEn: "Project Quantity Surveyor (QS)",
    titleBn: "প্রজেক্ট কোয়ান্টিটি সার্ভেয়ার (QS)",
    employmentTypeEn: "Full-time",
    employmentTypeBn: "ফুল-টাইম",
    locationEn: "Feni, Bangladesh",
    locationBn: "ফেনী, বাংলাদেশ",
    experienceEn: "3–5 Years Exp",
    experienceBn: "৩–৫ বছরের অভিজ্ঞতা",
    summaryEn:
      "Manage cost estimation, BOQ preparation, contractor billing verification, and material reconciliation to ensure transparent project budgets.",
    summaryBn:
      "প্রকল্পের বাজেট স্বচ্ছ রাখতে ব্যয় প্রাক্কলন, বিওকিউ (BOQ) প্রণয়ন, ঠিকাদারের বিল যাচাই এবং মালামালের হিসাব পরিচালনা করা।",
    responsibilitiesEn: [
      "Prepare accurate Bills of Quantities (BOQ), material take-offs, and project cost estimates from working drawings.",
      "Verify contractor interim payment certificates (IPCs), subcontractor bills, and variation orders.",
      "Track material consumption against budgets (steel, cement, aggregates, finishing items) to minimize wastage.",
      "Assist procurement in vendor rate analysis, comparative statements, and contract documentation.",
    ],
    responsibilitiesBn: [
      "ওয়ার্কিং ড্রয়িং অনুযায়ী নির্ভুল বিওকিউ (BOQ), মালামালের পরিমাণ নির্ণয় এবং প্রকল্প ব্যয়ের প্রাক্কলন তৈরি করা।",
      "ঠিকাদার ও সাব-কন্ট্রাক্টরদের চলমান বিল (IPC) এবং অতিরিক্ত কাজের হিসাব যাচাই করা।",
      "অপচয় রোধে বাজেটের সাথে রড, সিমেন্ট, বালু-পাথর ও ফিনিশিং সামগ্রীর ব্যবহার মিলিয়ে দেখা।",
      "ক্রয় বিভাগে ভেন্ডর দর যাচাই, তুলনামূলক বিবরণী এবং চুক্তিপত্র তৈরিতে সহায়তা করা।",
    ],
    requirementsEn: [
      "B.Sc. or Diploma in Civil Engineering.",
      "3–5 years of dedicated Quantity Surveying & Cost Estimation experience in building construction.",
      "Advanced proficiency in MS Excel, AutoCAD quantity take-offs, and BOQ preparation.",
      "High attention to detail, analytical rigor, and strong ethical accountability.",
    ],
    requirementsBn: [
      "সিভিল ইঞ্জিনিয়ারিংয়ে বি.এসসি অথবা ডিপ্লোমা।",
      "ভবন নির্মাণ প্রকল্পে কোয়ান্টিটি সার্ভেইং ও কস্ট এস্টিমেশনে ৩–৫ বছরের অভিজ্ঞতা।",
      "এমএস এক্সেল, অটোক্যাড এবং বিওকিউ প্রণয়নে উচ্চতর দক্ষতা।",
      "সূক্ষ্ম বিশ্লেষণ ক্ষমতা, নির্ভুলতা এবং পেশাগত সততা।",
    ],
  },
];

export const HIRING_STEPS: HiringStep[] = [
  {
    stepEn: "01",
    stepBn: "০১",
    titleEn: "Application Review",
    titleBn: "আবেদন পর্যালোচনা",
    descEn:
      "Our HR & Engineering leads review your CV, experience, and role fit within 3–5 business days.",
    descBn:
      "আমাদের এইচআর ও ইঞ্জিনিয়ারিং টিম ৩–৫ কর্মদিবসের মধ্যে আপনার সিভি ও অভিজ্ঞতা পর্যালোচনা করে।",
  },
  {
    stepEn: "02",
    stepBn: "০২",
    titleEn: "Technical / Portfolio Screening",
    titleBn: "টেকনিক্যাল / পোর্টফোলিও যাচাই",
    descEn:
      "A brief phone or technical assessment covering domain fundamentals and past project work.",
    descBn:
      "পূর্ববর্তী কাজের অভিজ্ঞতা ও কারিগরি দক্ষতা নিয়ে সংক্ষিপ্ত ফোনালাপ বা মূল্যায়ন।",
  },
  {
    stepEn: "03",
    stepBn: "০৩",
    titleEn: "In-Person Interview (Feni HQ)",
    titleBn: "সরাসরি সাক্ষাৎকার (ফেনী প্রধান কার্যালয়)",
    descEn:
      "Meet our project leadership at our Feni head office to align on expectations and site culture.",
    descBn:
      "ফেনী প্রধান কার্যালয়ে প্রজেক্ট লিডারশিপের সাথে সরাসরি সাক্ষাৎ ও কর্মপরিবেশ নিয়ে আলোচনা।",
  },
  {
    stepEn: "04",
    stepBn: "০৪",
    titleEn: "Offer & Onboarding",
    titleBn: "অফার ও যোগদান",
    descEn:
      "Receive a transparent offer letter and structured onboarding into your project team.",
    descBn:
      "স্বচ্ছ অফার লেটার এবং সুশৃঙ্খল অনবোর্ডিংয়ের মাধ্যমে আপনার প্রজেক্ট টিমে যোগদান।",
  },
];
