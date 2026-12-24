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
    eyebrowEn: "BTS DEVELOPER'S LTD. · SINCE 2007 IN FENI",
    eyebrowBn: "BTS Developer's Ltd. · ২০০৭ সাল থেকে ফেনীতে",
    titleEn: "19 Years of Trust & Quality Housing.",
    titleBn: "আস্থা ও নির্ভরযোগ্যতার ১৯ বছরের পথচলা।",
    subtitleEn:
      "Starting from Feni in 2007, BTS Developer's Ltd. has been building safe, comfortable, and quality housing by combining modern architecture, superior materials, and planned management.",
    subtitleBn:
      "২০০৭ সালে ফেনী থেকে যাত্রা শুরু করে BTS Developer's Ltd. দীর্ঘ ১৯ বছরের অভিজ্ঞতায় ফেনীর আবাসন খাতে আস্থা ও নির্ভরযোগ্যতার সঙ্গে কাজ করে যাচ্ছে।",
  },
  story: {
    eyebrowEn: "ABOUT US",
    eyebrowBn: "আমাদের সম্পর্কে",
    headingEn: "Turning Every Family's Dream Address Into Reality.",
    headingBn: "প্রতিটি পরিবারের স্বপ্নের ঠিকানাকে বাস্তবে রূপ দেওয়া।",
    paragraphsEn: [
      "Starting its journey from Feni in 2007, BTS Developer's Ltd. has been working with trust and reliability in Feni's housing sector with 19 years of experience.",
      "We combine modern architecture, superior construction materials, and planned management to build safe, comfortable, and quality housing. Our goal is not just to construct buildings, but to turn every family's dream address into reality.",
    ],
    paragraphsBn: [
      "২০০৭ সালে ফেনী থেকে যাত্রা শুরু করে BTS Developer's Ltd. দীর্ঘ ১৯ বছরের অভিজ্ঞতায় ফেনীর আবাসন খাতে আস্থা ও নির্ভরযোগ্যতার সঙ্গে কাজ করে যাচ্ছে।",
      "আমরা আধুনিক স্থাপত্য, উন্নত নির্মাণসামগ্রী এবং পরিকল্পিত ব্যবস্থাপনার সমন্বয়ে নির্মাণ করছি নিরাপদ, আরামদায়ক ও মানসম্মত আবাসন। আমাদের লক্ষ্য শুধু ভবন নির্মাণ নয়, বরং প্রতিটি পরিবারের স্বপ্নের ঠিকানাকে বাস্তবে রূপ দেওয়া।",
    ],
    image: "/flagship-tower.jpg",
    imageAltEn: "BTS Developer's Ltd. Architectural Project in Feni",
    imageAltBn: "BTS Developer's Ltd. এর আধুনিক আবাসন প্রকল্প",
    captionEn: "BTS Developer's Ltd. · Safe, Comfortable & Quality Housing",
    captionBn: "BTS Developer's Ltd. · নিরাপদ, আরামদায়ক ও মানসম্মত আবাসন",
  },
  stats: [
    {
      valueEn: "Since 2007",
      valueBn: "২০০৭ সাল",
      labelEn: "Started Journey in Feni",
      labelBn: "ফেনী থেকে যাত্রা শুরু",
    },
    {
      valueEn: "19+ Years",
      valueBn: "১৯+ বছর",
      labelEn: "Real Estate Experience",
      labelBn: "দীর্ঘ বাস্তব অভিজ্ঞতা",
    },
    {
      valueEn: "100% Clear",
      valueBn: "স্বচ্ছ কাগজপত্র",
      labelEn: "Land & Flat Transparency",
      labelBn: "জমি ও ফ্ল্যাট সংক্রান্ত স্বচ্ছতা",
    },
    {
      valueEn: "On-Time",
      valueBn: "সময়নিষ্ঠ",
      labelEn: "Project Handover",
      labelBn: "নির্ধারিত সময়ে প্রকল্প হস্তান্তর",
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
    roleEn: "Managing Director, BTS Developer's Ltd.",
    roleBn: "ব্যবস্থাপনা পরিচালক, BTS Developer's Ltd.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85",
    quoteEn:
      "Our goal is not just to construct buildings, but to turn every family's dream address into reality with transparent documentation and on-time handover.",
    quoteBn:
      "আমাদের লক্ষ্য শুধু ভবন নির্মাণ নয়, বরং স্বচ্ছ কাগজপত্র ও নির্ধারিত সময়ে প্রকল্প হস্তান্তরের মাধ্যমে প্রতিটি পরিবারের স্বপ্নের ঠিকানাকে বাস্তবে রূপ দেওয়া।",
    bioEn:
      "Since starting our journey in Feni in 2007, BTS Developer's Ltd. has never compromised on construction quality, material grade, or legal transparency. Whether you are buying a modern flat or partnering with us for planned land development, our team is committed to delivering safe and worry-free housing.",
    bioBn:
      "২০০৭ সালে ফেনী থেকে যাত্রা শুরুর পর থেকে BTS Developer's Ltd. কখনো নির্মাণসামগ্রীর মান, কাজের গুণগত মান কিংবা কাগজপত্রের স্বচ্ছতার ক্ষেত্রে আপস করেনি। আধুনিক ফ্ল্যাট ক্রয় কিংবা জমি উন্নয়ন ও পরিকল্পিত আবাসন প্রকল্পে আমরা প্রতিটি পরিবারের জন্য নিরাপদ ও নিশ্চিন্ত আবাসন নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ।",
  },
  mission: {
    eyebrowEn: "OUR MISSION",
    eyebrowBn: "আমাদের মিশন",
    titleEn: "Safe & Worry-Free Housing for Every Family",
    titleBn: "প্রতিটি পরিবারের জন্য নিরাপদ ও নিশ্চিন্ত আবাসন",
    textEn:
      "To ensure safe and worry-free housing for every family through transparent documentation, superior construction materials, quality workmanship, and on-time project handover.",
    textBn:
      "স্বচ্ছ কাগজপত্র, উন্নত নির্মাণসামগ্রী, মানসম্মত নির্মাণকাজ এবং নির্ধারিত সময়ে প্রকল্প হস্তান্তরের মাধ্যমে প্রতিটি পরিবারের জন্য নিরাপদ ও নিশ্চিন্ত আবাসন নিশ্চিত করা।",
  },
  vision: {
    eyebrowEn: "OUR VISION",
    eyebrowBn: "আমাদের ভিশন",
    titleEn: "Most Trusted Developer Across Bangladesh",
    titleBn: "সমগ্র বাংলাদেশে সবচেয়ে বিশ্বস্ত ডেভেলপার",
    textEn:
      "To establish ourselves as the most trusted and reliable developer company across Bangladesh.",
    textBn:
      "সমগ্র বাংলাদেশে সবচেয়ে বিশ্বস্ত ও আস্থাভাজন ডেভেলপার কোম্পানি হিসেবে নিজেদের প্রতিষ্ঠিত করা।",
  },
  coreValuesSection: {
    eyebrowEn: "WHAT WE DO",
    eyebrowBn: "আমরা যা করি",
    headingEn: "Comprehensive Housing & Development Services",
    headingBn: "আমাদের সেবাসমূহ ও কর্মক্ষেত্র",
    subEn:
      "From residential building construction to modern flat sales and planned housing projects.",
    subBn:
      "আবাসিক ভবন নির্মাণ থেকে শুরু করে আধুনিক ফ্ল্যাট বিক্রয় এবং পরিকল্পিত আবাসন প্রকল্প।",
  },
  coreValues: [
    {
      titleEn: "Residential Building Construction",
      titleBn: "আবাসিক ভবন নির্মাণ",
      descEn:
        "Safe, comfortable, and quality residential buildings constructed with modern architecture and planned management.",
      descBn:
        "আধুনিক স্থাপত্য, উন্নত নির্মাণসামগ্রী এবং পরিকল্পিত ব্যবস্থাপনার সমন্বয়ে নিরাপদ ও আরামদায়ক আবাসিক ভবন নির্মাণ।",
    },
    {
      titleEn: "Modern Flat Sales",
      titleBn: "আধুনিক ফ্ল্যাট বিক্রয়",
      descEn:
        "Thoughtfully designed modern apartments in prime locations of Feni with transparent documentation.",
      descBn:
        "ফেনীর প্রাইম লোকেশনে স্বচ্ছ কাগজপত্রসহ সময়োপযোগী ডিজাইন ও নাগরিক সুবিধাসম্পন্ন আধুনিক ফ্ল্যাট বিক্রয়।",
    },
    {
      titleEn: "Land Development & Planned Housing",
      titleBn: "জমি উন্নয়ন ও পরিকল্পিত আবাসন প্রকল্প",
      descEn:
        "Planned housing projects and land development built with long-term value and legal clarity.",
      descBn:
        "দীর্ঘমেয়াদী মূল্য ও আইনি স্বচ্ছতার সাথে জমি উন্নয়ন ও পরিকল্পিত আবাসন প্রকল্প বাস্তবায়ন।",
    },
    {
      titleEn: "Transparent Documentation",
      titleBn: "স্বচ্ছ কাগজপত্র ও আইনি নিশ্চয়তা",
      descEn:
        "Ensuring complete transparency in all land and flat related documentation for worry-free ownership.",
      descBn:
        "জমি ও ফ্ল্যাট সংক্রান্ত প্রতিটি বিষয়ে শতভাগ স্বচ্ছতা নিশ্চিতকরণ, যাতে আপনার বিনিয়োগ থাকে সম্পূর্ণ নিশ্চিন্ত।",
    },
  ],
  qualitySection: {
    eyebrowEn: "WHY BTS DEVELOPER'S?",
    eyebrowBn: "কেন BTS Developer's?",
    headingEn: "Why Families Trust BTS Developer's Ltd.",
    headingBn: "কেন BTS Developer's?",
    subEn:
      "Five core commitments that define our 19-year legacy in Feni's real estate sector.",
    subBn:
      "ফেনীর আবাসন খাতে দীর্ঘ ১৯ বছরের আস্থা ও নির্ভরযোগ্যতার পেছনে আমাদের পাঁচটি মূল অঙ্গীকার।",
  },
  qualityStandards: [
    {
      titleEn: "Experience",
      titleBn: "অভিজ্ঞতা",
      descEn: "Long-standing practical experience in housing construction since 2007.",
      descBn: "আবাসন নির্মাণে দীর্ঘদিনের বাস্তব অভিজ্ঞতা।",
    },
    {
      titleEn: "Transparent Documentation",
      titleBn: "স্বচ্ছ কাগজপত্র",
      descEn: "Ensuring complete transparency in land and flat related matters.",
      descBn: "জমি ও ফ্ল্যাট সংক্রান্ত বিষয়ে স্বচ্ছতা নিশ্চিতকরণ।",
    },
    {
      titleEn: "On-Time Handover",
      titleBn: "সময়নিষ্ঠ হস্তান্তর",
      descEn: "Commitment to handing over every project within the promised timeframe.",
      descBn: "প্রতিশ্রুত সময়ের মধ্যে প্রকল্প হস্তান্তরের অঙ্গীকার।",
    },
    {
      titleEn: "Superior Construction Materials",
      titleBn: "উন্নত নির্মাণসামগ্রী",
      descEn: "Using quality materials to strictly maintain construction standards.",
      descBn: "নির্মাণের গুণগত মান বজায় রাখতে মানসম্মত উপকরণ ব্যবহার।",
    },
    {
      titleEn: "Modern Amenities",
      titleBn: "আধুনিক সুযোগ-সুবিধা",
      descEn: "Harmonizing contemporary design with essential civic facilities.",
      descBn: "সময়োপযোগী ডিজাইন ও প্রয়োজনীয় নাগরিক সুবিধার সমন্বয়।",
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
    headingEn: "Ready to Explore Our Projects in Feni?",
    headingBn: "আমাদের প্রকল্প দেখতে বা পরামর্শ করতে প্রস্তুত?",
    subEn:
      "Discover our projects in Feni — Home Garden, Shopno Bilash, and BTS Tower — or schedule a consultation with our team.",
    subBn:
      "ফেনীতে আমাদের প্রকল্পসমূহ — হোম গার্ডেন, স্বপ্ন বিলাস ও বিটিএস টাওয়ার — ঘুরে দেখুন অথবা আমাদের দলের সাথে যোগাযোগ করুন।",
    primaryBtnEn: "Explore Properties",
    primaryBtnBn: "প্রকল্পসমূহ দেখুন",
    secondaryBtnEn: "Contact Us",
    secondaryBtnBn: "যোগাযোগ করুন",
  },
};
