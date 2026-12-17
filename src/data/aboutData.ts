export interface OwnerProfile {
  nameEn: string;
  nameBn: string;
  roleEn: string;
  roleBn: string;
  image: string;
  quoteEn: string;
  quoteBn: string;
  bioEn: string;
  bioBn: string;
}

export interface EngineerProfile {
  nameEn: string;
  nameBn: string;
  roleEn: string;
  roleBn: string;
  qualificationEn: string;
  qualificationBn: string;
  image: string;
}

export interface AboutStat {
  valueEn: string;
  valueBn: string;
  labelEn: string;
  labelBn: string;
}

export interface BilingualPillar {
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
}

export interface AboutData {
  hero: {
    homeLabelEn: string;
    homeLabelBn: string;
    currentLabelEn: string;
    currentLabelBn: string;
    eyebrowEn: string;
    eyebrowBn: string;
    titleEn: string;
    titleBn: string;
    subtitleEn: string;
    subtitleBn: string;
  };
  story: {
    eyebrowEn: string;
    eyebrowBn: string;
    headingEn: string;
    headingBn: string;
    paragraphsEn: string[];
    paragraphsBn: string[];
    image: string;
    imageAltEn: string;
    imageAltBn: string;
    captionEn: string;
    captionBn: string;
  };
  stats: AboutStat[];
  ownerSection: {
    eyebrowEn: string;
    eyebrowBn: string;
    headingEn: string;
    headingBn: string;
  };
  owner: OwnerProfile;
  mission: {
    eyebrowEn: string;
    eyebrowBn: string;
    titleEn: string;
    titleBn: string;
    textEn: string;
    textBn: string;
  };
  vision: {
    eyebrowEn: string;
    eyebrowBn: string;
    titleEn: string;
    titleBn: string;
    textEn: string;
    textBn: string;
  };
  coreValuesSection: {
    eyebrowEn: string;
    eyebrowBn: string;
    headingEn: string;
    headingBn: string;
    subEn: string;
    subBn: string;
  };
  coreValues: BilingualPillar[];
  qualitySection: {
    eyebrowEn: string;
    eyebrowBn: string;
    headingEn: string;
    headingBn: string;
    subEn: string;
    subBn: string;
  };
  qualityStandards: BilingualPillar[];
  engineersSection: {
    eyebrowEn: string;
    eyebrowBn: string;
    headingEn: string;
    headingBn: string;
    subEn: string;
    subBn: string;
  };
  engineers: EngineerProfile[];
  cta: {
    eyebrowEn: string;
    eyebrowBn: string;
    headingEn: string;
    headingBn: string;
    subEn: string;
    subBn: string;
    primaryBtnEn: string;
    primaryBtnBn: string;
    secondaryBtnEn: string;
    secondaryBtnBn: string;
  };
}

export const aboutData: AboutData = {
  hero: {
    homeLabelEn: "Home",
    homeLabelBn: "হোম",
    currentLabelEn: "About Us",
    currentLabelBn: "আমাদের সম্পর্কে",
    eyebrowEn: "BTS DEVELOPER'S LTD · ZENKI DEVELOPER LIMITED GROUP",
    eyebrowBn: "বিটিএস ডেভেলপারস লিমিটেড · জেনকি ডেভেলপার লিমিটেড গ্রুপ",
    titleEn: "Engineering Trust, Crafting Landmarks.",
    titleBn: "আস্থার ভিত্তি, আগামীর আধুনিক স্থাপত্য।",
    subtitleEn:
      "A premier real estate and construction enterprise dedicated to earthquake-resilient architecture, transparent dealings, and enduring urban living across Bangladesh.",
    subtitleBn:
      "ভূমিকম্প-সহনশীল স্থাপত্য, শতভাগ স্বচ্ছ লেনদেন এবং বাংলাদেশে টেকসই আধুনিক নগর জীবন নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ একটি শীর্ষস্থানীয় রিয়েল এস্টেট ও নির্মাণ প্রতিষ্ঠান।",
  },
  story: {
    eyebrowEn: "WHO WE ARE",
    eyebrowBn: "আমাদের পরিচিতি",
    headingEn: "Built on Structural Integrity & Generational Value.",
    headingBn: "দৃঢ় কাঠামো ও দীর্ঘমেয়াদী মূল্যের ওপর প্রতিষ্ঠিত।",
    paragraphsEn: [
      "BTS Developer's LTD, a flagship concern of Zenki Developer Limited Group, was established with a clear purpose: to raise the benchmark of residential and commercial real estate development in Bangladesh. Every structure we envision balances timeless architectural aesthetics with rigorous geotechnical and structural engineering.",
      "From prime urban apartments to high-capacity commercial towers and planned land estates, we partner closely with homeowners, corporate investors, and landowners. Our process prioritizes legal clarity, certified materials, and disciplined execution so every handover becomes a lasting legacy.",
    ],
    paragraphsBn: [
      "জেনকি ডেভেলপার লিমিটেড গ্রুপের অন্যতম প্রধান প্রতিষ্ঠান বিটিএস ডেভেলপারস লিমিটেড একটি সুস্পষ্ট লক্ষ্য নিয়ে যাত্রা শুরু করেছে—বাংলাদেশের আবাসিক ও বাণিজ্যিক রিয়েল এস্টেট খাতে মান ও আস্থার নতুন মানদণ্ড স্থাপন করা। আমাদের প্রতিটি প্রকল্পে নান্দনিক স্থাপত্যশৈলীর সাথে নিখুঁত ভূ-তাত্ত্বিক ও স্ট্রাকচারাল ইঞ্জিনিয়ারিংয়ের সমন্বয় ঘটে।",
      "আধুনিক আবাসিক ফ্ল্যাট থেকে শুরু করে বহুতল বাণিজ্যিক টাওয়ার ও সুপরিকল্পিত আবাসন প্রকল্পে আমরা ক্রেতা, বিনিয়োগকারী ও জমির মালিকদের সাথে নিবিড়ভাবে কাজ করি। স্বচ্ছ আইনি প্রক্রিয়া, পরীক্ষিত নির্মাণসামগ্রী এবং নির্ধারিত সময়ে হস্তান্তরের মাধ্যমে আমরা প্রতিটি স্থাপনাকে প্রজন্মের সম্পদে রূপান্তর করি।",
    ],
    image: "/flagship-tower.jpg",
    imageAltEn: "BTS Developer's LTD Flagship Architectural Tower",
    imageAltBn: "বিটিএস ডেভেলপারস লিমিটেডের ফ্ল্যাগশিপ স্থাপত্য টাওয়ার",
    captionEn: "Zenki Tower · Flagship Engineering Standard",
    captionBn: "জেনকি টাওয়ার · ফ্ল্যাগশিপ প্রকৌশল মানদণ্ড",
  },
  stats: [
    {
      valueEn: "15+ Years",
      valueBn: "১৫+ বছর",
      labelEn: "Years of Vision",
      labelBn: "দীর্ঘমেয়াদী অভিজ্ঞতা ও দৃষ্টিভঙ্গি",
    },
    {
      valueEn: "12+ Projects",
      valueBn: "১২+ প্রকল্প",
      labelEn: "Projects in Pipeline",
      labelBn: "চলমান ও আসন্ন প্রকল্প",
    },
    {
      valueEn: "100% BNBC",
      valueBn: "১০০% বিএনবিসি",
      labelEn: "Quality & Seismic Checks",
      labelBn: "মান ও ভূমিকম্প নিরাপত্তা যাচাই",
    },
    {
      valueEn: "On-Time",
      valueBn: "সময়মতো",
      labelEn: "Client Commitment",
      labelBn: "প্রতিশ্রুত প্রকল্প হস্তান্তর",
    },
  ],
  ownerSection: {
    eyebrowEn: "LEADERSHIP SPOTLIGHT",
    eyebrowBn: "নেতৃত্বের বার্তা",
    headingEn: "Message from the Managing Director",
    headingBn: "ব্যবস্থাপনা পরিচালকের বার্তা",
  },
  owner: {
    nameEn: "Md. Tariqul Islam",
    nameBn: "মো. তরিকুল ইসলাম",
    roleEn: "Managing Director, BTS Developer's LTD",
    roleBn: "ব্যবস্থাপনা পরিচালক, বিটিএস ডেভেলপারস লিমিটেড",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85",
    quoteEn:
      "A home or commercial landmark is more than concrete and steel—it is a lifelong promise of safety, dignity, and enduring value for every family and landowner who places their trust in us.",
    quoteBn:
      "একটি বাড়ি বা বাণিজ্যিক স্থাপনা কেবল ইট-সিমেন্টের কাঠামো নয়; এটি প্রতিটি পরিবার ও জমির মালিকের আস্থা, নিরাপত্তা ও ভবিষ্যৎ প্রজন্মের সম্মানের প্রতি আমাদের আজীবন অঙ্গীকার।",
    bioEn:
      "At BTS Developer's LTD, we never compromise on structural safety, material grade, or legal transparency. Whether you are acquiring a residence for your family or entrusting us with your ancestral land for joint development, our engineering and advisory teams stand committed to delivering excellence on schedule.",
    bioBn:
      "বিটিএস ডেভেলপারস লিমিটেডে আমরা কাঠামোগত নিরাপত্তা, নির্মাণসামগ্রীর মান কিংবা আইনি স্বচ্ছতার ক্ষেত্রে কোনো আপস করি না। আপনি পরিবারের জন্য একটি নিরাপদ আবাস খুঁজুন বা যৌথ উদ্যোগে জমি উন্নয়নের সিদ্ধান্ত নিন, আমাদের দক্ষ প্রকৌশলী ও উপদেষ্টা দল নির্ধারিত সময়ে সেরা মান উপহার দিতে প্রতিশ্রুতিবদ্ধ।",
  },
  mission: {
    eyebrowEn: "OUR MISSION",
    eyebrowBn: "আমাদের উদ্দেশ্য",
    titleEn: "Delivering Safe, Transparent & Timeless Spaces",
    titleBn: "নিরাপদ, স্বচ্ছ ও কালজয়ী স্থাপনা নির্মাণ",
    textEn:
      "To design and construct BNBC-compliant residential and commercial developments using certified materials, modern engineering practices, and complete legal and financial transparency—ensuring every project is handed over on time.",
    textBn:
      "বিএনবিসি (BNBC) নীতিমালা অনুসরণ করে পরীক্ষিত নির্মাণসামগ্রী, আধুনিক প্রকৌশল প্রযুক্তি এবং শতভাগ আইনি ও আর্থিক স্বচ্ছতার সাথে আবাসিক ও বাণিজ্যিক প্রকল্প নির্মাণ এবং নির্ধারিত সময়ে হস্তান্তর নিশ্চিত করা।",
  },
  vision: {
    eyebrowEn: "OUR VISION",
    eyebrowBn: "আমাদের লক্ষ্য",
    titleEn: "Redefining Bangladesh's Urban Skyline",
    titleBn: "বাংলাদেশের নগর স্থাপত্যে নতুন দিগন্ত",
    textEn:
      "To become Bangladesh's most trusted real estate group by pioneering earthquake-resilient, sustainable, and globally inspired architecture that elevates everyday urban living for generations.",
    textBn:
      "ভূমিকম্প-সহনশীল, পরিবেশবান্ধব ও বিশ্বমানের স্থাপত্যশৈলীর মাধ্যমে বাংলাদেশের সবচেয়ে নির্ভরযোগ্য রিয়েল এস্টেট গ্রুপ হিসেবে প্রতিষ্ঠিত হওয়া, যা প্রজন্মের পর প্রজন্ম মানুষের জীবনযাত্রার মান উন্নত করবে।",
  },
  coreValuesSection: {
    eyebrowEn: "CORE PILLARS",
    eyebrowBn: "আমাদের মূলনীতি",
    headingEn: "The Principles That Guide Every Brick",
    headingBn: "যে মূলনীতিতে গড়ে ওঠে প্রতিটি স্থাপনা",
    subEn:
      "Four non-negotiable commitments that define how we engineer, communicate, and deliver.",
    subBn:
      "চারটি অবিচল অঙ্গীকার যা আমাদের প্রকৌশল, যোগাযোগ এবং প্রকল্প হস্তান্তরের মান নির্ধারণ করে।",
  },
  coreValues: [
    {
      titleEn: "Structural Safety",
      titleBn: "কাঠামোগত নিরাপত্তা",
      descEn:
        "Every foundation and frame is engineered with deep soil testing, seismic resilience, and strict load-factor verification.",
      descBn:
        "প্রতিটি ভবনের ভিত্তি ও কাঠামো গভীর মাটি পরীক্ষা, ভূমিকম্প-সহনশীল নকশা এবং কঠোর ভারবহন মান যাচাইয়ের মাধ্যমে নির্মিত হয়।",
    },
    {
      titleEn: "Architectural Excellence",
      titleBn: "স্থাপত্যিক উৎকর্ষ",
      descEn:
        "Functional floorplates, abundant natural light, cross-ventilation, and refined facades inspired by global landmarks.",
      descBn:
        "কার্যকর ফ্লোর প্ল্যান, পর্যাপ্ত প্রাকৃতিক আলো-বাতাস এবং বিশ্বমানের স্থাপত্য থেকে অনুপ্রাণিত নান্দনিক বহিরাবরণ।",
    },
    {
      titleEn: "On-Time Handover",
      titleBn: "নির্ধারিত সময়ে হস্তান্তর",
      descEn:
        "Disciplined milestone tracking and dedicated site supervision ensure keys are delivered strictly on schedule.",
      descBn:
        "সুশৃঙ্খল প্রকল্প ব্যবস্থাপনা ও সার্বক্ষণিক প্রকৌশল তদারকির মাধ্যমে প্রতিশ্রুত সময়েই ফ্ল্যাট ও স্পেস হস্তান্তর নিশ্চিত করা হয়।",
    },
    {
      titleEn: "Transparent Dealings",
      titleBn: "স্বচ্ছ ও নির্ভরযোগ্য লেনদেন",
      descEn:
        "Clear documentation, honest pricing, and open progress reporting for every flat buyer and landowner partner.",
      descBn:
        "প্রতিটি ক্রেতা ও জমির মালিকের জন্য স্পষ্ট কাগজপত্র, সঠিক মূল্য নির্ধারণ এবং কাজের নিয়মিত ও স্বচ্ছ অগ্রগতি প্রতিবেদন।",
    },
  ],
  qualitySection: {
    eyebrowEn: "ENGINEERING EXCELLENCE",
    eyebrowBn: "প্রকৌশল ও মান নিয়ন্ত্রণ",
    headingEn: "Uncompromising Construction Standards",
    headingBn: "নির্মাণ মানে আপসহীন উৎকর্ষ",
    subEn:
      "Why discerning buyers and landowners place long-term confidence in BTS Developer's LTD.",
    subBn:
      "সচেতন ক্রেতা ও জমির মালিকেরা যে কারণে বিটিএস ডেভেলপারস লিমিটেডের ওপর দীর্ঘমেয়াদী আস্থা রাখেন।",
  },
  qualityStandards: [
    {
      titleEn: "BNBC & Seismic Zone Compliance",
      titleBn: "বিএনবিসি ও ভূমিকম্প মানদণ্ড",
      descEn:
        "100% adherence to Bangladesh National Building Code (BNBC) and Zone-4 seismic lateral-load design with shear-core reinforcement.",
      descBn:
        "বাংলাদেশ ন্যাশনাল বিল্ডিং কোড (BNBC) এবং জোন-৪ ভূমিকম্প প্রতিরোধী নীতিমালা শতভাগ অনুসরণ করে শিয়ার-কোর ও কাঠামোগত নকশা প্রণয়ন।",
    },
    {
      titleEn: "High-Grade Materials",
      titleBn: "উচ্চমানের নির্মাণসামগ্রী",
      descEn:
        "Certified Grade-60/72W deformed steel, computerized batch-plant ready-mix concrete, and lab-tested aggregates at every pour.",
      descBn:
        "প্রতিটি ঢালাইয়ে পরীক্ষিত গ্রেড-৬০/৭২ডব্লিউ স্টিল রড, অটোমেটেড ব্যাচ-প্ল্যান্টের রেডি-মিক্স কংক্রিট এবং ল্যাব-পরীক্ষিত উপকরণ ব্যবহার।",
    },
    {
      titleEn: "Modern Sustainability",
      titleBn: "আধুনিক ও পরিবেশবান্ধব প্রযুক্তি",
      descEn:
        "Low-E acoustic glazing, rainwater harvesting readiness, energy-efficient MEP risers, and heat-reflective roof treatments.",
      descBn:
        "লো-ই শব্দরোধী গ্লাস, বৃষ্টির পানি সংরক্ষণ ব্যবস্থা, বিদ্যুৎ-সাশ্রয়ী এমইপি সিস্টেম এবং তাপ-প্রতিরোধী ছাদ নির্মাণ প্রযুক্তি।",
    },
    {
      titleEn: "Legal & Documentation Clarity",
      titleBn: "আইনি ও দলিলপত্রের স্বচ্ছতা",
      descEn:
        "Thorough title vetting, RAJUK/authority approvals, and unambiguous joint-venture and sale deeds verified by legal counsel.",
      descBn:
        "নিখুঁত জমির মালিকানা যাচাই, রাজউক ও সংশ্লিষ্ট কর্তৃপক্ষের অনুমোদন এবং অভিজ্ঞ আইনজীবী দ্বারা পরীক্ষিত স্বচ্ছ চুক্তিপত্র।",
    },
  ],
  engineersSection: {
    eyebrowEn: "ENGINEERING LEADERSHIP",
    eyebrowBn: "প্রকৌশল ও বিশেষজ্ঞ দল",
    headingEn: "The Minds Behind Every Structure",
    headingBn: "প্রতিটি স্থাপনার নেপথ্যে দক্ষ প্রকৌশলী দল",
    subEn:
      "Licensed structural engineers, architects, and project managers overseeing every phase from soil testing to handover.",
    subBn:
      "মাটি পরীক্ষা থেকে শুরু করে প্রকল্প হস্তান্তর পর্যন্ত প্রতিটি ধাপে নিবেদিত অভিজ্ঞ স্থপতি, স্ট্রাকচারাল ও প্রজেক্ট ইঞ্জিনিয়ার।",
  },
  // Leave empty by default; the Engineering Team section renders automatically once entries are added.
  engineers: [],
  cta: {
    eyebrowEn: "PARTNER WITH US",
    eyebrowBn: "আমাদের সাথে যুক্ত হোন",
    headingEn: "Ready to Explore Our Developments or Discuss Your Land?",
    headingBn: "আমাদের প্রকল্প দেখতে বা জমি নিয়ে আলোচনা করতে প্রস্তুত?",
    subEn:
      "Discover ongoing residential and commercial landmarks across Dhaka, or schedule a private consultation with our advisors.",
    subBn:
      "ঢাকার বিভিন্ন অভিজাত এলাকায় আমাদের চলমান আবাসিক ও বাণিজ্যিক প্রকল্পগুলো দেখুন অথবা আমাদের উপদেষ্টাদের সাথে পরামর্শের সময় নির্ধারণ করুন।",
    primaryBtnEn: "Explore Properties",
    primaryBtnBn: "প্রকল্পসমূহ দেখুন",
    secondaryBtnEn: "Contact Us",
    secondaryBtnBn: "যোগাযোগ করুন",
  },
};
