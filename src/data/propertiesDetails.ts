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
  "zenki-skyline-18a": {
    overview: {
      descriptionEn:
        "BTS Zenki Skyline Tower rises 24 stories along Gulshan Avenue as a Grade-A commercial and executive landmark. Engineered with a reinforced seismic shear core, double-glazed Low-E curtain walling, and smart Building Management System (BMS) automation, every floorplate is column-free to empower multinational headquarters, diplomatic offices, and flagship showrooms with effortless spatial flexibility.",
      descriptionBn:
        "বিটিএস জেনকি স্কাইলাইন টাওয়ার গুলশান এভিনিউতে ২৪ তলা বিশিষ্ট একটি গ্রেড-এ বাণিজ্যিক ও এক্সিকিউটিভ ল্যান্ডমার্ক হিসেবে দাঁড়িয়ে আছে। রিইনফোর্সড ভূমিকম্প-সহনশীল শিয়ার কোর, ডাবল-গ্লেজড লো-ই কার্টেন ওয়াল এবং স্মার্ট বিএমএস অটোমেশনসহ নির্মিত প্রতিটি ফ্লোর কলাম-মুক্ত, যা বহুজাতিক কর্পোরেট অফিস ও ফ্ল্যাগশিপ শোরুমের জন্য সর্বোচ্চ উপযোগী।",
      status: "Ongoing",
      landAreaEn: "22 Katha",
      landAreaBn: "২২ কাঠা",
      buildingHeightEn: "24 Stories (B3 + G + 23)",
      buildingHeightBn: "২৪ তলা (বি৩ + জি + ২৩)",
      totalUnitsEn: "42 Executive Suites",
      totalUnitsBn: "৪২টি এক্সিকিউটিভ স্যুইট",
      apartmentSizeEn: "3,400 – 8,200 Sq.Ft",
      apartmentSizeBn: "৩,৪০০ – ৮,২০০ বর্গফুট",
      handoverDateEn: "December 2027",
      handoverDateBn: "ডিসেম্বর ২০২৭",
      facingEn: "East & South Corner",
      facingBn: "পূর্ব ও দক্ষিণ কর্নার",
    },
    gallery: {
      exterior: [
        {
          url: "/flagship-tower.jpg",
          captionEn: "24-Story Sculpted Low-E Curtain Wall Facade",
          captionBn: "২৪-তলা লো-ই গ্লাস কার্টেন ওয়াল ফ্যাসাড",
        },
        {
          url: "/finale-cityscape.jpg",
          captionEn: "Gulshan Avenue Skyline Integration",
          captionBn: "গুলশান এভিনিউ স্কাইলাইন দৃশ্য",
        },
        {
          url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Double-Glazed Acoustic Envelope & Structural Grid",
          captionBn: "ডাবল-গ্লেজড অ্যাকোস্টিক এনভেলপ ও স্ট্রাকচারাল গ্রিড",
        },
      ],
      interior: [
        {
          url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Column-Free Executive Corporate Floorplate",
          captionBn: "কলাম-মুক্ত এক্সিকিউটিভ কর্পোরেট ফ্লোরপ্ল্যান",
        },
        {
          url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Panoramic Boardroom & Collaboration Lounge",
          captionBn: "প্যানোরামিক বোর্ডরুম ও মিটিং লাউঞ্জ",
        },
        {
          url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Double-Height Italian Travertine Arrival Atrium",
          captionBn: "ইতালিয়ান ট্রাভার্টাইন মার্বেল সমৃদ্ধ গ্র্যান্ড অ্যাট্রিয়াম",
        },
      ],
    },
    floorPlans: [
      {
        id: "skyline-type-a",
        labelEn: "Type A - Full Floor (8,200 Sq.Ft)",
        labelBn: "টাইপ এ - ফুল ফ্লোর (৮,২০০ বর্গফুট)",
        sizeSqFt: "8,200 Sq.Ft",
        sizeSqFtBn: "৮,২০০ বর্গফুট",
        bedrooms: "12 Executive Cabins",
        bedroomsBn: "১২টি এক্সিকিউটিভ কেবিন",
        bathrooms: "6 Restroom Suites",
        bathroomsBn: "৬টি রেস্টরুম স্যুইট",
        balconies: "2 Sky Terraces",
        balconiesBn: "২টি স্কাই টেরেস",
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "Column-free span engineered for 80+ workstation modular layouts",
          "Dedicated executive boardroom wing with private pantry & washroom",
          "Dual fire-rated escape staircases with pressurized smoke lobbies",
        ],
        highlightsBn: [
          "৮০+ ওয়ার্কস্টেশন মডিউলার লেআউটের জন্য কলাম-মুক্ত প্রশস্ত স্প্যান",
          "প্রাইভেট প্যান্ট্রি ও ওয়াশরুমসহ স্বতন্ত্র এক্সিকিউটিভ বোর্ডরুম উইং",
          "প্রেশারাইজড স্মোক লবিসহ দুটি ফায়ার-রেটেড জরুরি সিঁড়ি",
        ],
      },
      {
        id: "skyline-type-b",
        labelEn: "Type B - Half Suite (3,400 Sq.Ft)",
        labelBn: "টাইপ বি - হাফ স্যুইট (৩,৪০০ বর্গফুট)",
        sizeSqFt: "3,400 Sq.Ft",
        sizeSqFtBn: "৩,৪০০ বর্গফুট",
        bedrooms: "5 Director Suites",
        bedroomsBn: "৫টি ডিরেক্টর স্যুইট",
        bathrooms: "3 Restrooms",
        bathroomsBn: "৩টি রেস্টরুম",
        balconies: "1 Corner Balcony",
        balconiesBn: "১টি কর্নার বারান্দা",
        image:
          "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "Direct VIP elevator lobby access with reception lounge",
          "Independent HVAC zoning & server room conduit provisioning",
          "270-degree Gulshan Avenue natural daylight exposure",
        ],
        highlightsBn: [
          "রিসেপশন লাউঞ্জসহ সরাসরি ভিআইপি এলিভেটর লবি অ্যাক্সেস",
          "স্বতন্ত্র এইচভিএসি জোনিং এবং সার্ভার রুম কন্ডুইট সুবিধা",
          "গুলশান এভিনিউমুখী ২৭০-ডিগ্রি প্রাকৃতিক আলোর প্রবাহ",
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
            labelEn: "Seismic Code",
            labelBn: "ভূমিকম্প মানদণ্ড",
            detailEn: "BNBC 2020 Zone-4 Reinforced Shear Core",
            detailBn: "বিএনবিসি ২০২০ জোন-৪ রিইনফোর্সড শিয়ার কোর",
          },
          {
            labelEn: "Fire Protection",
            labelBn: "অগ্নি-নিরাপত্তা",
            detailEn: "UL-Listed Sprinkler, Hydrant & Addressable BMS",
            detailBn: "ইউএল-লিস্টেড স্প্রিংকলার, হাইড্র্যান্ট ও অ্যাড্রেসেবল বিএমএস",
          },
        ],
      },
      {
        key: "interiorFinish",
        titleEn: "Interior Finish",
        titleBn: "ইন্টেরিয়র ফিনিশ",
        items: [
          {
            labelEn: "Lobby Flooring",
            labelBn: "লবি ফ্লোরিং",
            detailEn: "Imported Italian Travertine & Book-Matched Marble",
            detailBn: "ইতালিয়ান ট্রাভার্টাইন ও বুক-ম্যাচড মার্বেল",
          },
          {
            labelEn: "Facade Glazing",
            labelBn: "ফ্যাসাড গ্লেজিং",
            detailEn: "24mm Double-Glazed Low-E Tempered Glass",
            detailBn: "২৪ মিমি ডাবল-গ্লেজড লো-ই টেম্পার্ড গ্লাস",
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
            labelBn: "এলিভেটর সিস্টেম",
            detailEn: "6 High-Speed Destination-Control Elevators",
            detailBn: "৬টি উচ্চগতির ডেস্টিনেশন-কন্ট্রোল লিফট",
          },
          {
            labelEn: "Power Backup",
            labelBn: "বিদ্যুৎ ব্যাকআপ",
            detailEn: "100% Full-Load Dual Synchronized Generators",
            detailBn: "১০০% ফুল-লোড ডুয়েল সিনক্রোনাইজড জেনারেটর",
          },
        ],
      },
      {
        key: "securityLifestyle",
        titleEn: "Security & Lifestyle",
        titleBn: "নিরাপত্তা ও লাইফস্টাইল",
        items: [
          {
            labelEn: "Access Control",
            labelBn: "অ্যাক্সেস কন্ট্রোল",
            detailEn: "RFID Turnstiles, ANPR Parking & 24/7 CCTV",
            detailBn: "আরএফআইডি টার্নস্টাইল, এএনপিআর পার্কিং ও ২৪/৭ সিসিটিভি",
          },
          {
            labelEn: "Executive Amenities",
            labelBn: "এক্সিকিউটিভ সুবিধা",
            detailEn: "Rooftop Sky Lounge, Helipad & EV Charging",
            detailBn: "রুফটপ স্কাই লাউঞ্জ, হেলিপ্যাড ও ইভি চার্জিং",
          },
        ],
      },
    ],
    location: {
      addressEn: "Plot 18A, Gulshan Avenue, Gulshan-1, Dhaka 1212",
      addressBn: "প্লট ১৮এ, গুলশান এভিনিউ, গুলশান-১, ঢাকা ১২১২",
      lat: 23.7808875,
      lng: 90.4169672,
      ...buildMapUrls(23.7808875, 90.4169672),
      nearbyLandmarks: [
        {
          nameEn: "Gulshan-1 Circle",
          nameBn: "গুলশান-১ সার্কেল",
          distanceEn: "2 min drive",
          distanceBn: "২ মিনিটের পথ",
        },
        {
          nameEn: "Police Plaza Concord",
          nameBn: "পুলিশ প্লাজা কনকর্ড",
          distanceEn: "4 min drive",
          distanceBn: "৪ মিনিটের পথ",
        },
        {
          nameEn: "United Hospital Dhaka",
          nameBn: "ইউনাইটেড হাসপাতাল ঢাকা",
          distanceEn: "6 min drive",
          distanceBn: "৬ মিনিটের পথ",
        },
        {
          nameEn: "Hazrat Shahjalal Int'l Airport",
          nameBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
          distanceEn: "20 min drive",
          distanceBn: "২০ মিনিটের পথ",
        },
      ],
    },
  },

  "bts-emerald-residences": {
    overview: {
      descriptionEn:
        "BTS Emerald Lakeview Residences offers an intimate collection of single-unit-per-floor luxury residences overlooking serene Banani Lake. Designed around cross-ventilation, expansive cantilevered terraces, and private elevator foyers, this ready-for-handover address blends quiet family sanctuary with diplomatic-grade security and timeless European finishes.",
      descriptionBn:
        "বিটিএস এমারেল্ড লেকভিউ রেসিডেন্সেস বনানী লেকের মনোরম দৃশ্যের পাশে প্রতি ফ্লোরে একটি করে একক বিলাসবহুল ফ্ল্যাট নিয়ে নির্মিত। প্রাকৃতিক বায়ুপ্রবাহ, প্রশস্ত ক্যান্টিলিভার্ড টেরেস এবং প্রাইভেট এলিভেটর ফয়ারসহ হস্তান্তরের জন্য প্রস্তুত এই প্রকল্পটি পরিবারের জন্য এক শান্ত ও নিরাপদ আবাসস্থল।",
      status: "Ready",
      landAreaEn: "10 Katha",
      landAreaBn: "১০ কাঠা",
      buildingHeightEn: "14 Stories (B2 + G + 13)",
      buildingHeightBn: "১৪ তলা (বি২ + জি + ১৩)",
      totalUnitsEn: "12 Exclusive Residences",
      totalUnitsBn: "১২টি একক রেসিডেন্স",
      apartmentSizeEn: "2,450 – 3,150 Sq.Ft",
      apartmentSizeBn: "২,৪৫০ – ৩,১৫০ বর্গফুট",
      handoverDateEn: "Ready for Handover",
      handoverDateBn: "হস্তান্তরের জন্য প্রস্তুত",
      facingEn: "South & Lake Facing",
      facingBn: "দক্ষিণ ও লেকমুখী",
    },
    gallery: {
      exterior: [
        {
          url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Modernist Cantilevered Lakeview Facade",
          captionBn: "আধুনিক ক্যান্টিলিভার্ড লেকভিউ ফ্যাসাড",
        },
        {
          url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Landscaped Entry Forecourt & Canopy",
          captionBn: "সবুজে ঘেরা প্রবেশপথ ও ড্রপ-অফ ক্যানোপি",
        },
        {
          url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Evening Architectural Illumination",
          captionBn: "সন্ধ্যার স্থাপত্যিক আলোকসজ্জা",
        },
      ],
      interior: [
        {
          url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Formal Living Salon with Floor-to-Ceiling Glazing",
          captionBn: "ফ্লোর-টু-সিলিং গ্লাসসহ ফরমাল লিভিং স্যালন",
        },
        {
          url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Calacatta Marble Show Kitchen & Dining",
          captionBn: "কালাকাটা মার্বেল শো-কিচেন ও ডাইনিং",
        },
        {
          url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Master Suite Opening to Lakefront Balcony",
          captionBn: "লেকফ্রন্ট বারান্দা সংযুক্ত মাস্টার স্যুইট",
        },
      ],
    },
    floorPlans: [
      {
        id: "emerald-single-unit",
        labelEn: "Single-Unit Floor Plan (2,850 Sq.Ft)",
        labelBn: "সিঙ্গেল-ইউনিট ফ্লোর প্ল্যান (২,৮৫০ বর্গফুট)",
        sizeSqFt: "2,850 Sq.Ft",
        sizeSqFtBn: "২,৮৫০ বর্গফুট",
        bedrooms: "4 Bedrooms",
        bedroomsBn: "৪টি বেডরুম",
        bathrooms: "4 Bathrooms + Powder",
        bathroomsBn: "৪টি বাথরুম + পাউডার রুম",
        balconies: "4 Wide Balconies",
        balconiesBn: "৪টি প্রশস্ত বারান্দা",
        image:
          "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "Private elevator foyer opening directly into the reception gallery",
          "Separate dry show-kitchen and heavy-duty wet kitchen with maid's quarter",
          "Unobstructed 180-degree Banani Lake panorama from living and master suite",
        ],
        highlightsBn: [
          "রিসেপশন গ্যালারিতে সরাসরি খোলা প্রাইভেট এলিভেটর ফয়ার",
          "পৃথক শো-কিচেন, ওয়েট কিচেন এবং স্টাফ কোয়ার্টার",
          "লিভিং ও মাস্টার স্যুইট থেকে বনানী লেকের ১৮০-ডিগ্রি প্যানোরামা",
        ],
      },
      {
        id: "emerald-duplex-penthouse",
        labelEn: "Sky Penthouse (3,150 Sq.Ft)",
        labelBn: "স্কাই পেন্টহাউস (৩,১৫০ বর্গফুট)",
        sizeSqFt: "3,150 Sq.Ft",
        sizeSqFtBn: "৩,১৫০ বর্গফুট",
        bedrooms: "4 Bedrooms + Study",
        bedroomsBn: "৪টি বেডরুম + স্টাডি",
        bathrooms: "5 Bathrooms",
        bathroomsBn: "৫টি বাথরুম",
        balconies: "Private Sky Deck",
        balconiesBn: "প্রাইভেট স্কাই ডেক",
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "Expansive 650 Sq.Ft private landscaped terrace overlooking the lake",
          "Master bath with freestanding soaking tub and walk-in dressing room",
          "Pre-wired smart home lighting, curtain, and climate automation",
        ],
        highlightsBn: [
          "লেকের দৃশ্যসহ ৬৫০ বর্গফুটের প্রাইভেট ল্যান্ডস্কেপড টেরেস",
          "ফ্রিস্ট্যান্ডিং বাথটাব ও ওয়াক-ইন ড্রেসিং রুমসহ মাস্টার বাথ",
          "স্মার্ট হোম লাইটিং, পর্দা ও জলবায়ু নিয়ন্ত্রণ ব্যবস্থা",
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
            labelEn: "Structural Frame",
            labelBn: "স্ট্রাকচারাল ফ্রেম",
            detailEn: "BNBC Zone-4 · Grade-72W Steel & Ready-Mix Concrete",
            detailBn: "বিএনবিসি জোন-৪ · গ্রেড-৭২ডব্লিউ স্টিল ও রেডি-মিক্স কংক্রিট",
          },
          {
            labelEn: "Fire & Life Safety",
            labelBn: "অগ্নি-নিরাপত্তা",
            detailEn: "Fire-Rated Main Doors & Basement Sprinkler Grid",
            detailBn: "ফায়ার-রেটেড মেইন ডোর ও বেজমেন্ট স্প্রিংকলার গ্রিড",
          },
        ],
      },
      {
        key: "interiorFinish",
        titleEn: "Interior Finish",
        titleBn: "ইন্টেরিয়র ফিনিশ",
        items: [
          {
            labelEn: "Flooring & Doors",
            labelBn: "ফ্লোরিং ও দরজা",
            detailEn: "European Porcelain Slabs & Burma Teak Entry Door",
            detailBn: "ইউরোপিয়ান পোরসেলিন স্ল্যাব ও বার্মা টিক কাঠের দরজা",
          },
          {
            labelEn: "Sanitaryware",
            labelBn: "স্যানিটারিওয়্যার",
            detailEn: "Kohler / Grohe Concealed Fixtures & Tempered Glass",
            detailBn: "কোহলার / গ্রোহে কনসিলড ফিটিংস ও টেম্পার্ড গ্লাস",
          },
        ],
      },
      {
        key: "elevatorsUtilities",
        titleEn: "Elevators & Utilities",
        titleBn: "লিফট ও ইউটিলিটি",
        items: [
          {
            labelEn: "Elevators",
            labelBn: "এলিভেটর",
            detailEn: "2 Mitsubishi / Schindler Lifts (Passenger + Stretcher)",
            detailBn: "২টি মিৎসুবিশি / শিন্ডলার লিফট (প্যাসেঞ্জার + স্ট্রেচার)",
          },
          {
            labelEn: "Generator & Water",
            labelBn: "জেনারেটর ও পানি",
            detailEn: "100% Full-Load Auto Backup & Central Water Filtration",
            detailBn: "১০০% ফুল-লোড অটো ব্যাকআপ ও সেন্ট্রাল ওয়াটার ফিল্টার",
          },
        ],
      },
      {
        key: "securityLifestyle",
        titleEn: "Security & Lifestyle",
        titleBn: "নিরাপত্তা ও লাইফস্টাইল",
        items: [
          {
            labelEn: "Security",
            labelBn: "নিরাপত্তা ব্যবস্থা",
            detailEn: "24/7 Biometric Lift Access, Video Intercom & CCTV",
            detailBn: "২৪/৭ বায়োমেট্রিক লিফট অ্যাক্সেস, ভিডিও ইন্টারকম ও সিসিটিভি",
          },
          {
            labelEn: "Rooftop Wellness",
            labelBn: "রুফটপ ওয়েলনেস",
            detailEn: "Landscaped Sky Garden, BBQ Deck & Fitness Studio",
            detailBn: "ল্যান্ডস্কেপড স্কাই গার্ডেন, বিবিকিউ ডেক ও ফিটনেস স্টুডিও",
          },
        ],
      },
    ],
    location: {
      addressEn: "Road 4, Banani DOHS, Dhaka 1206",
      addressBn: "রোড ৪, বনানী ডিওএইচএস, ঢাকা ১২০৬",
      lat: 23.7966,
      lng: 90.3995,
      ...buildMapUrls(23.7966, 90.3995),
      nearbyLandmarks: [
        {
          nameEn: "Banani Lake Walkway",
          nameBn: "বনানী লেক ওয়াকওয়ে",
          distanceEn: "1 min walk",
          distanceBn: "১ মিনিটের হাঁটা পথ",
        },
        {
          nameEn: "Kemal Ataturk Avenue",
          nameBn: "কামাল আতাতুর্ক এভিনিউ",
          distanceEn: "4 min drive",
          distanceBn: "৪ মিনিটের পথ",
        },
        {
          nameEn: "Combined Military Hospital (CMH)",
          nameBn: "সম্মিলিত সামরিক হাসপাতাল (সিএমএইচ)",
          distanceEn: "6 min drive",
          distanceBn: "৬ মিনিটের পথ",
        },
        {
          nameEn: "Banani Club",
          nameBn: "বনানী ক্লাব",
          distanceEn: "5 min drive",
          distanceBn: "৫ মিনিটের পথ",
        },
      ],
    },
  },

  "zenki-corporate-hub": {
    overview: {
      descriptionEn:
        "Zenki Corporate Meridian is a sculpted 18-story commercial landmark on Kemal Ataturk Avenue, Banani. Built for banks, multinational headquarters, and flagship showrooms, it combines triple-glazed acoustic curtain walling, district-cooling readiness, and a 200-seat corporate auditorium.",
      descriptionBn:
        "জেনকি কর্পোরেট মেরিডিয়ান বনানীর কামাল আতাতুর্ক এভিনিউতে ১৮ তলা বিশিষ্ট একটি আধুনিক বাণিজ্যিক ভবন। ব্যাংক, বহুজাতিক প্রতিষ্ঠান ও ফ্ল্যাগশিপ শোরুমের জন্য নির্মিত এই ভবনে রয়েছে ট্রিপল-গ্লেজড অ্যাকোস্টিক কার্টেন ওয়াল এবং ২০০ আসনের কর্পোরেট অডিটোরিয়াম।",
      status: "Ongoing",
      landAreaEn: "16 Katha",
      landAreaBn: "১৬ কাঠা",
      buildingHeightEn: "18 Stories (B2 + G + 17)",
      buildingHeightBn: "১৮ তলা (বি২ + জি + ১৭)",
      totalUnitsEn: "30 Commercial Suites",
      totalUnitsBn: "৩০টি বাণিজ্যিক স্যুইট",
      apartmentSizeEn: "2,800 – 5,600 Sq.Ft",
      apartmentSizeBn: "২,৮০০ – ৫,৬০০ বর্গফুট",
      handoverDateEn: "June 2027",
      handoverDateBn: "জুন ২০২৭",
      facingEn: "South-Facing Main Avenue",
      facingBn: "দক্ষিণমুখী প্রধান সড়ক",
    },
    gallery: {
      exterior: [
        {
          url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Sculpted Acoustic Curtain Wall Tower",
          captionBn: "অ্যাকোস্টিক কার্টেন ওয়াল টাওয়ার ফ্যাসাড",
        },
        {
          url: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Kemal Ataturk Avenue Commercial Frontage",
          captionBn: "কামাল আতাতুর্ক এভিনিউ ফ্রন্টেজ",
        },
        {
          url: "/flagship-tower.jpg",
          captionEn: "High-Rise Structural Engineering",
          captionBn: "উচ্চতল ভবনের স্ট্রাকচারাল প্রকৌশল",
        },
      ],
      interior: [
        {
          url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Open-Span Enterprise Workspace",
          captionBn: "ওপেন-স্প্যান এন্টারপ্রাইজ ওয়ার্কস্পেস",
        },
        {
          url: "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Executive Reception & Waiting Lounge",
          captionBn: "এক্সিকিউটিভ রিসেপশন ও ওয়েটিং লাউঞ্জ",
        },
        {
          url: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Corporate Auditorium & Townhall Level",
          captionBn: "কর্পোরেট অডিটোরিয়াম ও টাউনহল লেভেল",
        },
      ],
    },
    floorPlans: [
      {
        id: "meridian-full-floor",
        labelEn: "Typical Corporate Floor (5,600 Sq.Ft)",
        labelBn: "টিপিক্যাল কর্পোরেট ফ্লোর (৫,৬০০ বর্গফুট)",
        sizeSqFt: "5,600 Sq.Ft",
        sizeSqFtBn: "৫,৬০০ বর্গফুট",
        bedrooms: "8 Executive Zones",
        bedroomsBn: "৮টি এক্সিকিউটিভ জোন",
        bathrooms: "4 Restroom Cores",
        bathroomsBn: "৪টি রেস্টরুম কোর",
        balconies: "Service Terrace",
        balconiesBn: "সার্ভিস টেরেস",
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "42 dB acoustic street-noise reduction via triple-glazed facade",
          "Raised-floor ready cabling channels for enterprise IT networks",
          "Dedicated ground-floor flagship retail & banking galleria",
        ],
        highlightsBn: [
          "ট্রিপল-গ্লেজড ফ্যাসাডের মাধ্যমে ৪২ ডিবি পর্যন্ত শব্দ হ্রাস",
          "এন্টারপ্রাইজ আইটি নেটওয়ার্কের জন্য রেইজড-ফ্লোর কেবলিং সুবিধা",
          "নিচতলায় ব্যাংক ও ফ্ল্যাগশিপ শোরুমের জন্য স্বতন্ত্র গ্যালারিয়া",
        ],
      },
      {
        id: "meridian-half-suite",
        labelEn: "Half-Floor Suite (2,800 Sq.Ft)",
        labelBn: "হাফ-ফ্লোর স্যুইট (২,৮০০ বর্গফুট)",
        sizeSqFt: "2,800 Sq.Ft",
        sizeSqFtBn: "২,৮০০ বর্গফুট",
        bedrooms: "4 Director Cabins",
        bedroomsBn: "৪টি ডিরেক্টর কেবিন",
        bathrooms: "2 Restrooms",
        bathroomsBn: "২টি রেস্টরুম",
        balconies: "Avenue Balcony",
        balconiesBn: "এভিনিউ বারান্দা",
        image:
          "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "Dual-entry access for client reception and staff circulation",
          "Sub-metered VRF air conditioning and energy monitoring",
          "4 reserved basement parking bays per suite",
        ],
        highlightsBn: [
          "ক্লায়েন্ট রিসেপশন ও স্টাফ চলাচলের জন্য পৃথক প্রবেশপথ",
          "সাব-মিটারড ভিআরএফ এসি ও স্মার্ট এনার্জি মনিটরিং",
          "প্রতি স্যুইটের জন্য ৪টি সংরক্ষিত বেজমেন্ট পার্কিং",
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
            labelEn: "Wind & Seismic",
            labelBn: "বাতাস ও ভূমিকম্প প্রতিরোধ",
            detailEn: "BNBC Zone-4 & Wind-Tunnel Tested Curtain Wall",
            detailBn: "বিএনবিসি জোন-৪ ও উইন্ড-টানেল পরীক্ষিত কার্টেন ওয়াল",
          },
          {
            labelEn: "Fire Suppression",
            labelBn: "অগ্নি-নির্বাপণ",
            detailEn: "Automated Smoke Extraction & Dual Fire Lifts",
            detailBn: "অটোমেটেড স্মোক এক্সট্র্যাকশন ও ডুয়েল ফায়ার লিফট",
          },
        ],
      },
      {
        key: "interiorFinish",
        titleEn: "Interior Finish",
        titleBn: "ইন্টেরিয়র ফিনিশ",
        items: [
          {
            labelEn: "Common Areas",
            labelBn: "কমন এরিয়া",
            detailEn: "Honed Granite & Brushed Stainless Steel Cladding",
            detailBn: "গ্রানাইট ফ্লোরিং ও ব্রাশড স্টেইনলেস স্টিল ক্ল্যাডিং",
          },
          {
            labelEn: "Acoustic Ceiling",
            labelBn: "অ্যাকোস্টিক সিলিং",
            detailEn: "High-NRC Mineral Fiber & LED Linear Lighting",
            detailBn: "উচ্চ-মানের মিনারেল ফাইবার ও এলইডি লিনিয়ার লাইটিং",
          },
        ],
      },
      {
        key: "elevatorsUtilities",
        titleEn: "Elevators & Utilities",
        titleBn: "লিফট ও ইউটিলিটি",
        items: [
          {
            labelEn: "Elevators",
            labelBn: "এলিভেটর",
            detailEn: "4 High-Speed Passenger + 1 Heavy Service Lift",
            detailBn: "৪টি উচ্চগতির প্যাসেঞ্জার + ১টি সার্ভিস লিফট",
          },
          {
            labelEn: "Connectivity",
            labelBn: "কানেক্টিভিটি",
            detailEn: "Redundant Dual-ISP Fiber Optic Backbone",
            detailBn: "রিডান্ড্যান্ট ডুয়েল-আইএসপি ফাইবার অপটিক ব্যাকবোন",
          },
        ],
      },
      {
        key: "securityLifestyle",
        titleEn: "Security & Lifestyle",
        titleBn: "নিরাপত্তা ও লাইফস্টাইল",
        items: [
          {
            labelEn: "Corporate Hub",
            labelBn: "কর্পোরেট হাব",
            detailEn: "200-Seat Auditorium & Executive Cafeteria",
            detailBn: "২০০ আসনের অডিটোরিয়াম ও এক্সিকিউটিভ ক্যাফেটেরিয়া",
          },
          {
            labelEn: "Parking & Security",
            labelBn: "পার্কিং ও নিরাপত্তা",
            detailEn: "Valet Drop-Off, Boom Barriers & 24/7 Command",
            detailBn: "ভ্যালেট ড্রপ-অফ, বুম ব্যারিয়ার ও ২৪/৭ সিকিউরিটি",
          },
        ],
      },
    ],
    location: {
      addressEn: "Plot 44, Kemal Ataturk Avenue, Banani, Dhaka 1213",
      addressBn: "প্লট ৪৪, কামাল আতাতুর্ক এভিনিউ, বনানী, ঢাকা ১২১৩",
      lat: 23.7937,
      lng: 90.4066,
      ...buildMapUrls(23.7937, 90.4066),
      nearbyLandmarks: [
        {
          nameEn: "Banani Bridge / Kakoli",
          nameBn: "বনানী ব্রিজ / কাকলী",
          distanceEn: "2 min drive",
          distanceBn: "২ মিনিটের পথ",
        },
        {
          nameEn: "Gulshan-2 Circle",
          nameBn: "গুলশান-২ সার্কেল",
          distanceEn: "4 min drive",
          distanceBn: "৪ মিনিটের পথ",
        },
        {
          nameEn: "Sheraton Dhaka",
          nameBn: "শেরাটন ঢাকা",
          distanceEn: "1 min walk",
          distanceBn: "১ মিনিটের হাঁটা পথ",
        },
      ],
    },
  },

  "bts-crown-heritage": {
    overview: {
      descriptionEn:
        "Located in the prestigious Baridhara Diplomatic Zone, BTS Crown Heritage Suites delivers ultra-low-density residential living with duplex sky villas, a temperature-controlled rooftop infinity pool, and 24-hour concierge services.",
      descriptionBn:
        "বারিধারা ডিপ্লোম্যাটিক জোনে অবস্থিত বিটিএস ক্রাউন হেরিটেজ স্যুইটস ডুপ্লেক্স স্কাই ভিলা, তাপমাত্রা-নিয়ন্ত্রিত রুফটপ ইনফিনিটি পুল এবং ২৪ ঘণ্টা কনসিয়ার্জ সেবাসহ সর্বোচ্চ গোপনীয়তা ও বিলাসবহুল জীবনযাত্রার নিশ্চয়তা দেয়।",
      status: "Upcoming",
      landAreaEn: "14 Katha",
      landAreaBn: "১৪ কাঠা",
      buildingHeightEn: "16 Stories (B2 + G + 15)",
      buildingHeightBn: "১৬ তলা (বি২ + জি + ১৫)",
      totalUnitsEn: "14 Luxury Suites & Villas",
      totalUnitsBn: "১৪টি লাক্সারি স্যুইট ও ভিলা",
      apartmentSizeEn: "2,900 – 4,100 Sq.Ft",
      apartmentSizeBn: "২,৯০০ – ৪,১০০ বর্গফুট",
      handoverDateEn: "March 2028",
      handoverDateBn: "মার্চ ২০২৮",
      facingEn: "South-West Corner",
      facingBn: "দক্ষিণ-পশ্চিম কর্নার",
    },
    gallery: {
      exterior: [
        {
          url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Timeless Diplomatic Zone Architectural Facade",
          captionBn: "ডিপ্লোম্যাটিক জোনের অভিজাত স্থাপত্যশৈলী",
        },
        {
          url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Private Landscaped Podium & Pool Deck",
          captionBn: "প্রাইভেট ল্যান্ডস্কেপড পডিয়াম ও পুল ডেক",
        },
        {
          url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Resort-Grade Evening Ambience",
          captionBn: "রিসোর্ট-মানের সন্ধ্যাকালীন পরিবেশ",
        },
      ],
      interior: [
        {
          url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Double-Height Duplex Living Salon",
          captionBn: "ডাবল-হাইট ডুপ্লেক্স লিভিং স্যালন",
        },
        {
          url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Walnut Walk-In Wardrobe & Master Suite",
          captionBn: "ওয়ালনাট ওয়াক-ইন ওয়ার্ডরোব ও মাস্টার স্যুইট",
        },
        {
          url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Bespoke Formal Dining & Bar Lounge",
          captionBn: "আভিজাত্যপূর্ণ ফরমাল ডাইনিং ও লাউঞ্জ",
        },
      ],
    },
    floorPlans: [
      {
        id: "crown-heritage-suite",
        labelEn: "Heritage Suite (2,900 Sq.Ft)",
        labelBn: "হেরিটেজ স্যুইট (২,৯০০ বর্গফুট)",
        sizeSqFt: "2,900 Sq.Ft",
        sizeSqFtBn: "২,৯০০ বর্গফুট",
        bedrooms: "4 Bedrooms",
        bedroomsBn: "৪টি বেডরুম",
        bathrooms: "4 Bathrooms + Powder",
        bathroomsBn: "৪টি বাথরুম + পাউডার",
        balconies: "3 Terraces",
        balconiesBn: "৩টি টেরেস",
        image:
          "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "Separate family living and formal drawing room zones",
          "Dedicated service lift core and staff quarters",
          "Acoustic double-glazed windows for diplomatic tranquility",
        ],
        highlightsBn: [
          "পৃথক ফ্যামিলি লিভিং ও ফরমাল ড্রয়িং রুম জোন",
          "স্বতন্ত্র সার্ভিস লিফট কোর ও স্টাফ কোয়ার্টার",
          "নীরব পরিবেশের জন্য অ্যাকোস্টিক ডাবল-গ্লেজড জানালা",
        ],
      },
      {
        id: "crown-duplex-villa",
        labelEn: "Duplex Sky Villa (4,100 Sq.Ft)",
        labelBn: "ডুপ্লেক্স স্কাই ভিলা (৪,১০০ বর্গফুট)",
        sizeSqFt: "4,100 Sq.Ft",
        sizeSqFtBn: "৪,১০০ বর্গফুট",
        bedrooms: "5 Bedrooms + Library",
        bedroomsBn: "৫টি বেডরুম + লাইব্রেরি",
        bathrooms: "6 Bathrooms",
        bathroomsBn: "৬টি বাথরুম",
        balconies: "Double-Height Veranda",
        balconiesBn: "ডাবল-হাইট বারান্দা",
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "22-foot double-height living salon with sculptural floating stair",
          "Private plunge terrace & outdoor entertainment lounge",
          "3 dedicated basement EV-ready parking spaces",
        ],
        highlightsBn: [
          "স্কাল্পচারাল সিঁড়িসহ ২২ ফুট ডাবল-হাইট লিভিং স্যালন",
          "প্রাইভেট প্লাঞ্জ টেরেস ও আউটডোর এন্টারটেইনমেন্ট লাউঞ্জ",
          "ইভি চার্জিং সুবিধাসহ ৩টি সংরক্ষিত বেজমেন্ট পার্কিং",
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
            labelEn: "Foundation",
            labelBn: "ফাউন্ডেশন",
            detailEn: "Mat Foundation with 90ft Deep Friction Piles",
            detailBn: "৯০ ফুট গভীর ফ্রিকশন পাইলসহ ম্যাট ফাউন্ডেশন",
          },
          {
            labelEn: "Seismic Rating",
            labelBn: "ভূমিকম্প প্রতিরোধ",
            detailEn: "BNBC 2020 Zone-4 Full Compliance",
            detailBn: "বিএনবিসি ২০২০ জোন-৪ পূর্ণ অনুমোদিত",
          },
        ],
      },
      {
        key: "interiorFinish",
        titleEn: "Interior Finish",
        titleBn: "ইন্টেরিয়র ফিনিশ",
        items: [
          {
            labelEn: "Flooring",
            labelBn: "ফ্লোরিং",
            detailEn: "Spanish Crema Marfil Marble & Engineered Oak",
            detailBn: "স্প্যানিশ ক্রেমা মারফিল মার্বেল ও ইঞ্জিনিয়ার্ড ওক",
          },
          {
            labelEn: "Kitchen & Bath",
            labelBn: "কিচেন ও বাথ",
            detailEn: "Modular European Cabinetry & Spa Rain Showers",
            detailBn: "মডিউলার ইউরোপিয়ান ক্যাবিনেট ও স্পা রেইন শাওয়ার",
          },
        ],
      },
      {
        key: "elevatorsUtilities",
        titleEn: "Elevators & Utilities",
        titleBn: "লিফট ও ইউটিলিটি",
        items: [
          {
            labelEn: "Vertical Lift",
            labelBn: "লিফট সুবিধা",
            detailEn: "2 Private Keycard Passenger Lifts + 1 Service Lift",
            detailBn: "২টি প্রাইভেট কীকার্ড লিফট + ১টি সার্ভিস লিফট",
          },
          {
            labelEn: "Sustainability",
            labelBn: "পরিবেশবান্ধব ব্যবস্থা",
            detailEn: "Rainwater Harvesting & Solar Rooftop Grid",
            detailBn: "বৃষ্টির পানি সংরক্ষণ ও সোলার রুফটপ গ্রিড",
          },
        ],
      },
      {
        key: "securityLifestyle",
        titleEn: "Security & Lifestyle",
        titleBn: "নিরাপত্তা ও লাইফস্টাইল",
        items: [
          {
            labelEn: "Resort Pool",
            labelBn: "রুফটপ পুল",
            detailEn: "Temperature-Controlled Rooftop Infinity Pool",
            detailBn: "তাপমাত্রা-নিয়ন্ত্রিত রুফটপ ইনফিনিটি পুল",
          },
          {
            labelEn: "Concierge",
            labelBn: "কনসিয়ার্জ ও নিরাপত্তা",
            detailEn: "24/7 Diplomatic-Grade Concierge & Security Command",
            detailBn: "২৪/৭ কনসিয়ার্জ ও কূটনৈতিক মানের নিরাপত্তা",
          },
        ],
      },
    ],
    location: {
      addressEn: "Park Road, Baridhara Diplomatic Zone, Dhaka 1212",
      addressBn: "পার্ক রোড, বারিধারা ডিপ্লোম্যাটিক জোন, ঢাকা ১২১২",
      lat: 23.8022,
      lng: 90.4225,
      ...buildMapUrls(23.8022, 90.4225),
      nearbyLandmarks: [
        {
          nameEn: "Embassy Enclave & Park",
          nameBn: "দূতাবাস এলাকা ও পার্ক",
          distanceEn: "2 min walk",
          distanceBn: "২ মিনিটের হাঁটা পথ",
        },
        {
          nameEn: "American International School",
          nameBn: "আমেরিকান ইন্টারন্যাশনাল স্কুল",
          distanceEn: "3 min drive",
          distanceBn: "৩ মিনিটের পথ",
        },
        {
          nameEn: "Gulshan-2 Circle",
          nameBn: "গুলশান-২ সার্কেল",
          distanceEn: "5 min drive",
          distanceBn: "৫ মিনিটের পথ",
        },
      ],
    },
  },

  "zenki-aurelia-plaza": {
    overview: {
      descriptionEn:
        "Zenki Aurelia Manor brings sunlit, South-facing family apartments to tranquil Uttara Sector 4. Built on a 3-side open corner plot, every residence enjoys abundant cross-ventilation, zero wasted corridor space, and ready-to-move-in convenience.",
      descriptionBn:
        "জেনকি অরেলিয়া ম্যানর শান্তিপূর্ণ উত্তরা সেক্টর ৪-এ দক্ষিণমুখী আলোকিত পারিবারিক অ্যাপার্টমেন্ট নিয়ে নির্মিত। ৩ দিক খোলা কর্নার প্লটে নির্মিত প্রতিটি ফ্ল্যাটে রয়েছে পর্যাপ্ত আলো-বাতাস এবং প্রস্তুত আবাসনের সুবিধা।",
      status: "Ready",
      landAreaEn: "8.5 Katha",
      landAreaBn: "৮.৫ কাঠা",
      buildingHeightEn: "10 Stories (B1 + G + 9)",
      buildingHeightBn: "১০ তলা (বি১ + জি + ৯)",
      totalUnitsEn: "18 Family Apartments",
      totalUnitsBn: "১৮টি পারিবারিক অ্যাপার্টমেন্ট",
      apartmentSizeEn: "1,850 – 2,350 Sq.Ft",
      apartmentSizeBn: "১,৮৫০ – ২,৩৫০ বর্গফুট",
      handoverDateEn: "Ready for Handover",
      handoverDateBn: "হস্তান্তরের জন্য প্রস্তুত",
      facingEn: "South-East Corner",
      facingBn: "দক্ষিণ-পূর্ব কর্নার",
    },
    gallery: {
      exterior: [
        {
          url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80",
          captionEn: "3-Side Open Corner Plot Architecture",
          captionBn: "৩ দিক খোলা কর্নার প্লট স্থাপত্য",
        },
        {
          url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Warm Oak & Terracotta Facade Accents",
          captionBn: "আধুনিক ওয়ার্ম ওক ও ফ্যাসাড ডিজাইন",
        },
      ],
      interior: [
        {
          url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Sunlit Family Living & Dining Flow",
          captionBn: "আলো-বাতাসযুক্ত ফ্যামিলি লিভিং ও ডাইনিং",
        },
        {
          url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Contemporary Modular Kitchen",
          captionBn: "আধুনিক মডিউলার কিচেন",
        },
      ],
    },
    floorPlans: [
      {
        id: "aurelia-type-a",
        labelEn: "Type A - Corner Suite (2,350 Sq.Ft)",
        labelBn: "টাইপ এ - কর্নার স্যুইট (২,৩৫০ বর্গফুট)",
        sizeSqFt: "2,350 Sq.Ft",
        sizeSqFtBn: "২,৩৫০ বর্গফুট",
        bedrooms: "4 Bedrooms",
        bedroomsBn: "৪টি বেডরুম",
        bathrooms: "4 Bathrooms",
        bathroomsBn: "৪টি বাথরুম",
        balconies: "3 Verandas",
        balconiesBn: "৩টি বারান্দা",
        image:
          "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "Natural cross-ventilation across all four bedrooms",
          "Dedicated family lounge + formal dining terrace",
          "Zero wasted corridor layout with generous storage",
        ],
        highlightsBn: [
          "চারটি বেডরুমেই প্রাকৃতিক আলো ও ক্রস-ভেন্টিলেশন",
          "পৃথক ফ্যামিলি লাউঞ্জ ও ফরমাল ডাইনিং টেরেস",
          "অপচয়হীন প্রশস্ত ফ্লোর প্ল্যান ও পর্যাপ্ত স্টোরেজ",
        ],
      },
      {
        id: "aurelia-type-b",
        labelEn: "Type B - Family Home (1,850 Sq.Ft)",
        labelBn: "টাইপ বি - ফ্যামিলি হোম (১,৮৫০ বর্গফুট)",
        sizeSqFt: "1,850 Sq.Ft",
        sizeSqFtBn: "১,৮৫০ বর্গফুট",
        bedrooms: "3 Bedrooms",
        bedroomsBn: "৩টি বেডরুম",
        bathrooms: "3 Bathrooms",
        bathroomsBn: "৩টি বাথরুম",
        balconies: "2 Verandas",
        balconiesBn: "২টি বারান্দা",
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "South-facing master bedroom with wide sunlit veranda",
          "Compact utility balcony attached to kitchen",
          "Dedicated covered car parking slot included",
        ],
        highlightsBn: [
          "দক্ষিণমুখী প্রশস্ত বারান্দাসহ মাস্টার বেডরুম",
          "কিচেন সংযুক্ত ইউটিলিটি বারান্দা",
          "আচ্ছাদিত নিজস্ব গাড়ি পার্কিং সুবিধা",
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
            labelEn: "Structural Audit",
            labelBn: "স্ট্রাকচারাল অডিট",
            detailEn: "BNBC Compliant · Independent Third-Party Audited",
            detailBn: "বিএনবিসি অনুমোদিত · তৃতীয় পক্ষ দ্বারা নিরীক্ষিত",
          },
          {
            labelEn: "Fire Safety",
            labelBn: "অগ্নি-নিরাপত্তা",
            detailEn: "Standby Fire Extinguishers & Wide Escape Stair",
            detailBn: "ফায়ার এক্সটিংগুইশার ও প্রশস্ত জরুরি সিঁড়ি",
          },
        ],
      },
      {
        key: "interiorFinish",
        titleEn: "Interior Finish",
        titleBn: "ইন্টেরিয়র ফিনিশ",
        items: [
          {
            labelEn: "Tiles & Wood",
            labelBn: "টাইলস ও কাঠ",
            detailEn: "24x24 Mirror-Polish Tiles & Seasoned Chittagong Teak",
            detailBn: "মিরর-পলিশ টাইলস ও সিজন্ড চিটাগং সেগুন কাঠ",
          },
          {
            labelEn: "Paint & Finishes",
            labelBn: "পেইন্ট ও ফিনিশ",
            detailEn: "Berger WeatherCoat Exterior & Luxury Silk Interior",
            detailBn: "বার্জার ওয়েদারকোট ও লাক্সারি সিল্ক ইন্টেরিয়র",
          },
        ],
      },
      {
        key: "elevatorsUtilities",
        titleEn: "Elevators & Utilities",
        titleBn: "লিফট ও ইউটিলিটি",
        items: [
          {
            labelEn: "Elevator",
            labelBn: "এলিভেটর",
            detailEn: "8-Passenger High-Efficiency Elevator with ARD",
            detailBn: "এআরডি-যুক্ত ৮ জনের আধুনিক প্যাসেঞ্জার লিফট",
          },
          {
            labelEn: "Power & Sub-Station",
            labelBn: "পাওয়ার ও সাব-স্টেশন",
            detailEn: "Dedicated Sub-Station & Auto-Transfer Generator",
            detailBn: "নিজস্ব সাব-স্টেশন ও অটো-ট্রান্সফার জেনারেটর",
          },
        ],
      },
      {
        key: "securityLifestyle",
        titleEn: "Security & Lifestyle",
        titleBn: "নিরাপত্তা ও লাইফস্টাইল",
        items: [
          {
            labelEn: "Community",
            labelBn: "কমিউনিটি সুবিধা",
            detailEn: "Rooftop Jogging Track, Prayer Room & Community Hall",
            detailBn: "রুফটপ জগিং ট্র্যাক, নামাজের স্থান ও কমিউনিটি হল",
          },
          {
            labelEn: "Security",
            labelBn: "নিরাপত্তা",
            detailEn: "Intercom & 24/7 CCTV Perimeter Grid",
            detailBn: "ইন্টারকম ও ২৪/৭ সিসিটিভি পেরিমিটার গ্রিড",
          },
        ],
      },
    ],
    location: {
      addressEn: "Road 12, Sector 4, Uttara, Dhaka 1230",
      addressBn: "রোড ১২, সেক্টর ৪, উত্তরা, ঢাকা ১২৩০",
      lat: 23.8644,
      lng: 90.4005,
      ...buildMapUrls(23.8644, 90.4005),
      nearbyLandmarks: [
        {
          nameEn: "Uttara Sector 4 Park",
          nameBn: "উত্তরা সেক্টর ৪ পার্ক",
          distanceEn: "2 min walk",
          distanceBn: "২ মিনিটের হাঁটা পথ",
        },
        {
          nameEn: "Metro Rail Uttara South Station",
          nameBn: "মেট্রোরেল উত্তরা দক্ষিণ স্টেশন",
          distanceEn: "5 min drive",
          distanceBn: "৫ মিনিটের পথ",
        },
        {
          nameEn: "Hazrat Shahjalal Int'l Airport",
          nameBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
          distanceEn: "8 min drive",
          distanceBn: "৮ মিনিটের পথ",
        },
      ],
    },
  },

  "bts-purbachal-estates": {
    overview: {
      descriptionEn:
        "Zenki Greenview Estates is a master-planned, gated freehold land township along the Purbachal Express Corridor. Featuring 100ft wide boulevards, underground electrical and fiber utilities, a lakefront promenade, and 100% mutation-ready legal clarity, it is engineered for generational wealth and custom villa living.",
      descriptionBn:
        "জেনকি গ্রিনভিউ এস্টেটস পূর্বাচল এক্সপ্রেস করিডোর সংলগ্ন একটি শতভাগ নিষ্কণ্টক, গেটেড মাস্টার-প্ল্যানড ল্যান্ড টাউনশিপ। ১০০ ফুট প্রশস্ত বুলেভার্ড, ভূগর্ভস্থ বিদ্যুৎ ও ফাইবার নেটওয়ার্ক এবং লেকফ্রন্ট প্রমেনাডসহ এটি দীর্ঘমেয়াদি বিনিয়োগ ও নিজস্ব ভিলা নির্মাণের জন্য আদর্শ।",
      status: "Upcoming",
      landAreaEn: "120 Bigha Township",
      landAreaBn: "১২০ বিঘা টাউনশিপ",
      buildingHeightEn: "Gated Master-Planned Township",
      buildingHeightBn: "গেটেড মাস্টার-প্ল্যানড টাউনশিপ",
      totalUnitsEn: "280 Freehold Plots",
      totalUnitsBn: "২৮০টি ফ্রিহোল্ড প্লট",
      apartmentSizeEn: "5, 7.5 & 10 Katha Plots",
      apartmentSizeBn: "৫, ৭.৫ ও ১০ কাঠা প্লট",
      handoverDateEn: "Phase-1: Dec 2026",
      handoverDateBn: "ফেজ-১: ডিসেম্বর ২০২৬",
      facingEn: "North, South & Lakefront",
      facingBn: "উত্তর, দক্ষিণ ও লেকফ্রন্ট",
    },
    gallery: {
      exterior: [
        {
          url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Lush Green Master-Planned Landscape",
          captionBn: "সবুজ ও পরিবেশবান্ধব মাস্টার-প্ল্যানড ল্যান্ডস্কেপ",
        },
        {
          url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
          captionEn: "100ft Wide Tree-Lined Internal Boulevards",
          captionBn: "১০০ ফুট প্রশস্ত বৃক্ষশোভিত অভ্যন্তরীণ সড়ক",
        },
      ],
      interior: [
        {
          url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Sample Custom Villa Architecture",
          captionBn: "নমুনা কাস্টম ভিলা স্থাপত্য",
        },
        {
          url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
          captionEn: "Residents' Clubhouse & Sports Complex",
          captionBn: "রেসিডেন্টস ক্লাবহাউস ও স্পোর্টস কমপ্লেক্স",
        },
      ],
    },
    floorPlans: [
      {
        id: "purbachal-5-katha",
        labelEn: "5 Katha Residential Plot (3,600 Sq.Ft)",
        labelBn: "৫ কাঠা আবাসিক প্লট (৩,৬০০ বর্গফুট)",
        sizeSqFt: "5 Katha (3,600 Sq.Ft)",
        sizeSqFtBn: "৫ কাঠা (৩,৬০০ বর্গফুট)",
        bedrooms: "Custom Duplex / G+6",
        bedroomsBn: "কাস্টম ডুপ্লেক্স / জি+৬",
        bathrooms: "Full Utility Ready",
        bathroomsBn: "সম্পূর্ণ ইউটিলিটি প্রস্তুত",
        balconies: "40ft Front Road",
        balconiesBn: "৪০ ফুট ফ্রন্ট রোড",
        image:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "100% mutation-ready freehold deed with instant demarcation",
          "Underground power, water, and fiber-optic ducting at plot boundary",
          "Walking distance to central mosque and green lake park",
        ],
        highlightsBn: [
          "তাৎক্ষণিক সীমানা নির্ধারণসহ শতভাগ মিউটেশন-রেডি দলিল",
          "প্লটের সীমানায় ভূগর্ভস্থ বিদ্যুৎ, পানি ও ফাইবার-অপটিক লাইন",
          "কেন্দ্রীয় মসজিদ ও লেক পার্কের হাঁটা দূরত্বে অবস্থান",
        ],
      },
      {
        id: "purbachal-10-katha",
        labelEn: "10 Katha Lakefront Estate (7,200 Sq.Ft)",
        labelBn: "১০ কাঠা লেকফ্রন্ট এস্টেট (৭,২০০ বর্গফুট)",
        sizeSqFt: "10 Katha (7,200 Sq.Ft)",
        sizeSqFtBn: "১০ কাঠা (৭,২০০ বর্গফুট)",
        bedrooms: "Signature Villa / Commercial",
        bedroomsBn: "সিগনেচার ভিলা / বাণিজ্যিক",
        bathrooms: "100ft Avenue Access",
        bathroomsBn: "১০০ ফুট এভিনিউ সংযোগ",
        balconies: "Lakefront Promenade",
        balconiesBn: "লেকফ্রন্ট প্রমেনাড",
        image:
          "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1400&q=80",
        highlightsEn: [
          "Prime corner lakefront frontage along 100ft main boulevard",
          "Geotechnically stabilized soil ready for immediate construction",
          "Ideal for signature private estates or institutional headquarters",
        ],
        highlightsBn: [
          "১০০ ফুট প্রধান বুলেভার্ড ও লেকফ্রন্ট কর্নার ফ্রন্টেজ",
          "তাৎক্ষণিক নির্মাণের জন্য জিওটেকনিক্যালি স্থিতিশীল মাটি",
          "প্রাইভেট এস্টেট বা প্রাতিষ্ঠানিক ভবনের জন্য আদর্শ",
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
            labelEn: "Soil & Grading",
            labelBn: "মাটি ও গ্রেডিং",
            detailEn: "Geotechnical Soil Stabilization & Flood-Free Elevation",
            detailBn: "জিওটেকনিক্যাল সয়েল স্ট্যাবিলাইজেশন ও বন্যামুক্ত উচ্চতা",
          },
          {
            labelEn: "Legal Clarity",
            labelBn: "আইনি স্বচ্ছতা",
            detailEn: "100% Mutation-Ready, RAJUK-Aligned Master Layout",
            detailBn: "শতভাগ মিউটেশন-রেডি ও রাজউক-সম্মত মাস্টার লেআউট",
          },
        ],
      },
      {
        key: "interiorFinish",
        titleEn: "Infrastructure & Roads",
        titleBn: "অবকাঠামো ও সড়ক",
        items: [
          {
            labelEn: "Road Network",
            labelBn: "সড়ক নেটওয়ার্ক",
            detailEn: "100ft Main Boulevard & 40-60ft Carpeted Internal Roads",
            detailBn: "১০০ ফুট মূল বুলেভার্ড ও ৪০-৬০ ফুট অভ্যন্তরীণ সড়ক",
          },
          {
            labelEn: "Drainage",
            labelBn: "ড্রেনেজ ব্যবস্থা",
            detailEn: "Engineered Underground Stormwater Drainage Network",
            detailBn: "পরিকল্পিত ভূগর্ভস্থ স্টর্মওয়াটার ড্রেনেজ নেটওয়ার্ক",
          },
        ],
      },
      {
        key: "elevatorsUtilities",
        titleEn: "Utilities & Grid",
        titleBn: "ইউটিলিটি ও গ্রিড",
        items: [
          {
            labelEn: "Power & Fiber",
            labelBn: "বিদ্যুৎ ও ফাইবার",
            detailEn: "100% Underground Electrical & Fiber-Optic Ducts",
            detailBn: "শতভাগ ভূগর্ভস্থ বিদ্যুৎ ও ফাইবার-অপটিক ডাক্ট",
          },
          {
            labelEn: "Water Supply",
            labelBn: "পানি সরবরাহ",
            detailEn: "Dedicated Deep Tube-Well & Overhead Reservoir",
            detailBn: "নিজস্ব গভীর নলকূপ ও ওভারহেড রিজার্ভার",
          },
        ],
      },
      {
        key: "securityLifestyle",
        titleEn: "Security & Lifestyle",
        titleBn: "নিরাপত্তা ও লাইফস্টাইল",
        items: [
          {
            labelEn: "Community Zones",
            labelBn: "কমিউনিটি জোন",
            detailEn: "Clubhouse, Sports Complex, Mosque & School Zone",
            detailBn: "ক্লাবহাউস, স্পোর্টস কমপ্লেক্স, মসজিদ ও স্কুল জোন",
          },
          {
            labelEn: "Gated Security",
            labelBn: "গেটেড নিরাপত্তা",
            detailEn: "24/7 Perimeter Boundary Wall & Guarded Checkpoints",
            detailBn: "২৪/৭ সীমানা প্রাচীর ও প্রহরী চেকপোস্ট",
          },
        ],
      },
    ],
    location: {
      addressEn: "Sector 18 Corridor, Purbachal New Town, Dhaka",
      addressBn: "সেক্টর ১৮ করিডোর, পূর্বাচল নিউ টাউন, ঢাকা",
      lat: 23.8511,
      lng: 90.5112,
      ...buildMapUrls(23.8511, 90.5112),
      nearbyLandmarks: [
        {
          nameEn: "300ft Purbachal Express Highway",
          nameBn: "৩০০ ফুট পূর্বাচল এক্সপ্রেস হাইওয়ে",
          distanceEn: "2 min drive",
          distanceBn: "২ মিনিটের পথ",
        },
        {
          nameEn: "Kuril Flyover / Bashundhara",
          nameBn: "কুড়িল ফ্লাইওভার / বসুন্ধরা",
          distanceEn: "10 min drive",
          distanceBn: "১০ মিনিটের পথ",
        },
        {
          nameEn: "Bangabandhu Tri-Tower Zone",
          nameBn: "পূর্বাচল সেন্ট্রাল বিজনেস ডিস্ট্রিক্ট",
          distanceEn: "6 min drive",
          distanceBn: "৬ মিনিটের পথ",
        },
      ],
    },
  },
};
