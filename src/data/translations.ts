export type Language = "en" | "bn";

export type PropertyCategory = "residential" | "commercial" | "land";
export type PropertyStatusKey = "ongoing" | "upcoming" | "ready";

export interface PropertyItem {
  id: string;
  category: PropertyCategory;
  status: PropertyStatusKey;
  image: string;
  title: string;
  location: string;
  stories: string;
  unitSize: string;
  specs: string[];
  summary: string;
  floorHighlights: string[];
  seismicStandard: string;
  amenities: string[];
}

export interface GlobalInspirationItem {
  id: string;
  name: string;
  city: string;
  heightOrTag: string;
  image: string;
  inspiration: string;
  takeawayTitle: string;
  takeawayDesc: string;
  engineeringTag: string;
}

export const translations = {
  en: {
    brand: {
      bts: "BTS",
      ltd: "Developer's Ltd.",
      tagline: "Real Estate & Housing",
      groupSub: "BTS Developer's Ltd.",
    },
    nav: {
      residences: "Properties",
      inspirations: "Global Vision",
      about: "About Us",
      careers: "Careers",
      contact: "Contact",
      portal: "Client Portal",
    },
    hero: {
      eyebrow: "BTS Developer's LTD · Real Estate & Construction",
      headline: "Real Estate & Landmark Architecture.",
      subtitle: "Residential estates and commercial towers built for generations.",
      locationBadge: "Feni · Safe & Quality Housing",
      scrollCue: "Scroll to Explore",
      skip: "Skip",
      beats: [
        {
          num: "01 / 07",
          tag: "00:00 – 00:06",
          title: "Deep Piling & Site Prep",
          desc: "Precision geotechnical engineering and deep bored piling lay the groundwork for a lasting landmark.",
        },
        {
          num: "02 / 07",
          tag: "00:06 – 00:12",
          title: "Foundation & Structural Core",
          desc: "High-strength reinforced concrete mat foundations and the central core engineered for seismic resilience.",
        },
        {
          num: "03 / 07",
          tag: "00:12 – 00:18",
          title: "Grand Double-Height Podium",
          desc: "An expansive arrival plaza, sculptural glass lobby, and cantilevered canopy anchor the tower's base.",
        },
        {
          num: "04 / 07",
          tag: "00:18 – 00:24",
          title: "Vertical Floor-by-Floor Rise",
          desc: "Precision-engineered concrete slabs and columns ascend steadily story by story into the skyline.",
        },
        {
          num: "05 / 07",
          tag: "00:24 – 00:32",
          title: "Glass Facade & Bronze Fins",
          desc: "Floor-to-ceiling reflective sapphire glass and charcoal-bronze vertical fins frame panoramic daylight.",
        },
        {
          num: "06 / 07",
          tag: "00:32 – 00:41",
          title: "Sky-Gardens & Green Terraces",
          desc: "Layered landscaped terraces and a rooftop sky-garden bring serene greenery into the heart of the city.",
        },
        {
          num: "07 / 07",
          tag: "00:41 – 00:45",
          title: "Completed Iconic Tower",
          desc: "Crowned with warm architectural lighting and a finished glass-and-bronze facade, the landmark stands complete.",
        },
      ],
    },
    legacyStrip: {
      items: [
        {
          target: 2007,
          suffix: "",
          isYear: true,
          label: "Established",
          subLabel: "Started Journey in Feni",
        },
        {
          target: 19,
          suffix: "+",
          isYear: false,
          label: "Years of Experience",
          subLabel: "Trust & Reliability",
        },
        {
          target: 3,
          suffix: "",
          isYear: false,
          label: "Featured Projects",
          subLabel: "Prime Locations in Feni",
        },
        {
          target: 100,
          suffix: "%",
          isYear: false,
          label: "Clear Documentation",
          subLabel: "On-Time Handover Commitment",
        },
      ],
    },
    properties: {
      eyebrow: "SIGNATURE PORTFOLIO",
      heading: "Landmark Properties & Developments",
      sub: "Thoughtfully engineered residential apartments, commercial towers, and prime estates designed for generational value.",
      filters: {
        all: "All Projects",
        residential: "Residential",
        commercial: "Commercial",
        land: "Land & Estates",
      },
      status: {
        ongoing: "Ongoing",
        upcoming: "Upcoming",
        ready: "Ready for Handover",
      },
      cta: "View Project Details",
      labels: {
        stories: "Total Stories",
        unitSize: "Unit / Plot Size",
        location: "Location",
        floorHighlights: "Architectural & Floor Highlights",
        seismicStandard: "Structural & BNBC Standard",
        amenities: "Signature Amenities",
        bookVisit: "Book Site Visit",
        closeModal: "Close Dossier",
        replayFilm: "Replay 3D Film",
      },
      items: [
        {
          id: "bts-home-garden",
          category: "residential" as PropertyCategory,
          status: "ongoing" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
          title: "Home Garden",
          location: "Feni Sadar Hospital Mor, Beside Roushan Party Center, Feni",
          stories: "Modern Residential Building",
          unitSize: "Modern Family Apartments",
          specs: ["Superior Materials", "Clear Documentation", "Civic Amenities"],
          summary:
            "A safe, comfortable, and quality residential development at Feni Sadar Hospital Mor, beside Roushan Party Center, designed with modern architecture and planned management.",
          floorHighlights: [
            "Well-ventilated family apartments with contemporary architectural layout",
            "Quality construction materials and strict site supervision",
            "Transparent land and flat documentation with on-time handover",
          ],
          seismicStandard: "BNBC Compliant Structure · Quality Materials & Planned Engineering",
          amenities: [
            "24/7 Security & Intercom System",
            "Generator & Elevator Support",
            "Modern Civic & Utility Facilities",
            "Dedicated Car Parking",
          ],
        },
        {
          id: "bts-shopno-bilash",
          category: "residential" as PropertyCategory,
          status: "ready" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
          title: "Shopno Bilash",
          location: "Khajuria, Adalat Para, Ajmeri Begum Road, Feni",
          stories: "Planned Residential Project",
          unitSize: "Spacious Residential Flats",
          specs: ["Peaceful Neighborhood", "On-Time Handover", "Modern Design"],
          summary:
            "Located in Khajuria, Adalat Para on Ajmeri Begum Road, Feni, Shopno Bilash turns every family's dream address into reality with comfort, safety, and quality craftsmanship.",
          floorHighlights: [
            "Thoughtful floorplans maximizing natural light and airflow",
            "High-grade finishing materials for lasting durability",
            "Complete legal clarity and hassle-free ownership transfer",
          ],
          seismicStandard: "BNBC Compliant · High-Grade Construction Materials",
          amenities: [
            "Peaceful Residential Environment",
            "24/7 Water & Power Backup",
            "Modern Elevator & Fire Safety",
            "Rooftop Community Space",
          ],
        },
        {
          id: "bts-tower",
          category: "commercial" as PropertyCategory,
          status: "ongoing" as PropertyStatusKey,
          image: "/flagship-tower.jpg",
          title: "BTS Tower",
          location: "Mohipal, Chowdhury Bari Road, Adjacent to Maksudur Rahman Road, Feni",
          stories: "Signature Multi-Story Tower",
          unitSize: "Residential & Commercial Spaces",
          specs: ["Prime Mohipal Location", "Contemporary Architecture", "Planned Management"],
          summary:
            "Situated at Mohipal on Chowdhury Bari Road adjacent to Maksudur Rahman Road, Feni, BTS Tower brings modern architectural standards and dependable construction to a prime urban hub.",
          floorHighlights: [
            "Strategic Mohipal connectivity with easy access to major roads",
            "Modern architectural facade and durable structural engineering",
            "Designed with essential civic amenities for comfortable living and business",
          ],
          seismicStandard: "BNBC Compliant · Quality-Tested Materials & Supervision",
          amenities: [
            "High-Speed Elevator & Backup Power",
            "24/7 CCTV & Security Management",
            "Dedicated Parking & Reception",
            "Fire Safety & Modern Utilities",
          ],
        },
      ] as PropertyItem[],
    },
    inspirations: {
      eyebrow: "GLOBAL BENCHMARKS",
      heading: "Inspired by the World's Greatest Skylines",
      sub: "From Dubai's Burj Khalifa to Singapore and London, we study the world's finest architectural marvels to bring global engineering precision to Bangladesh.",
      takeawayLabel: "How It Inspires Our Engineering",
      selectHint: "Select any landmark to inspect our engineering takeaway",
      items: [
        {
          id: "burj-khalifa",
          name: "Burj Khalifa",
          city: "Dubai, UAE",
          heightOrTag: "828m · World's Tallest Icon",
          image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
          inspiration:
            "Aerodynamic setback engineering, high-strength core stability, and vertical skyline authority.",
          takeawayTitle: "Bundled Core Stability & Deep Bored Piling",
          takeawayDesc:
            "Just as Burj Khalifa's Y-shaped bundled tube resists extreme wind shear, BTS Developer's LTD designs reinforced concrete shear cores anchored by deep friction piles to achieve superior lateral stability under Zone-4 seismic loads.",
          engineeringTag: "Deep Piling · Shear Core",
        },
        {
          id: "museum-of-future",
          name: "Museum of the Future & Downtown Skyline",
          city: "Dubai, UAE",
          heightOrTag: "Sculptural Steel & Glass",
          image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80",
          inspiration:
            "Seamless sculptural facades, futuristic sustainability, and precision cladding.",
          takeawayTitle: "Precision Cladding & Solar-Responsive Facades",
          takeawayDesc:
            "Dubai's modern skyline demonstrates how parametric precision reduces solar heat gain. We apply CNC-calibrated composite cladding and shaded architectural fins to keep Dhaka interiors cool and energy-efficient.",
          engineeringTag: "Precision Cladding · Sustainability",
        },
        {
          id: "marina-bay-sands",
          name: "Marina Bay Sands",
          city: "Singapore",
          heightOrTag: "SkyPark Cantilever",
          image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80",
          inspiration:
            "Elevated rooftop sky-gardens, cantilevered infinity decks, and integrated luxury living.",
          takeawayTitle: "Elevated Sky-Gardens & Cantilevered Terraces",
          takeawayDesc:
            "Taking cues from Singapore's vertical greenery, we transform rooftops and upper setbacks into landscaped sky-lounges, walking decks, and private cantilevered terraces that bring nature high above the city.",
          engineeringTag: "Sky-Gardens · Cantilever Design",
        },
        {
          id: "the-shard",
          name: "The Shard",
          city: "London, UK",
          heightOrTag: "310m · Low-E Glass Spire",
          image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
          inspiration:
            "Ultra-clear Low-E glass curtain walls maximizing natural daylight and thermal comfort.",
          takeawayTitle: "Acoustic Low-E Double Glazing",
          takeawayDesc:
            "Inspired by The Shard's crystalline triple-aspect glazing, our towers use double-glazed Low-E glass units that flood living salons with natural daylight while blocking UV heat and urban street noise.",
          engineeringTag: "Low-E Glass · Daylight",
        },
        {
          id: "one-wtc",
          name: "One World Trade Center",
          city: "New York, USA",
          heightOrTag: "541m · Reinforced Core",
          image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1200&q=80",
          inspiration:
            "Next-generation structural safety, reinforced core engineering, and timeless civic presence.",
          takeawayTitle: "Life-Safety Core & Zone-4 Seismic Resilience",
          takeawayDesc:
            "Following One World Trade Center's life-safety benchmark, every BTS structure integrates pressurized fire-escape stairwells, redundant MEP risers, and high-ductility Grade-72W steel reinforcement.",
          engineeringTag: "Zone-4 Safety · Fire Core",
        },
      ] as GlobalInspirationItem[],
    },
    about: {
      eyebrow: "BTS DEVELOPER'S LTD. · SINCE 2007 IN FENI",
      heading: "19 Years of Trust & Quality Housing.",
      desc: "Starting its journey from Feni in 2007, BTS Developer's Ltd. has been working with trust and reliability in Feni's housing sector with 19 years of experience. We combine modern architecture, superior materials, and planned management to turn every family's dream address into reality.",
      visionTitle: "Our Vision",
      visionText:
        "To establish ourselves as the most trusted and reliable developer company across Bangladesh.",
      missionTitle: "Our Mission",
      missionText:
        "To ensure safe and worry-free housing for every family through transparent documentation, superior construction materials, quality workmanship, and on-time project handover.",
      valuesTitle: "What We Do",
      values: [
        "Residential Building Construction",
        "Modern Flat Sales",
        "Land Development & Planned Housing Projects",
        "Transparent Documentation & Trust",
      ],
      metrics: [
        { value: "Since 2007", label: "Started in Feni" },
        { value: "19+ Years", label: "Housing Experience" },
        { value: "100% Clear", label: "Transparent Documents" },
        { value: "On-Time", label: "Handover Commitment" },
      ],
      pillarsHeading: "Why BTS Developer's?",
      pillars: [
        {
          title: "Experience",
          desc: "Long-standing practical experience in housing construction since 2007.",
        },
        {
          title: "Transparent Documentation",
          desc: "Ensuring complete transparency in all land and flat related matters.",
        },
        {
          title: "On-Time Handover",
          desc: "Commitment to handing over every project within the promised timeframe.",
        },
        {
          title: "Superior Materials",
          desc: "Using quality materials to strictly maintain construction standards.",
        },
        {
          title: "Modern Amenities",
          desc: "Harmonizing contemporary design with essential civic facilities.",
        },
      ],
    },
    process: {
      eyebrow: "HOW WE BUILD",
      heading: "Precision at Every Milestone",
      steps: [
        {
          num: "01",
          title: "Feasibility & Planning",
          desc: "Soil testing, legal verification, and architectural master planning.",
        },
        {
          num: "02",
          title: "Structural Engineering",
          desc: "BNBC & Zone-4 seismic design with deep piling and core reinforcement.",
        },
        {
          num: "03",
          title: "Quality Construction",
          desc: "Strict supervision using certified steel, ready-mix concrete, and modern MEP.",
        },
        {
          num: "04",
          title: "Turnkey Handover",
          desc: "Complete interior finishing, timely handover, and dedicated after-sales care.",
        },
      ],
    },
    contact: {
      eyebrow: "GET IN TOUCH",
      heading: "Schedule a Private Consultation",
      sub: "Speak directly with our real estate advisors regarding apartments, commercial spaces, or joint-venture land development.",
      name: "Full Name",
      phone: "Phone Number",
      email: "Email Address",
      interest: "Project Interest",
      message: "Your Message",
      submit: "Request Consultation",
      success: "Thank you. Our advisory team will contact you shortly.",
      officeCardTitle: "Feni Head Office",
      officeAddressLabel: "Headquarters",
      officeAddress: "Feni Sadar, Feni, Bangladesh",
      phoneLabel: "Direct Advisory Lines",
      phones: ["+880 1823-935454", "+880 1611-303375"],
      emailLabel: "Official Email",
      hoursLabel: "Visiting Hours",
      hours: "Saturday – Thursday · 10:00 AM – 7:00 PM",
      mapTitle: "Feni · Residential & Housing Hub",
      mapSub: "Private parking and architectural model gallery available for scheduled visits.",
      selectPlaceholder: "Select a project or inquiry type",
      jointVentureOption: "Joint-Venture Land Development",
      namePlaceholder: "e.g., Tariqul Islam",
      phonePlaceholder: "+880 1XXX-XXXXXX",
      emailPlaceholder: "name@company.com",
      messagePlaceholder: "Tell us about your preferred unit size, budget, or visit schedule...",
      validationRequired: "Please fill in your name, phone number, and email address.",
      validationEmail: "Please enter a valid email address.",
      sendAnother: "Submit Another Inquiry",
    },
    footer: {
      rights: "All rights reserved.",
      group: "BTS Developer's Ltd.",
      exploreTitle: "Explore",
      developmentsTitle: "What We Do",
      contactTitle: "Contact",
      devItems: [
        "Residential Building Construction",
        "Modern Flat Sales",
        "Land Development",
        "Planned Housing Projects",
      ],
      bottomTag: "Residential · Commercial · Infrastructure",
    },
  },
  bn: {
    brand: {
      bts: "BTS",
      ltd: "Developer's Ltd.",
      tagline: "আধুনিক আবাসন ও নির্মাণ",
      groupSub: "BTS Developer's Ltd.",
    },
    nav: {
   
      residences: "সকল প্রকল্প",
      inspirations: "বিশ্বমানের স্থাপত্য",
      about: "আমাদের সম্পর্কে",
      careers: "ক্যারিয়ার",
      contact: "যোগাযোগ",
      portal: "ক্লায়েন্ট পোর্টাল",
    },
    hero: {
      eyebrow: "বিটিএস ডেভেলপারস লিমিটেড · রিয়েল এস্টেট ও নির্মাণ",
      headline: "আধুনিক রিয়েল এস্টেট ও অনন্য স্থাপত্য।",
      subtitle: "প্রজন্মের পর প্রজন্মের জন্য নির্মিত নিরাপদ আবাসিক ও বাণিজ্যিক ভবন।",
      locationBadge: "ফেনী · নিরাপদ ও মানসম্মত আবাসন",
      scrollCue: "স্ক্রল করে দেখুন",
      skip: "স্কিপ",
      beats: [
        {
          num: "০১ / ০৭",
          tag: "০০:০০ – ০০:০৬",
          title: "গভীর পাইলিং ও সাইট প্রস্তুতি",
          desc: "সুদৃঢ় ভূ-প্রকৌশল ও গভীর বোরড পাইলিংয়ের মাধ্যমে শুরু হয় একটি নিরাপদ ও দীর্ঘস্থায়ী স্থাপনার ভিত্তি।",
        },
        {
          num: "০২ / ০৭",
          tag: "০০:০৬ – ০০:১২",
          title: "ফাউন্ডেশন ও আরসিসি কোর",
          desc: "উচ্চ-শক্তির রিইনফোর্সড কংক্রিট ম্যাট ফাউন্ডেশন ও সেন্ট্রাল স্ট্রাকচারাল কোর নিশ্চিত করে সর্বোচ্চ ভূমিকম্প-সহনশীলতা।",
        },
        {
          num: "০৩ / ০৭",
          tag: "০০:১২ – ০০:১৮",
          title: "গ্র্যান্ড ডাবল-হাইট পোডিয়াম",
          desc: "প্রশস্ত আগমনী প্লাজা, নান্দনিক লবি ও ক্যান্টিলিভার্ড ক্যানোপি দিয়ে গড়ে উঠছে টাওয়ারের অভিজাত প্রবেশদ্বার।",
        },
        {
          num: "০৪ / ০৭",
          tag: "০০:১৮ – ০০:২৪",
          title: "ধাপে ধাপে ফ্লোর স্ট্রাকচার",
          desc: "নিখুঁত জ্যামিতিক পরিমাপ ও আধুনিক টাওয়ার ক্রেনের সমন্বয়ে প্রতিটি তলা উঠে যাচ্ছে আকাশের দিকে।",
        },
        {
          num: "০৫ / ০৭",
          tag: "০০:২৪ – ০০:৩২",
          title: "গ্লাস কার্টেন ওয়াল ও ব্রোঞ্জ ফিন",
          desc: "তাপ-নিরোধক স্যাফায়ার গ্লাস ও চারকোল-ব্রোঞ্জ ভার্টিক্যাল ফিন টাওয়ারে যোগ করে আধুনিক আভিজাত্য ও প্রাকৃতিক আলো।",
        },
        {
          num: "০৬ / ০৭",
          tag: "০০:৩২ – ০০:৪১",
          title: "স্কাই-গার্ডেন ও গ্রিন টেরেস",
          desc: "প্রতিটি স্তরে সাজানো সবুজ টেরেস ও রুফটপ গার্ডেন শহরের বুকে এনে দেয় প্রশান্ত প্রকৃতির ছোঁয়া।",
        },
        {
          num: "০৭ / ০৭",
          tag: "০০:৪১ – ০০:৪৫",
          title: "পরিপূর্ণ আইকনিক টাওয়ার",
          desc: "আলোকিত স্কাই-ক্রাউন ও সম্পূর্ণ গ্লাস-ব্রোঞ্জ ফ্যাসাডসহ মাথা তুলে দাঁড়ায় আগামী প্রজন্মের এক অনন্য স্থাপত্য।",
        },
      ],
    },
    legacyStrip: {
      items: [
        {
          target: 2007,
          suffix: "",
          isYear: true,
          label: "প্রতিষ্ঠাকাল",
          subLabel: "ফেনী থেকে যাত্রা শুরু",
        },
        {
          target: 19,
          suffix: "+",
          isYear: false,
          label: "বছরের অভিজ্ঞতা",
          subLabel: "আস্থা ও নির্ভরযোগ্যতা",
        },
        {
          target: 3,
          suffix: "",
          isYear: false,
          label: "আমাদের প্রকল্প",
          subLabel: "ফেনীর প্রাইম লোকেশনে",
        },
        {
          target: 100,
          suffix: "%",
          isYear: false,
          label: "স্বচ্ছ কাগজপত্র",
          subLabel: "সময়নিষ্ঠ হস্তান্তরের অঙ্গীকার",
        },
      ],
    },
    properties: {
      eyebrow: "আমাদের প্রকল্পসমূহ",
      heading: "আধুনিক আবাসিক ও বাণিজ্যিক প্রপার্টিজ",
      sub: "নিরাপদ কাঠামো, আধুনিক স্থাপত্য এবং দীর্ঘমেয়াদি বিনিয়োগের নিশ্চয়তায় নির্মিত আমাদের নির্বাচিত আবাসিক ও বাণিজ্যিক প্রকল্পসমূহ।",
      filters: {
        all: "সকল প্রকল্প",
        residential: "আবাসিক",
        commercial: "বাণিজ্যিক",
        land: "ল্যান্ড ও এস্টেট",
      },
      status: {
        ongoing: "চলমান",
        upcoming: "আসন্ন",
        ready: "হস্তান্তরের জন্য প্রস্তুত",
      },
      cta: "বিস্তারিত দেখুন",
      labels: {
        stories: "মোট তলা",
        unitSize: "আয়তন (বর্গফুট / কাঠা)",
        location: "অবস্থান",
        floorHighlights: "স্থাপত্য ও ফ্লোরের বিশেষত্ব",
        seismicStandard: "স্ট্রাকচারাল ও বিএনবিসি মানদণ্ড",
        amenities: "প্রিমিয়াম সুবিধাসমূহ",
        bookVisit: "সাইট ভিজিট বুক করুন",
        closeModal: "বন্ধ করুন",
        replayFilm: "৩ডি ভিডিও পুনরায় দেখুন",
      },
      items: [
        {
          id: "bts-home-garden",
          category: "residential" as PropertyCategory,
          status: "ongoing" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
          title: "হোম গার্ডেন",
          location: "ফেনী সদর হসপিটাল মোড়, রৌশ্বান পার্টি সেন্টারের পাশে, ফেনী",
          stories: "আধুনিক আবাসিক ভবন",
          unitSize: "আধুনিক পারিবারিক ফ্ল্যাট",
          specs: ["উন্নত নির্মাণসামগ্রী", "স্বচ্ছ কাগজপত্র", "নাগরিক সুযোগ-সুবিধা"],
          summary:
            "ফেনী সদর হসপিটাল মোড়, রৌশ্বান পার্টি সেন্টারের পাশে আধুনিক স্থাপত্য, উন্নত নির্মাণসামগ্রী এবং পরিকল্পিত ব্যবস্থাপনার সমন্বয়ে নির্মিত নিরাপদ ও আরামদায়ক আবাসন প্রকল্প।",
          floorHighlights: [
            "সময়োপযোগী ডিজাইন ও পর্যাপ্ত প্রাকৃতিক আলো-বাতাসযুক্ত ফ্লোর প্ল্যান",
            "নির্মাণের গুণগত মান বজায় রাখতে মানসম্মত উপকরণ ব্যবহার",
            "জমি ও ফ্ল্যাট সংক্রান্ত স্বচ্ছ কাগজপত্র ও সময়নিষ্ঠ হস্তান্তর",
          ],
          seismicStandard: "বিএনবিসি অনুমোদিত কাঠামো · উন্নত নির্মাণসামগ্রী ও দক্ষ তদারকি",
          amenities: [
            "২৪/৭ নিরাপত্তা ও ইন্টারকম ব্যবস্থা",
            "লিফট ও সার্বক্ষণিক জেনারেটর ব্যাকআপ",
            "প্রয়োজনীয় আধুনিক নাগরিক সুবিধা",
            "নির্ধারিত গাড়ি পার্কিং ব্যবস্থা",
          ],
        },
        {
          id: "bts-shopno-bilash",
          category: "residential" as PropertyCategory,
          status: "ready" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
          title: "স্বপ্ন বিলাস",
          location: "খাজুরিয়া, আদালত পাড়া, আজমেরী বেগম সড়ক, ফেনী",
          stories: "পরিকল্পিত আবাসিক প্রকল্প",
          unitSize: "প্রশস্ত ও আধুনিক ফ্ল্যাট",
          specs: ["নিরিবিলি পরিবেশ", "সময়নিষ্ঠ হস্তান্তর", "আধুনিক ডিজাইন"],
          summary:
            "খাজুরিয়া, আদালত পাড়া, আজমেরী বেগম সড়ক, ফেনীতে অবস্থিত স্বপ্ন বিলাস প্রতিটি পরিবারের স্বপ্নের ঠিকানাকে বাস্তবে রূপ দিতে নিরাপদ, আরামদায়ক ও মানসম্মত আবাসন নিশ্চিত করে।",
          floorHighlights: [
            "পরিবারের আরামদায়ক বসবাসের জন্য সুপরিকল্পিত ও প্রশস্ত ফ্লোরপ্ল্যান",
            "দীর্ঘস্থায়ী মান নিশ্চিত করতে উন্নত নির্মাণসামগ্রী ও ফিনিশিং",
            "শতভাগ স্বচ্ছ কাগজপত্র এবং ঝামেলামুক্ত মালিকানা হস্তান্তর",
          ],
          seismicStandard: "বিএনবিসি অনুমোদিত · মানসম্মত নির্মাণসামগ্রী ও প্রকৌশল মান",
          amenities: [
            "শান্ত ও নিরাপদ আবাসিক পরিবেশ",
            "২৪/৭ পানি ও বিদ্যুৎ ব্যাকআপ",
            "আধুনিক লিফট ও অগ্নিনির্বাপণ ব্যবস্থা",
            "রুফটপ ও কমিউনিটি সুবিধা",
          ],
        },
        {
          id: "bts-tower",
          category: "commercial" as PropertyCategory,
          status: "ongoing" as PropertyStatusKey,
          image: "/flagship-tower.jpg",
          title: "বিটিএস টাওয়ার",
          location: "মহিপাল, চৌধুরী বাড়ি সড়ক, মকছেদুর রহমান সড়ক সংলগ্ন, ফেনী।",
          stories: "বহুতল আধুনিক টাওয়ার",
          unitSize: "আবাসিক ও বাণিজ্যিক স্পেস",
          specs: ["মহিপাল প্রাইম লোকেশন", "আধুনিক স্থাপত্য", "পরিকল্পিত ব্যবস্থাপনা"],
          summary:
            "মহিপাল, চৌধুরী বাড়ি সড়ক, মকছেদুর রহমান সড়ক সংলগ্ন, ফেনীতে অবস্থিত বিটিএস টাওয়ার আধুনিক স্থাপত্যশৈলী ও নির্ভরযোগ্য নির্মাণের অনন্য সমন্বয়।",
          floorHighlights: [
            "মহিপালের গুরুত্বপূর্ণ সড়কের সাথে সহজ ও দ্রুত যোগাযোগ ব্যবস্থা",
            "আধুনিক স্থাপত্য নকশা এবং মজবুত স্ট্রাকচারাল নির্মাণ",
            "বসবাস ও ব্যবসার জন্য প্রয়োজনীয় আধুনিক নাগরিক সুবিধার সমন্বয়",
          ],
          seismicStandard: "বিএনবিসি অনুমোদিত · পরীক্ষিত নির্মাণসামগ্রী ও সার্বক্ষণিক তদারকি",
          amenities: [
            "উচ্চগতির লিফট ও জেনারেটর সুবিধা",
            "২৪/৭ সিসিটিভি ও নিরাপত্তা ব্যবস্থাপনা",
            "সুপরিসর পার্কিং ও রিসেপশন",
            "অগ্নিনির্বাপণ ও আধুনিক ইউটিলিটি",
          ],
        },
      ] as PropertyItem[],
    },
    inspirations: {
      eyebrow: "বিশ্বমানের অনুপ্রেরণা",
      heading: "বিশ্বের সেরা স্থাপত্য থেকে আমাদের অনুপ্রেরণা",
      sub: "দুবাইয়ের বুর্জ খলিফা থেকে শুরু করে সিঙ্গাপুর, লন্ডন ও নিউইয়র্কের বিশ্ববিখ্যাত স্থাপত্যশৈলী অনুসরণ করে আমরা বাংলাদেশে আধুনিক ও টেকসই ভবন নির্মাণে প্রতিশ্রুতিবদ্ধ।",
      takeawayLabel: "আমাদের নির্মাণে এর প্রয়োগ",
      selectHint: "আমাদের প্রকৌশল প্রয়োগ দেখতে যেকোনো স্থাপত্য নির্বাচন করুন",
      items: [
        {
          id: "burj-khalifa",
          name: "বুর্জ খলিফা",
          city: "দুবাই, সংযুক্ত আরব আমিরাত",
          heightOrTag: "৮২৮ মিটার · বিশ্বের সর্বোচ্চ স্থাপনা",
          image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
          inspiration:
            "অ্যারোডাইনামিক সেটব্যাক ইঞ্জিনিয়ারিং, উচ্চ-শক্তির কোর স্থিতিশীলতা এবং আকাশচুম্বী স্থাপত্যের আধিপত্য।",
          takeawayTitle: "বান্ডেলড কোর স্থায়িত্ব ও গভীর পাইলিং ফাউন্ডেশন",
          takeawayDesc:
            "বুর্জ খলিফার ওয়াই-আকৃতির বান্ডেলড টিউব যেমন প্রবল বাতাসের চাপ প্রতিহত করে, তেমনি বিটিএস ডেভেলপারস লিমিটেড জোন-৪ ভূমিকম্প-সহনশীলতার জন্য গভীর ফ্রিকশন পাইল ও শক্তিশালী কংক্রিট শিয়ার কোর নির্মাণ করে।",
          engineeringTag: "গভীর পাইলিং · শিয়ার কোর",
        },
        {
          id: "museum-of-future",
          name: "মিউজিয়াম অব দ্য ফিউচার ও ডাউনটাউন স্কাইলাইন",
          city: "দুবাই, সংযুক্ত আরব আমিরাত",
          heightOrTag: "ভাস্কর্যময় স্টিল ও গ্লাস",
          image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80",
          inspiration:
            "নিরবচ্ছিন্ন ভাস্কর্যময় ফ্যাসাড, ভবিষ্যৎমুখী টেকসই নকশা এবং নিখুঁত ক্ল্যাডিং।",
          takeawayTitle: "নিখুঁত ক্ল্যাডিং ও তাপ-নিয়ন্ত্রিত ফ্যাসাড",
          takeawayDesc:
            "দুবাইয়ের আধুনিক স্কাইলাইন দেখায় কীভাবে নিখুঁত স্থাপত্য সৌর তাপমাত্রা কমায়। আমরা ঢাকার আবহাওয়ার উপযোগী সিএনসি-ক্যালিব্রেটেড ক্ল্যাডিং ও শেডেড ফিন ব্যবহার করে ভবনকে শীতল ও বিদ্যুৎ-সাশ্রয়ী রাখি।",
          engineeringTag: "নিখুঁত ক্ল্যাডিং · টেকসই নকশা",
        },
        {
          id: "marina-bay-sands",
          name: "মেরিনা বে স্যান্ডস",
          city: "সিঙ্গাপুর",
          heightOrTag: "স্কাইপার্ক ক্যান্টিলিভার",
          image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80",
          inspiration:
            "উন্নত রুফটপ স্কাই-গার্ডেন, ক্যান্টিলিভার্ড ইনফিনিটি ডেক এবং সমন্বিত বিলাসবহুল জীবনযাপন।",
          takeawayTitle: "রুফটপ স্কাই-গার্ডেন ও ক্যান্টিলিভার্ড টেরেস",
          takeawayDesc:
            "সিঙ্গাপুরের সবুজ স্থাপত্য থেকে অনুপ্রাণিত হয়ে আমরা ছাদ ও উপরের সেটব্যাকগুলোকে ল্যান্ডস্কেপড স্কাই-লাউঞ্জ, ওয়াকিং ডেক এবং প্রশস্ত বারান্দায় রূপান্তর করি।",
          engineeringTag: "স্কাই-গার্ডেন · ক্যান্টিলিভার ডিজাইন",
        },
        {
          id: "the-shard",
          name: "দ্য শার্ড",
          city: "লন্ডন, যুক্তরাজ্য",
          heightOrTag: "৩১০ মিটার · লো-ই গ্লাস স্পায়ার",
          image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
          inspiration:
            "স্বচ্ছ লো-ই গ্লাস কার্টেন ওয়াল যা সর্বোচ্চ প্রাকৃতিক আলো এবং তাপীয় আরাম নিশ্চিত করে।",
          takeawayTitle: "শব্দরোধী লো-ই ডাবল গ্লেজিং",
          takeawayDesc:
            "দ্য শার্ডের স্বচ্ছ গ্লেজিংয়ের আদলে আমাদের টাওয়ারগুলোতে ব্যবহৃত হয় ডাবল-গ্লেজড লো-ই গ্লাস, যা অন্দরমহলে প্রাকৃতিক আলো পৌঁছে দেয় এবং বাইরের তাপ ও শহরের কোলাহল রোধ করে।",
          engineeringTag: "লো-ই গ্লাস · প্রাকৃতিক আলো",
        },
        {
          id: "one-wtc",
          name: "ওয়ান ওয়ার্ল্ড ট্রেড সেন্টার",
          city: "নিউইয়র্ক, যুক্তরাষ্ট্র",
          heightOrTag: "৫৪১ মিটার · রিইনফোর্সড কোর",
          image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1200&q=80",
          inspiration:
            "পরবর্তী প্রজন্মের কাঠামোগত নিরাপত্তা, রিইনফোর্সড কোর ইঞ্জিনিয়ারিং এবং চিরন্তন নাগরিক মর্যাদা।",
          takeawayTitle: "লাইফ-সেফটি কোর ও জোন-৪ ভূমিকম্প সুরক্ষা",
          takeawayDesc:
            "ওয়ান ওয়ার্ল্ড ট্রেড সেন্টারের নিরাপত্তা মানদণ্ড অনুসরণ করে আমাদের প্রতিটি ভবনে প্রেশারাইজড ফায়ার-এস্কেপ সিঁড়ি, নিরাপদ এমইপি রাইজার এবং গ্রেড-৭২ডব্লিউ স্টিল ব্যবহার করা হয়।",
          engineeringTag: "জোন-৪ নিরাপত্তা · ফায়ার কোর",
        },
      ] as GlobalInspirationItem[],
    },
    about: {
      eyebrow: "BTS Developer's Ltd. · ২০০৭ সাল থেকে ফেনীতে",
      heading: "আস্থা ও নির্ভরযোগ্যতার ১৯ বছরের পথচলা।",
      desc: "২০০৭ সালে ফেনী থেকে যাত্রা শুরু করে BTS Developer's Ltd. দীর্ঘ ১৯ বছরের অভিজ্ঞতায় ফেনীর আবাসন খাতে আস্থা ও নির্ভরযোগ্যতার সঙ্গে কাজ করে যাচ্ছে। আমরা আধুনিক স্থাপত্য, উন্নত নির্মাণসামগ্রী এবং পরিকল্পিত ব্যবস্থাপনার সমন্বয়ে নির্মাণ করছি নিরাপদ, আরামদায়ক ও মানসম্মত আবাসন। আমাদের লক্ষ্য শুধু ভবন নির্মাণ নয়, বরং প্রতিটি পরিবারের স্বপ্নের ঠিকানাকে বাস্তবে রূপ দেওয়া।",
      visionTitle: "আমাদের ভিশন",
      visionText:
        "সমগ্র বাংলাদেশে সবচেয়ে বিশ্বস্ত ও আস্থাভাজন ডেভেলপার কোম্পানি হিসেবে নিজেদের প্রতিষ্ঠিত করা।",
      missionTitle: "আমাদের মিশন",
      missionText:
        "স্বচ্ছ কাগজপত্র, উন্নত নির্মাণসামগ্রী, মানসম্মত নির্মাণকাজ এবং নির্ধারিত সময়ে প্রকল্প হস্তান্তরের মাধ্যমে প্রতিটি পরিবারের জন্য নিরাপদ ও নিশ্চিন্ত আবাসন নিশ্চিত করা।",
      valuesTitle: "আমরা যা করি",
      values: [
        "আবাসিক ভবন নির্মাণ",
        "আধুনিক ফ্ল্যাট বিক্রয়",
        "জমি উন্নয়ন ও পরিকল্পিত আবাসন প্রকল্প",
        "স্বচ্ছ কাগজপত্র ও আস্থা নিশ্চিতকরণ",
      ],
      metrics: [
        { value: "২০০৭ সাল", label: "ফেনী থেকে যাত্রা শুরু" },
        { value: "১৯+ বছর", label: "দীর্ঘ বাস্তব অভিজ্ঞতা" },
        { value: "স্বচ্ছ কাগজপত্র", label: "জমি ও ফ্ল্যাটের স্বচ্ছতা" },
        { value: "সময়নিষ্ঠ", label: "নির্ধারিত সময়ে হস্তান্তর" },
      ],
      pillarsHeading: "কেন BTS Developer's?",
      pillars: [
        {
          title: "অভিজ্ঞতা",
          desc: "আবাসন নির্মাণে দীর্ঘদিনের বাস্তব অভিজ্ঞতা।",
        },
        {
          title: "স্বচ্ছ কাগজপত্র",
          desc: "জমি ও ফ্ল্যাট সংক্রান্ত বিষয়ে স্বচ্ছতা নিশ্চিতকরণ।",
        },
        {
          title: "সময়নিষ্ঠ হস্তান্তর",
          desc: "প্রতিশ্রুত সময়ের মধ্যে প্রকল্প হস্তান্তরের অঙ্গীকার।",
        },
        {
          title: "উন্নত নির্মাণসামগ্রী",
          desc: "নির্মাণের গুণগত মান বজায় রাখতে মানসম্মত উপকরণ ব্যবহার।",
        },
        {
          title: "আধুনিক সুযোগ-সুবিধা",
          desc: "সময়োপযোগী ডিজাইন ও প্রয়োজনীয় নাগরিক সুবিধার সমন্বয়।",
        },
      ],
    },
    process: {
      eyebrow: "আমাদের কর্মপদ্ধতি",
      heading: "প্রতিটি ধাপে নিখুঁত মান নিয়ন্ত্রণ",
      steps: [
        {
          num: "০১",
          title: "জমি যাচাই ও পরিকল্পনা",
          desc: "মাটি পরীক্ষা, আইনি যাচাইকরণ এবং আধুনিক মাস্টার প্ল্যান প্রণয়ন।",
        },
        {
          num: "০২",
          title: "স্ট্রাকচারাল ইঞ্জিনিয়ারিং",
          desc: "বিএনবিসি ও জোন-৪ ভূমিকম্প-সহনশীল নকশা এবং গভীর পাইলিং ফাউন্ডেশন।",
        },
        {
          num: "০৩",
          title: "মানসম্মত নির্মাণকাজ",
          desc: "উন্নত মানের রড, রেডি-মিক্স কংক্রিট এবং দক্ষ প্রকৌশলীদের তত্ত্বাবধানে নির্মাণ।",
        },
        {
          num: "০৪",
          title: "সময়মতো হস্তান্তর",
          desc: "নিখুঁত ইন্টেরিয়র ফিনিশিং, নির্ধারিত সময়ে হস্তান্তর এবং পরবর্তী সেবা নিশ্চিতকরণ।",
        },
      ],
    },
    contact: {
      eyebrow: "যোগাযোগ করুন",
      heading: "ব্যক্তিগত পরামর্শের জন্য অ্যাপয়েন্টমেন্ট নিন",
      sub: "ফ্ল্যাট বুকিং, বাণিজ্যিক স্পেস অথবা যৌথ উদ্যোগে জমি ডেভেলপমেন্টের বিষয়ে আমাদের উপদেষ্টাদের সাথে সরাসরি কথা বলুন।",
      name: "আপনার পূর্ণ নাম",
      phone: "মোবাইল নম্বর",
      email: "ইমেইল ঠিকানা",
      interest: "আগ্রহের প্রকল্প",
      message: "আপনার বার্তা",
      submit: "বার্তা পাঠান",
      success: "ধন্যবাদ। আমাদের প্রতিনিধি দল শীঘ্রই আপনার সাথে যোগাযোগ করবে।",
      officeCardTitle: "ফেনী প্রধান কার্যালয়",
      officeAddressLabel: "প্রধান কার্যালয়",
      officeAddress: "ফেনী সদর, ফেনী, বাংলাদেশ",
      phoneLabel: "সরাসরি যোগাযোগ নম্বর",
      phones: ["+৮৮০ ১৮২৩-৯৩৫৪৫৪", "+৮৮০ ১৬১১-৩০৩৩৭৫"],
      emailLabel: "অফিসিয়াল ইমেইল",
      hoursLabel: "অফিস সময়সূচি",
      hours: "শনিবার – বৃহস্পতিবার · সকাল ১০:০০ – সন্ধ্যা ৭:০০",
      mapTitle: "ফেনী · আমাদের আবাসন প্রকল্পসমূহ",
      mapSub: "নির্ধারিত ভিজিটের জন্য নিজস্ব পার্কিং ও আর্কিটেকচারাল মডেল গ্যালারি সুবিধা রয়েছে।",
      selectPlaceholder: "প্রকল্প বা সেবার ধরন নির্বাচন করুন",
      jointVentureOption: "যৌথ উদ্যোগে জমি ডেভেলপমেন্ট",
      namePlaceholder: "যেমন: তারিকুল ইসলাম",
      phonePlaceholder: "+৮৮০ ১XXX-XXXXXX",
      emailPlaceholder: "name@company.com",
      messagePlaceholder: "আপনার পছন্দের আয়তন, বাজেট বা ভিজিটের সময় সম্পর্কে লিখুন...",
      validationRequired: "অনুগ্রহ করে আপনার নাম, মোবাইল নম্বর এবং ইমেইল ঠিকানা পূরণ করুন।",
      validationEmail: "অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।",
      sendAnother: "নতুন বার্তা পাঠান",
    },
    footer: {
      rights: "সর্বস্বত্ব সংরক্ষিত।",
      group: "BTS Developer's Ltd.",
      exploreTitle: "নেভিগেশন",
      developmentsTitle: "আমরা যা করি",
      contactTitle: "যোগাযোগ",
      devItems: [
        "আবাসিক ভবন নির্মাণ",
        "আধুনিক ফ্ল্যাট বিক্রয়",
        "জমি উন্নয়ন",
        "পরিকল্পিত আবাসন প্রকল্প",
      ],
      bottomTag: "আবাসিক · বাণিজ্যিক · অবকাঠামো",
    },
  },
} as const;
