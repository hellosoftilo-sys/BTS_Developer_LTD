export type OverviewStatus = "Ongoing" | "Ready" | "Upcoming";

export interface GalleryImageItem {
  url: string;
  captionEn: string;
  captionBn: string;
}

export interface FloorPlanItem {
  id: string;
  labelEn: string;
  labelBn: string;
  sizeSqFt: string;
  sizeSqFtBn: string;
  bedrooms: string;
  bedroomsBn: string;
  bathrooms: string;
  bathroomsBn: string;
  balconies: string;
  balconiesBn: string;
  image: string;
  highlightsEn: string[];
  highlightsBn: string[];
}

export interface SpecificationEntry {
  labelEn: string;
  labelBn: string;
  detailEn: string;
  detailBn: string;
}

export interface SpecificationCategory {
  key:
    | "structureSafety"
    | "interiorFinish"
    | "elevatorsUtilities"
    | "securityLifestyle";
  titleEn: string;
  titleBn: string;
  items: SpecificationEntry[];
}

export interface NearbyLandmark {
  nameEn: string;
  nameBn: string;
  distanceEn: string;
  distanceBn: string;
}

export interface PropertyExtendedDetails {
  overview: {
    descriptionEn: string;
    descriptionBn: string;
    status: OverviewStatus;
    landAreaEn: string;
    landAreaBn: string;
    buildingHeightEn: string;
    buildingHeightBn: string;
    totalUnitsEn: string;
    totalUnitsBn: string;
    apartmentSizeEn: string;
    apartmentSizeBn: string;
    handoverDateEn: string;
    handoverDateBn: string;
    facingEn: string;
    facingBn: string;
  };
  gallery: {
    exterior: GalleryImageItem[];
    interior: GalleryImageItem[];
  };
  floorPlans: FloorPlanItem[];
  specifications: SpecificationCategory[];
  location: {
    addressEn: string;
    addressBn: string;
    lat: number;
    lng: number;
    googleMapsEmbedUrl: string;
    googleMapsDirectUrl: string;
    nearbyLandmarks: NearbyLandmark[];
  };
}

const buildMapUrls = (lat: number, lng: number) => ({
  googleMapsEmbedUrl: `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`,
  googleMapsDirectUrl: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
});

export const propertiesExtendedDetails: Record<
  string,
  PropertyExtendedDetails
> = {
  "bts-home-garden": {
    overview: {
      descriptionEn:
        "Home Garden is a thoughtfully planned residential development located at Feni Sadar Hospital Mor, beside Roushan Party Center, Feni. Built by BTS Developer's Ltd. with modern architecture, superior construction materials, and planned management, it offers safe, comfortable, and quality housing with transparent documentation and on-time handover.",
      descriptionBn:
        "ফেনী সদর হসপিটাল মোড়, রৌশ্বান পার্টি সেন্টারের পাশে অবস্থিত 'হোম গার্ডেন' BTS Developer's Ltd.-এর একটি সুপরিকল্পিত আবাসিক প্রকল্প। আধুনিক স্থাপত্য, উন্নত নির্মাণসামগ্রী এবং পরিকল্পিত ব্যবস্থাপনার সমন্বয়ে নির্মিত এই প্রকল্পে রয়েছে স্বচ্ছ কাগজপত্র, মানসম্মত নির্মাণকাজ এবং সময়নিষ্ঠ হস্তান্তরের নিশ্চয়তা।",
      status: "Ongoing",
      landAreaEn: "Prime Residential Plot",
      landAreaBn: "প্রাইম আবাসিক প্লট",
      buildingHeightEn: "Modern Multi-Story",
      buildingHeightBn: "আধুনিক বহুতল ভবন",
      totalUnitsEn: "Modern Family Apartments",
      totalUnitsBn: "আধুনিক পারিবারিক ফ্ল্যাট",
      apartmentSizeEn: "Spacious Family Layouts",
      apartmentSizeBn: "প্রশস্ত পারিবারিক ফ্লোরপ্ল্যান",
      handoverDateEn: "On-Time Scheduled Handover",
      handoverDateBn: "নির্ধারিত সময়ে হস্তান্তর",
      facingEn: "Well-Ventilated Orientation",
      facingBn: "পর্যাপ্ত আলো-বাতাসযুক্ত",
    },
    gallery: {
      exterior: [
        {
          url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Home Garden — Modern Residential Architecture",
          captionBn: "হোম গার্ডেন — আধুনিক আবাসিক স্থাপত্য",
        },
        {
          url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Welcoming Entrance & Planned Surroundings",
          captionBn: "নান্দনিক প্রবেশপথ ও পরিকল্পিত পরিবেশ",
        },
        {
          url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Evening Architectural Illumination",
          captionBn: "সন্ধ্যাকালীন আলোকসজ্জা",
        },
      ],
      interior: [
        {
          url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Bright & Comfortable Family Living Room",
          captionBn: "আলো-বাতাসপূর্ণ আরামদায়ক লিভিং রুম",
        },
        {
          url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Modern Kitchen & Dining Space",
          captionBn: "আধুনিক কিচেন ও ডাইনিং স্পেস",
        },
        {
          url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Spacious Master Bedroom with Balcony",
          captionBn: "বারান্দা সংযুক্ত প্রশস্ত মাস্টার বেডরুম",
        },
      ],
    },
    floorPlans: [
      {
        id: "home-garden-family",
        labelEn: "Family Apartment Layout",
        labelBn: "পারিবারিক ফ্ল্যাট লেআউট",
        sizeSqFt: "Spacious Family Unit",
        sizeSqFtBn: "প্রশস্ত পারিবারিক ইউনিট",
        bedrooms: "3 Bedrooms",
        bedroomsBn: "৩টি বেডরুম",
        bathrooms: "3 Bathrooms",
        bathroomsBn: "৩টি বাথরুম",
        balconies: "2–3 Balconies",
        balconiesBn: "২–৩টি বারান্দা",
        image:
          "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "Contemporary design with natural light and cross-ventilation",
          "Separated living, dining, and private family zones",
          "Quality fittings and durable finishing throughout",
        ],
        highlightsBn: [
          "সময়োপযোগী ডিজাইন ও পর্যাপ্ত প্রাকৃতিক আলো-বাতাসের ব্যবস্থা",
          "পৃথক লিভিং, ডাইনিং এবং পারিবারিক প্রাইভেসি জোন",
          "মানসম্মত ফিটিংস ও টেকসই ইন্টেরিয়র ফিনিশিং",
        ],
      },
    ],
    specifications: [
      {
        key: "structureSafety",
        titleEn: "Structure & Safety",
        titleBn: "কাঠামো ও নিরাপত্তা",
        items: [
          {
            labelEn: "Engineering Standard",
            labelBn: "প্রকৌশল মানদণ্ড",
            detailEn: "BNBC Compliant Structure & Supervised Execution",
            detailBn: "বিএনবিসি অনুমোদিত কাঠামো ও দক্ষ প্রকৌশল তদারকি",
          },
          {
            labelEn: "Construction Materials",
            labelBn: "নির্মাণসামগ্রী",
            detailEn: "Quality-Tested Steel, Cement & Aggregates",
            detailBn: "মানসম্মত রড, সিমেন্ট ও পরীক্ষিত নির্মাণ উপকরণ",
          },
        ],
      },
      {
        key: "interiorFinish",
        titleEn: "Interior Finish",
        titleBn: "ইন্টেরিয়র ফিনিশ",
        items: [
          {
            labelEn: "Flooring & Tiles",
            labelBn: "ফ্লোরিং ও টাইলস",
            detailEn: "Modern Ceramic / Porcelain Tiles & Clean Finishes",
            detailBn: "আধুনিক সিরামিক / পোরসেলিন টাইলস ও নিখুঁত ফিনিশিং",
          },
          {
            labelEn: "Doors & Windows",
            labelBn: "দরজা ও জানালা",
            detailEn: "Seasoned Timber Doors & Aluminum Sliding Windows",
            detailBn: "সিজন্ড কাঠের দরজা ও অ্যালুমিনিয়াম স্লাইডিং জানালা",
          },
        ],
      },
      {
        key: "elevatorsUtilities",
        titleEn: "Elevators & Utilities",
        titleBn: "লিফট ও ইউটিলিটি",
        items: [
          {
            labelEn: "Vertical Transport",
            labelBn: "লিফট ব্যবস্থা",
            detailEn: "Modern Passenger Lift & Wide Staircase",
            detailBn: "আধুনিক প্যাসেঞ্জার লিফট ও প্রশস্ত সিঁড়ি",
          },
          {
            labelEn: "Power & Water",
            labelBn: "বিদ্যুৎ ও পানি",
            detailEn: "Generator Backup & Uninterrupted Water Supply",
            detailBn: "জেনারেটর ব্যাকআপ ও নিরবচ্ছিন্ন পানি সরবরাহ",
          },
        ],
      },
      {
        key: "securityLifestyle",
        titleEn: "Security & Lifestyle",
        titleBn: "নিরাপত্তা ও নাগরিক সুবিধা",
        items: [
          {
            labelEn: "Security",
            labelBn: "নিরাপত্তা ব্যবস্থা",
            detailEn: "24/7 Security Guard, Intercom & CCTV Coverage",
            detailBn: "২৪/৭ নিরাপত্তা প্রহরী, ইন্টারকম ও সিসিটিভি ব্যবস্থা",
          },
          {
            labelEn: "Documentation",
            labelBn: "কাগজপত্র",
            detailEn: "100% Transparent Land & Flat Documentation",
            detailBn: "জমি ও ফ্ল্যাট সংক্রান্ত শতভাগ স্বচ্ছ কাগজপত্র",
          },
        ],
      },
    ],
    location: {
      addressEn: "Feni Sadar Hospital Mor, Beside Roushan Party Center, Feni",
      addressBn: "ফেনী সদর হসপিটাল মোড়, রৌশ্বান পার্টি সেন্টারের পাশে, ফেনী",
      lat: 23.0159,
      lng: 91.3976,
      ...buildMapUrls(23.0159, 91.3976),
      nearbyLandmarks: [
        {
          nameEn: "Feni Sadar Hospital",
          nameBn: "ফেনী সদর হাসপাতাল",
          distanceEn: "1 min walk",
          distanceBn: "১ মিনিটের হাঁটা পথ",
        },
        {
          nameEn: "Roushan Party Center",
          nameBn: "রৌশ্বান পার্টি সেন্টার",
          distanceEn: "Adjacent",
          distanceBn: "সংলগ্ন",
        },
        {
          nameEn: "Feni Town Center",
          nameBn: "ফেনী শহর কেন্দ্র",
          distanceEn: "3 min drive",
          distanceBn: "৩ মিনিটের পথ",
        },
      ],
    },
  },

  "bts-shopno-bilash": {
    overview: {
      descriptionEn:
        "Shopno Bilash is situated in the serene residential neighborhood of Khajuria, Adalat Para, Ajmeri Begum Road, Feni. Designed to turn every family's dream address into reality, it combines modern design, essential civic amenities, and transparent documentation.",
      descriptionBn:
        "খাজুরিয়া, আদালত পাড়া, আজমেরী বেগম সড়ক, ফেনীতে অবস্থিত 'স্বপ্ন বিলাস' প্রতিটি পরিবারের স্বপ্নের ঠিকানাকে বাস্তবে রূপ দেওয়ার একটি আধুনিক আবাসন প্রকল্প। সময়োপযোগী ডিজাইন, উন্নত নির্মাণসামগ্রী ও নাগরিক সুবিধার সমন্বয়ে এটি একটি নিরাপদ ও নিশ্চিন্ত আবাসস্থল।",
      status: "Ready",
      landAreaEn: "Prime Residential Plot",
      landAreaBn: "প্রাইম আবাসিক প্লট",
      buildingHeightEn: "Modern Residential Building",
      buildingHeightBn: "আধুনিক আবাসিক ভবন",
      totalUnitsEn: "Family Residences",
      totalUnitsBn: "পারিবারিক আবাসিক ফ্ল্যাট",
      apartmentSizeEn: "Comfortable Family Units",
      apartmentSizeBn: "আরামদায়ক পারিবারিক ফ্ল্যাট",
      handoverDateEn: "Ready / On-Time Handover",
      handoverDateBn: "সময়নিষ্ঠ হস্তান্তর",
      facingEn: "Natural Light & Airflow",
      facingBn: "প্রাকৃতিক আলো-বাতাসযুক্ত",
    },
    gallery: {
      exterior: [
        {
          url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Shopno Bilash — Residential Facade",
          captionBn: "স্বপ্ন বিলাস — আধুনিক আবাসিক ভবন",
        },
        {
          url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Peaceful Adalat Para Neighborhood",
          captionBn: "আদালত পাড়ার নিরিবিলি পরিবেশ",
        },
      ],
      interior: [
        {
          url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Warm & Inviting Living Space",
          captionBn: "আধুনিক ও আরামদায়ক লিভিং স্পেস",
        },
        {
          url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Well-Appointed Kitchen & Dining",
          captionBn: "সুসজ্জিত কিচেন ও ডাইনিং",
        },
      ],
    },
    floorPlans: [
      {
        id: "shopno-bilash-unit",
        labelEn: "Standard Family Residence",
        labelBn: "স্ট্যান্ডার্ড পারিবারিক ফ্ল্যাট",
        sizeSqFt: "Modern Family Layout",
        sizeSqFtBn: "আধুনিক পারিবারিক লেআউট",
        bedrooms: "3 Bedrooms",
        bedroomsBn: "৩টি বেডরুম",
        bathrooms: "3 Bathrooms",
        bathroomsBn: "৩টি বাথরুম",
        balconies: "2 Balconies",
        balconiesBn: "২টি বারান্দা",
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "Efficient space utilization with zero wasted corridors",
          "Bright bedrooms and airy family dining zone",
          "Transparent flat registration and handover process",
        ],
        highlightsBn: [
          "প্রতিটি বর্গফুটের কার্যকর ও পরিকল্পিত ব্যবহার",
          "আলো-বাতাসপূর্ণ বেডরুম ও প্রশস্ত ডাইনিং স্পেস",
          "স্বচ্ছ কাগজপত্র ও ঝামেলামুক্ত রেজিস্ট্রেশন সুবিধা",
        ],
      },
    ],
    specifications: [
      {
        key: "structureSafety",
        titleEn: "Structure & Safety",
        titleBn: "কাঠামো ও নিরাপত্তা",
        items: [
          {
            labelEn: "Structural Design",
            labelBn: "স্ট্রাকচারাল ডিজাইন",
            detailEn: "BNBC Standard Reinforced Concrete Frame",
            detailBn: "বিএনবিসি মানদণ্ড অনুযায়ী মজবুত কংক্রিট কাঠামো",
          },
          {
            labelEn: "Material Quality",
            labelBn: "উপকরণের মান",
            detailEn: "Superior Grade Steel, Cement & Bricks",
            detailBn: "গুণগত মান বজায় রাখতে উন্নত নির্মাণসামগ্রী ব্যবহার",
          },
        ],
      },
      {
        key: "interiorFinish",
        titleEn: "Interior Finish",
        titleBn: "ইন্টেরিয়র ফিনিশ",
        items: [
          {
            labelEn: "Flooring & Paint",
            labelBn: "ফ্লোরিং ও পেইন্ট",
            detailEn: "Premium Tiles & Weather-Resistant Exterior Paint",
            detailBn: "মানসম্মত টাইলস ও আবহাওয়া-প্রতিরোধী পেইন্ট",
          },
        ],
      },
      {
        key: "elevatorsUtilities",
        titleEn: "Elevators & Utilities",
        titleBn: "লিফট ও ইউটিলিটি",
        items: [
          {
            labelEn: "Utilities",
            labelBn: "ইউটিলিটি সুবিধা",
            detailEn: "Reliable Lift, Standby Generator & Deep Tube-Well",
            detailBn: "আধুনিক লিফট, স্ট্যান্ডবাই জেনারেটর ও নিরাপদ পানি",
          },
        ],
      },
      {
        key: "securityLifestyle",
        titleEn: "Security & Lifestyle",
        titleBn: "নিরাপত্তা ও নাগরিক সুবিধা",
        items: [
          {
            labelEn: "Civic Facilities",
            labelBn: "নাগরিক সুবিধা",
            detailEn: "24/7 Security, Parking & Community Rooftop",
            detailBn: "২৪/৭ নিরাপত্তা, পার্কিং ও রুফটপ সুবিধা",
          },
        ],
      },
    ],
    location: {
      addressEn: "Khajuria, Adalat Para, Ajmeri Begum Road, Feni",
      addressBn: "খাজুরিয়া, আদালত পাড়া, আজমেরী বেগম সড়ক, ফেনী",
      lat: 23.018,
      lng: 91.395,
      ...buildMapUrls(23.018, 91.395),
      nearbyLandmarks: [
        {
          nameEn: "Adalat Para / District Court",
          nameBn: "আদালত পাড়া / জেলা জজ কোর্ট",
          distanceEn: "2 min walk",
          distanceBn: "২ মিনিটের হাঁটা পথ",
        },
        {
          nameEn: "Feni Sadar Hub",
          nameBn: "ফেনী সদর কেন্দ্র",
          distanceEn: "4 min drive",
          distanceBn: "৪ মিনিটের পথ",
        },
      ],
    },
  },

  "bts-tower": {
    overview: {
      descriptionEn:
        "BTS Tower is located at Mohipal, Chowdhury Bari Road, adjacent to Maksudur Rahman Road, Feni. Engineered with contemporary architectural design, superior materials, and essential civic amenities, it stands as a symbol of reliability in one of Feni's most connected hubs.",
      descriptionBn:
        "মহিপাল, চৌধুরী বাড়ি সড়ক, মকছেদুর রহমান সড়ক সংলগ্ন, ফেনীতে অবস্থিত 'বিটিএস টাওয়ার' BTS Developer's Ltd.-এর একটি অন্যতম আধুনিক প্রকল্প। সময়োপযোগী ডিজাইন, উন্নত নির্মাণসামগ্রী ও প্রয়োজনীয় নাগরিক সুবিধার সমন্বয়ে নির্মিত এই প্রকল্পটি যাতায়াত ও বসবাসের জন্য অত্যন্ত উপযোগী।",
      status: "Ongoing",
      landAreaEn: "Prime Mohipal Site",
      landAreaBn: "মহিপাল প্রাইম লোকেশন",
      buildingHeightEn: "Multi-Story Landmark",
      buildingHeightBn: "বহুতল আধুনিক টাওয়ার",
      totalUnitsEn: "Residential & Commercial Units",
      totalUnitsBn: "আবাসিক ও বাণিজ্যিক ইউনিট",
      apartmentSizeEn: "Flexible Modern Spaces",
      apartmentSizeBn: "আধুনিক ফ্ল্যাট ও স্পেস",
      handoverDateEn: "On-Time Handover Commitment",
      handoverDateBn: "প্রতিশ্রুত সময়ে হস্তান্তর",
      facingEn: "Road-Facing Prime Access",
      facingBn: "প্রধান সড়ক সংলগ্ন",
    },
    gallery: {
      exterior: [
        {
          url: "/flagship-tower.jpg",
          captionEn: "BTS Tower — Contemporary Facade at Mohipal, Feni",
          captionBn: "বিটিএস টাওয়ার — মহিপাল, ফেনীতে আধুনিক স্থাপত্য",
        },
        {
          url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Modern Structural Grid & Glazing",
          captionBn: "আধুনিক স্ট্রাকচারাল ডিজাইন ও গ্লেজিং",
        },
      ],
      interior: [
        {
          url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Spacious Modern Interior Layout",
          captionBn: "প্রশস্ত ও আধুনিক অভ্যন্তরীণ লেআউট",
        },
        {
          url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Welcoming Lobby & Common Area",
          captionBn: "নান্দনিক লবি ও কমন এরিয়া",
        },
      ],
    },
    floorPlans: [
      {
        id: "bts-tower-unit",
        labelEn: "BTS Tower Modern Floorplate",
        labelBn: "বিটিএস টাওয়ার আধুনিক ফ্লোরপ্ল্যান",
        sizeSqFt: "Modern Spacious Unit",
        sizeSqFtBn: "আধুনিক প্রশস্ত ইউনিট",
        bedrooms: "Flexible Layout",
        bedroomsBn: "সুপরিকল্পিত লেআউট",
        bathrooms: "Modern Restrooms",
        bathroomsBn: "আধুনিক বাথরুম",
        balconies: "Wide Balconies",
        balconiesBn: "প্রশস্ত বারান্দা",
        image:
          "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "Prime Mohipal connectivity near Dhaka-Chattogram Highway",
          "Built with quality-tested materials and planned management",
          "Clear legal documentation and reliable handover timeline",
        ],
        highlightsBn: [
          "মহিপাল ও প্রধান সড়কের সাথে সহজ যোগাযোগ ব্যবস্থা",
          "উন্নত নির্মাণসামগ্রী ও পরিকল্পিত ব্যবস্থাপনায় নির্মিত",
          "স্বচ্ছ কাগজপত্র ও নির্ধারিত সময়ে হস্তান্তরের অঙ্গীকার",
        ],
      },
    ],
    specifications: [
      {
        key: "structureSafety",
        titleEn: "Structure & Safety",
        titleBn: "কাঠামো ও নিরাপত্তা",
        items: [
          {
            labelEn: "Structure",
            labelBn: "কাঠামো",
            detailEn: "BNBC Compliant Earthquake-Resilient Design",
            detailBn: "বিএনবিসি অনুমোদিত ভূমিকম্প-সহনশীল নকশা",
          },
          {
            labelEn: "Fire Safety",
            labelBn: "অগ্নি-নিরাপত্তা",
            detailEn: "Fire Extinguishers, Hydrant & Emergency Stairs",
            detailBn: "অগ্নিনির্বাপণ ব্যবস্থা ও জরুরি নির্গমন সিঁড়ি",
          },
        ],
      },
      {
        key: "interiorFinish",
        titleEn: "Interior Finish",
        titleBn: "ইন্টেরিয়র ফিনিশ",
        items: [
          {
            labelEn: "Quality Finish",
            labelBn: "মানসম্মত ফিনিশিং",
            detailEn: "Modern Tiles, Sanitaryware & Electrical Fittings",
            detailBn: "আধুনিক টাইলস, স্যানিটারি ও ইলেকট্রিক্যাল ফিটিংস",
          },
        ],
      },
      {
        key: "elevatorsUtilities",
        titleEn: "Elevators & Utilities",
        titleBn: "লিফট ও ইউটিলিটি",
        items: [
          {
            labelEn: "Elevators & Power",
            labelBn: "লিফট ও বিদ্যুৎ",
            detailEn: "High-Speed Elevator & Full-Load Generator Backup",
            detailBn: "আধুনিক লিফট ও সার্বক্ষণিক জেনারেটর ব্যাকআপ",
          },
        ],
      },
      {
        key: "securityLifestyle",
        titleEn: "Security & Lifestyle",
        titleBn: "নিরাপত্তা ও নাগরিক সুবিধা",
        items: [
          {
            labelEn: "Security & Parking",
            labelBn: "নিরাপত্তা ও পার্কিং",
            detailEn: "24/7 CCTV Surveillance & Dedicated Parking",
            detailBn: "২৪/৭ সিসিটিভি নজরদারি ও নিজস্ব পার্কিং সুবিধা",
          },
        ],
      },
    ],
    location: {
      addressEn:
        "Mohipal, Chowdhury Bari Road, Adjacent to Maksudur Rahman Road, Feni",
      addressBn:
        "মহিপাল, চৌধুরী বাড়ি সড়ক, মকছেদুর রহমান সড়ক সংলগ্ন, ফেনী।",
      lat: 23.0055,
      lng: 91.3905,
      ...buildMapUrls(23.0055, 91.3905),
      nearbyLandmarks: [
        {
          nameEn: "Mohipal Flyover / Highway Hub",
          nameBn: "মহিপাল ফ্লাইওভার ও মহাসড়ক মোড়",
          distanceEn: "2 min drive",
          distanceBn: "২ মিনিটের পথ",
        },
        {
          nameEn: "Maksudur Rahman Road",
          nameBn: "মকছেদুর রহমান সড়ক",
          distanceEn: "Adjacent",
          distanceBn: "সংলগ্ন",
        },
      ],
    },
  },
};
