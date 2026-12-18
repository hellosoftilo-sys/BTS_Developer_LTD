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
      ltd: "Developer's LTD",
      tagline: "Real Estate & Construction",
      groupSub: "BTS Developer's LTD",
    },
    nav: {
      residences: "Properties",
      inspirations: "Global Vision",
      about: "About Us",
      contact: "Contact",
      portal: "Client Portal",
    },
    hero: {
      eyebrow: "BTS Developer's LTD · Real Estate & Construction",
      headline: "Real Estate & Landmark Architecture.",
      subtitle: "Residential estates and commercial towers built for generations.",
      locationBadge: "Dhaka · Commercial & Residential",
      scrollCue: "Scroll to Explore",
      skip: "Skip",
      beats: [
        {
          num: "01 / 07",
          tag: "00:00 – 00:06",
          title: "Foundation & Piling",
          desc: "Deep bored concrete piles beneath a heavy mat foundation anchor the 24-story tower.",
        },
        {
          num: "02 / 07",
          tag: "00:06 – 00:12",
          title: "Core & Vertical Systems",
          desc: "Reinforced concrete shear core, animated glass elevator, and color-coded MEP risers.",
        },
        {
          num: "03 / 07",
          tag: "00:12 – 00:18",
          title: "Structural Rise & Crown",
          desc: "Twenty-four slabs with champagne-gold columns and Low-E curtain wall lock into elevation.",
        },
        {
          num: "04 / 07",
          tag: "00:18 – 00:24",
          title: "Approaching Suite 18A",
          desc: "Upper floors open smoothly in an architectural cutaway as the camera glides to Floor 18.",
        },
        {
          num: "05 / 07",
          tag: "00:24 – 00:32",
          title: "Living Salon & Kitchen",
          desc: "Soft warm architectural lighting brings the oak lounge and Calacatta marble island to life.",
        },
        {
          num: "06 / 07",
          tag: "00:32 – 00:41",
          title: "Master Suite & Layout",
          desc: "Calm, unobstructed view across the full floorplate with zero wall clipping.",
        },
        {
          num: "07 / 07",
          tag: "00:41 – 00:45",
          title: "Completed Tower Finale",
          desc: "The facade seals back into place, revealing the fully completed 24-story tower.",
        },
      ],
    },
    legacyStrip: {
      items: [
        {
          target: 2011,
          suffix: "",
          isYear: true,
          label: "Established",
          subLabel: "Trusted Real Estate Legacy",
        },
        {
          target: 12,
          suffix: "+",
          isYear: false,
          label: "Completed Projects",
          subLabel: "Residential & Commercial",
        },
        {
          target: 15,
          suffix: "+",
          isYear: false,
          label: "Years of Experience",
          subLabel: "Engineering & Construction",
        },
        {
          target: 350,
          suffix: "+",
          isYear: false,
          label: "Happy Families",
          subLabel: "On-Time Handover Record",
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
          id: "zenki-skyline-18a",
          category: "commercial" as PropertyCategory,
          status: "ongoing" as PropertyStatusKey,
          image: "/flagship-tower.jpg",
          title: "BTS Skyline Tower",
          location: "Gulshan Avenue, Dhaka",
          stories: "24 Stories (B3 + G + 23)",
          unitSize: "3,400 – 8,200 sq ft",
          specs: ["Low-E Curtain Wall", "6 High-Speed Elevators", "Helipad & Sky Lounge"],
          summary:
            "Our flagship 24-story Grade-A commercial and executive suite tower featuring a reinforced shear core, double-glazed Low-E facade, and smart BMS automation.",
          floorHighlights: [
            "Double-height grand arrival atrium with Italian travertine flooring",
            "Column-free executive floorplates engineered for flexible corporate layouts",
            "3-level automated basement parking with EV charging stations",
          ],
          seismicStandard: "100% BNBC 2020 · Zone-4 Seismic Shear Core & Deep Bored Piling",
          amenities: [
            "Rooftop Executive Sky Lounge",
            "24/7 Automated Fire Suppression & BMS",
            "Acoustic Double-Glazed Facade",
            "Dedicated VIP & Service Elevators",
          ],
        },
        {
          id: "bts-emerald-residences",
          category: "residential" as PropertyCategory,
          status: "ready" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
          title: "BTS Emerald Lakeview Residences",
          location: "Banani DOHS, Dhaka",
          stories: "14 Stories (B2 + G + 13)",
          unitSize: "2,450 – 3,150 sq ft",
          specs: ["Single-Unit Per Floor", "Panoramic Lake Balconies", "Smart Home Ready"],
          summary:
            "Crafted for quiet family living with cross-ventilated floorplans, imported marble foyers, and unobstructed views over Banani Lake.",
          floorHighlights: [
            "Private elevator lobby opening directly into each 4-bedroom residence",
            "Calacatta marble kitchen island with separate wet kitchen & utility zone",
            "Expansive cantilevered sky-terrace with tempered glass balustrades",
          ],
          seismicStandard: "BNBC Zone-4 Compliant · Grade-72W Steel & Ready-Mix Concrete",
          amenities: [
            "Rooftop Landscaped Garden & BBQ Deck",
            "Private Residents' Fitness Studio",
            "100% Full-Load Generator Backup",
            "24/7 Biometric Access Control",
          ],
        },
        {
          id: "zenki-corporate-hub",
          category: "commercial" as PropertyCategory,
          status: "ongoing" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
          title: "BTS Corporate Meridian",
          location: "Banani Kemal Ataturk Ave, Dhaka",
          stories: "18 Stories (B2 + G + 17)",
          unitSize: "2,800 – 5,600 sq ft",
          specs: ["LEED-Inspired Facade", "Conference Auditorium", "District Cooling Ready"],
          summary:
            "A sculpted corporate address designed for multinational headquarters, financial institutions, and flagship retail showrooms.",
          floorHighlights: [
            "Triple-glazed acoustic curtain wall reducing street noise by 42 dB",
            "Dedicated ground-floor banking & flagship showroom galleria",
            "Executive boardroom level with panoramic city skyline views",
          ],
          seismicStandard: "BNBC Zone-4 · Wind-Tunnel Tested Curtain Wall Framing",
          amenities: [
            "200-Seat Corporate Auditorium",
            "High-Speed Fiber Optic Backbone",
            "Smart Energy & Lighting Controls",
            "Valet & Multi-Level Basement Parking",
          ],
        },
        {
          id: "bts-crown-heritage",
          category: "residential" as PropertyCategory,
          status: "upcoming" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
          title: "BTS Crown Heritage Suites",
          location: "Baridhara Diplomatic Zone, Dhaka",
          stories: "16 Stories (B2 + G + 15)",
          unitSize: "2,900 – 4,100 sq ft",
          specs: ["Duplex Sky Villas", "Heated Infinity Pool", "Concierge Lobby"],
          summary:
            "Ultra-low-density diplomatic residences blending timeless architectural proportions with resort-grade privacy and security.",
          floorHighlights: [
            "Double-height living salon in upper-tier duplex sky villas",
            "Master suites with walk-in walnut wardrobes and spa baths",
            "Separate staff quarters and service lift core",
          ],
          seismicStandard: "BNBC Zone-4 · Mat Foundation with 90ft Deep Friction Piles",
          amenities: [
            "Temperature-Controlled Rooftop Pool",
            "24-Hour Concierge & Security Command",
            "Children's Indoor Play Pavilion",
            "Rainwater Harvesting & Solar Integration",
          ],
        },
        {
          id: "zenki-aurelia-plaza",
          category: "residential" as PropertyCategory,
          status: "ready" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
          title: "BTS Aurelia Manor",
          location: "Uttara Sector 4, Dhaka",
          stories: "10 Stories (B1 + G + 9)",
          unitSize: "1,850 – 2,350 sq ft",
          specs: ["Corner Plot Ventilation", "Rooftop Walking Track", "Community Lounge"],
          summary:
            "Sunlit South-facing family apartments in tranquil Uttara Sector 4, crafted with warm oak accents and zero wasted corridor space.",
          floorHighlights: [
            "3-side open corner plot ensuring natural daylight in every bedroom",
            "Spacious family living & dining flow opening onto wide verandas",
            "Dedicated prayer room and multi-purpose community hall",
          ],
          seismicStandard: "BNBC Compliant · Independent Third-Party Structural Audit",
          amenities: [
            "Rooftop Jogging Track & Pergola",
            "Intercom & CCTV Perimeter Grid",
            "Sub-Station & Auto-Transfer Generator",
            "Covered Ground & Basement Parking",
          ],
        },
        {
          id: "bts-purbachal-estates",
          category: "land" as PropertyCategory,
          status: "upcoming" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
          title: "BTS Greenview Estates",
          location: "Purbachal Express Corridor, Dhaka",
          stories: "Gated Master-Planned Township",
          unitSize: "5, 7.5 & 10 Katha Plots",
          specs: ["100ft Wide Avenues", "Underground Utilities", "Lakefront Promenade"],
          summary:
            "Master-planned freehold residential and commercial land estates along the Purbachal Express Corridor with complete legal clarity and infrastructure.",
          floorHighlights: [
            "100% mutation-ready, RAJUK-aligned master layout with wide internal roads",
            "Underground electrical, fiber, and stormwater drainage networks",
            "Dedicated central mosque, international school zone, and lake park",
          ],
          seismicStandard: "Geotechnical Soil Stabilization & Engineered Drainage Grading",
          amenities: [
            "24/7 Gated Security & Boundary Wall",
            "Clubhouse & Sports Complex",
            "Dedicated Commercial Boulevard",
            "Instant Boundary Demarcation",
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
      eyebrow: "BTS DEVELOPER'S LTD · REAL ESTATE & CONSTRUCTION",
      heading: "Engineering Trust, Building Landmarks.",
      desc: "BTS Developer's LTD unites structural integrity, modern architecture, and transparent project delivery to craft safe, enduring residential and commercial spaces.",
      visionTitle: "Our Vision",
      visionText:
        "To redefine urban skylines with world-class, earthquake-resilient architecture that elevates everyday living.",
      missionTitle: "Our Mission",
      missionText:
        "Delivering BNBC-compliant structures, premium materials, and on-time turnkey handovers with complete transparency.",
      valuesTitle: "Core Values",
      values: [
        "Structural Safety First",
        "100% Legal & Financial Transparency",
        "Architectural Longevity",
        "On-Time Delivery Commitment",
      ],
      metrics: [
        { value: "24+ Stories", label: "Flagship Scale" },
        { value: "100% BNBC", label: "Zone-4 Seismic Standard" },
        { value: "Turnkey", label: "Design to Handover" },
        { value: "On-Time", label: "Verified Delivery" },
      ],
      pillarsHeading: "Engineering & Quality Pillars",
      pillars: [
        {
          title: "Deep Bored Piling",
          desc: "Geotechnical soil investigation and deep friction/end-bearing concrete piles engineered for maximum load stability.",
        },
        {
          title: "Grade-60/72W Steel & Ready-Mix Concrete",
          desc: "Certified high-ductility deformed steel bars and computerized batch-plant ready-mix concrete tested at every pour.",
        },
        {
          title: "Low-E Acoustic Glass",
          desc: "Tempered double-glazed curtain walls and window systems that reduce heat gain and insulate against urban noise.",
        },
        {
          title: "Modern Fire & Safety Systems",
          desc: "Automated fire detection, pressurized escape cores, dedicated hydrant risers, and 24/7 smart surveillance.",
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
      officeCardTitle: "Corporate Head Office",
      officeAddressLabel: "Headquarters",
      officeAddress: "Level 12, BTS Corporate Tower, Gulshan Avenue, Dhaka-1212, Bangladesh",
      phoneLabel: "Direct Advisory Lines",
      phones: ["+880 1700-000000", "+880 2-55000000"],
      emailLabel: "Official Email",
      hoursLabel: "Visiting Hours",
      hours: "Saturday – Thursday · 10:00 AM – 7:00 PM",
      mapTitle: "Gulshan Avenue · Diplomatic & Commercial Hub",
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
      group: "BTS Developer's LTD",
      exploreTitle: "Explore",
      developmentsTitle: "Developments",
      contactTitle: "Contact",
      devItems: [
        "High-Rise Commercial Towers",
        "Modern Residential Estates",
        "Turnkey Engineering & Design",
        "Joint-Venture Land Projects",
      ],
      bottomTag: "Residential · Commercial · Infrastructure",
    },
  },
  bn: {
    brand: {
      bts: "বিটিএস",
      ltd: "ডেভেলপারস লিমিটেড",
      tagline: "রিয়েল এস্টেট অ্যান্ড কনস্ট্রাকশন",
      groupSub: "বিটিএস ডেভেলপারস লিমিটেড",
    },
    nav: {
   
      residences: "প্রপার্টিজ",
      inspirations: "বিশ্বমানের স্থাপত্য",
      about: "আমাদের সম্পর্কে",
      contact: "যোগাযোগ",
      portal: "ক্লায়েন্ট পোর্টাল",
    },
    hero: {
      eyebrow: "বিটিএস ডেভেলপারস লিমিটেড · রিয়েল এস্টেট ও নির্মাণ",
      headline: "আধুনিক রিয়েল এস্টেট ও অনন্য স্থাপত্য।",
      subtitle: "প্রজন্মের পর প্রজন্মের জন্য নির্মিত নিরাপদ আবাসিক ও বাণিজ্যিক ভবন।",
      locationBadge: "ঢাকা · বাণিজ্যিক ও আবাসিক",
      scrollCue: "স্ক্রল করে দেখুন",
      skip: "স্কিপ",
      beats: [
        {
          num: "০১ / ০৭",
          tag: "০০:০০ – ০০:০৬",
          title: "ফাউন্ডেশন ও গভীর পাইলিং",
          desc: "ভারী ম্যাট ফাউন্ডেশনের নিচে গভীর বোরড কংক্রিট পাইল ২৪-তলা টাওয়ারকে দৃঢ় ভিত্তি দেয়।",
        },
        {
          num: "০২ / ০৭",
          tag: "০০:০৬ – ০০:১২",
          title: "কোর ও ভার্টিক্যাল সিস্টেম",
          desc: "রিইনফোর্সড কংক্রিট শিয়ার কোর, গ্লাস এলিভেটর এবং আধুনিক এমইপি রাইজার সিস্টেম।",
        },
        {
          num: "০৩ / ০৭",
          tag: "০০:১২ – ০০:১৮",
          title: "স্ট্রাকচারাল রাইজ ও ক্রাউন",
          desc: "শ্যাম্পেইন-গোল্ড কলাম ও লো-ই গ্লাস কার্টেন ওয়ালসহ ২৪টি ফ্লোরের পূর্ণাঙ্গ কাঠামো।",
        },
        {
          num: "০৪ / ০৭",
          tag: "০০:১৮ – ০০:২৪",
          title: "স্যুইট ১৮এ-তে প্রবেশ",
          desc: "স্থাপত্য কাটঅ্যাওয়ের মাধ্যমে ১৮তম তলার আবাসিক স্যুইটে ক্যামেরার মসৃণ প্রবেশ।",
        },
        {
          num: "০৫ / ০৭",
          tag: "০০:২৪ – ০০:৩২",
          title: "লিভিং স্যালন ও কিচেন",
          desc: "উষ্ণ আর্কিটেকচারাল আলোয় ওক কাঠের লাউঞ্জ এবং কালাকাটা মার্বেল কিচেন আইল্যান্ড।",
        },
        {
          num: "০৬ / ০৭",
          tag: "০০:৩২ – ০০:৪১",
          title: "মাস্টার স্যুইট ও লেআউট",
          desc: "কোনো দেয়ালের বাধা ছাড়াই সম্পূর্ণ ফ্লোরপ্ল্যানের পরিচ্ছন্ন ও প্রশস্ত দৃশ্য।",
        },
        {
          num: "০৭ / ০৭",
          tag: "০০:৪১ – ০০:৪৫",
          title: "সম্পূর্ণ টাওয়ারের চূড়ান্ত রূপ",
          desc: "বাহ্যিক ফ্যাসাড যুক্ত হয়ে ২৪-তলা আধুনিক টাওয়ারের পূর্ণাঙ্গ রূপ প্রদর্শন।",
        },
      ],
    },
    legacyStrip: {
      items: [
        {
          target: 2011,
          suffix: "",
          isYear: true,
          label: "প্রতিষ্ঠাকাল",
          subLabel: "আস্থার স্থাপত্য যাত্রা",
        },
        {
          target: 12,
          suffix: "+",
          isYear: false,
          label: "সম্পন্ন প্রজেক্ট",
          subLabel: "আবাসিক ও বাণিজ্যিক",
        },
        {
          target: 15,
          suffix: "+",
          isYear: false,
          label: "বছরের অভিজ্ঞতা",
          subLabel: "ইঞ্জিনিয়ারিং ও নির্মাণ",
        },
        {
          target: 350,
          suffix: "+",
          isYear: false,
          label: "সন্তুষ্ট পরিবার",
          subLabel: "সময়মতো হস্তান্তর",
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
          id: "zenki-skyline-18a",
          category: "commercial" as PropertyCategory,
          status: "ongoing" as PropertyStatusKey,
          image: "/flagship-tower.jpg",
          title: "বিটিএস স্কাইলাইন টাওয়ার",
          location: "গুলশান এভিনিউ, ঢাকা",
          stories: "২৪ তলা (বি৩ + জি + ২৩)",
          unitSize: "৩,৪০০ – ৮,২০০ বর্গফুট",
          specs: ["লো-ই গ্লাস ফ্যাসাড", "৬টি দ্রুতগতির লিফট", "হেলিপ্যাড ও স্কাই লাউঞ্জ"],
          summary:
            "আমাদের ফ্ল্যাগশিপ ২৪-তলা গ্রেড-এ বাণিজ্যিক ও এক্সিকিউটিভ টাওয়ার, যেখানে রয়েছে রিইনফোর্সড শিয়ার কোর, ডাবল-গ্লেজড লো-ই ফ্যাসাড এবং স্মার্ট বিএমএস অটোমেশন।",
          floorHighlights: [
            "ইতালিয়ান ট্রাভার্টাইন ফ্লোরিংসহ ডাবল-হাইট গ্র্যান্ড অ্যাট্রিয়াম",
            "কর্পোরেট অফিসের জন্য কলাম-মুক্ত প্রশস্ত ফ্লোরপ্ল্যান",
            "ইভি চার্জিং সুবিধাসহ ৩-স্তরের অটোমেটেড বেজমেন্ট পার্কিং",
          ],
          seismicStandard: "১০০% বিএনবিসি ২০২০ · জোন-৪ ভূমিকম্প-সহনশীল শিয়ার কোর ও গভীর পাইলিং",
          amenities: [
            "রুফটপ এক্সিকিউটিভ স্কাই লাউঞ্জ",
            "২৪/৭ অটোমেটেড অগ্নিনির্বাপণ ও বিএমএস",
            "শব্দরোধী ডাবল-গ্লেজড ফ্যাসাড",
            "পৃথক ভিআইপি ও সার্ভিস এলিভেটর",
          ],
        },
        {
          id: "bts-emerald-residences",
          category: "residential" as PropertyCategory,
          status: "ready" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
          title: "বিটিএস এমারেল্ড লেকভিউ রেসিডেন্সেস",
          location: "বনানী ডিওএইচএস, ঢাকা",
          stories: "১৪ তলা (বি২ + জি + ১৩)",
          unitSize: "২,৪৫০ – ৩,১৫০ বর্গফুট",
          specs: ["প্রতি ফ্লোরে একটি ইউনিট", "লেকভিউ বারান্দা", "স্মার্ট হোম সিস্টেম"],
          summary:
            "প্রাকৃতিক আলো-বাতাসের সমন্বয়ে নির্মিত পারিবারিক আবাসন, যেখানে রয়েছে ইমপোর্টেড মার্বেল ফয়ার এবং বনানী লেকের মনোরম দৃশ্য।",
          floorHighlights: [
            "প্রতিটি ৪-বেডরুমের অ্যাপার্টমেন্টে প্রাইভেট এলিভেটর লবি",
            "কালাকাটা মার্বেল কিচেন আইল্যান্ড এবং পৃথক ওয়েট কিচেন",
            "টেম্পার্ড গ্লাস রেলিংসহ প্রশস্ত ক্যান্টিলিভার্ড স্কাই-টেরেস",
          ],
          seismicStandard: "বিএনবিসি জোন-৪ অনুমোদিত · গ্রেড-৭২ডব্লিউ স্টিল ও রেডি-মিক্স কংক্রিট",
          amenities: [
            "রুফটপ ল্যান্ডস্কেপড গার্ডেন ও বিবিকিউ ডেক",
            "আবাসিকদের জন্য নিজস্ব ফিটনেস স্টুডিও",
            "১০০% ফুল-লোড জেনারেটর ব্যাকআপ",
            "২৪/৭ বায়োমেট্রিক অ্যাক্সেস কন্ট্রোল",
          ],
        },
        {
          id: "zenki-corporate-hub",
          category: "commercial" as PropertyCategory,
          status: "ongoing" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
          title: "বিটিএস কর্পোরেট মেরিডিয়ান",
          location: "বনানী কামাল আতাতুর্ক এভিনিউ, ঢাকা",
          stories: "১৮ তলা (বি২ + জি + ১৭)",
          unitSize: "২,৮০০ – ৫,৬০০ বর্গফুট",
          specs: ["পরিবেশবান্ধব ফ্যাসাড", "কনফারেন্স অডিটোরিয়াম", "কেন্দ্রীয় শীতাতপ ব্যবস্থা"],
          summary:
            "বহুজাতিক প্রতিষ্ঠান, ব্যাংক ও ফ্ল্যাগশিপ শোরুমের জন্য আধুনিক স্থাপত্যশৈলীতে নির্মিত একটি স্বতন্ত্র কর্পোরেট ঠিকানা।",
          floorHighlights: [
            "ট্রিপল-গ্লেজড অ্যাকোস্টিক কার্টেন ওয়াল যা বাইরের শব্দ ৪২ ডিবি পর্যন্ত কমায়",
            "নিচতলায় ব্যাংক ও ফ্ল্যাগশিপ শোরুমের জন্য বিশেষায়িত গ্যালারিয়া",
            "শহরের প্যানোরামিক দৃশ্যসহ এক্সিকিউটিভ বোর্ডরুম ফ্লোর",
          ],
          seismicStandard: "বিএনবিসি জোন-৪ · উইন্ড-টানেল পরীক্ষিত কার্টেন ওয়াল ফ্রেমিং",
          amenities: [
            "২০০ আসনের কর্পোরেট অডিটোরিয়াম",
            "উচ্চগতির ফাইবার অপটিক নেটওয়ার্ক",
            "স্মার্ট এনার্জি ও লাইটিং কন্ট্রোল",
            "ভ্যালেট ও মাল্টি-লেভেল বেজমেন্ট পার্কিং",
          ],
        },
        {
          id: "bts-crown-heritage",
          category: "residential" as PropertyCategory,
          status: "upcoming" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
          title: "বিটিএস ক্রাউন হেরিটেজ স্যুইটস",
          location: "বারিধারা ডিপ্লোম্যাটিক জোন, ঢাকা",
          stories: "১৬ তলা (বি২ + জি + ১৫)",
          unitSize: "২,৯০০ – ৪,১০০ বর্গফুট",
          specs: ["ডুপ্লেক্স স্কাই ভিলা", "হিটেড ইনফিনিটি পুল", "কনসিয়ার্জ লবি"],
          summary:
            "কূটনৈতিক এলাকায় সর্বোচ্চ গোপনীয়তা ও রিসোর্ট-মানের সুযোগ-সুবিধাসহ নির্মিত বিলাসবহুল আবাসিক প্রকল্প।",
          floorHighlights: [
            "উপরের ফ্লোরগুলোতে ডাবল-হাইট লিভিং স্যালনসহ ডুপ্লেক্স স্কাই ভিলা",
            "ওয়াক-ইন ওয়ালনাট ওয়ার্ডরোব ও স্পা বাথসহ মাস্টার স্যুইট",
            "পৃথক সার্ভিস লিফট কোর ও স্টাফ কোয়ার্টার",
          ],
          seismicStandard: "বিএনবিসি জোন-৪ · ৯০ ফুট গভীর ফ্রিকশন পাইল ও ম্যাট ফাউন্ডেশন",
          amenities: [
            "তাপমাত্রা-নিয়ন্ত্রিত রুফটপ সুইমিং পুল",
            "২৪ ঘণ্টা কনসিয়ার্জ ও সিকিউরিটি কমান্ড",
            "শিশুদের ইনডোর প্লে প্যাভিলিয়ন",
            "বৃষ্টির পানি সংরক্ষণ ও সোলার ইন্টিগ্রেশন",
          ],
        },
        {
          id: "zenki-aurelia-plaza",
          category: "residential" as PropertyCategory,
          status: "ready" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
          title: "বিটিএস অরেলিয়া ম্যানর",
          location: "উত্তরা সেক্টর ৪, ঢাকা",
          stories: "১০ তলা (বি১ + জি + ৯)",
          unitSize: "১,৮৫০ – ২,৩৫০ বর্গফুট",
          specs: ["কর্নার প্লট ভেন্টিলেশন", "রুফটপ ওয়াকিং ট্র্যাক", "কমিউনিটি লাউঞ্জ"],
          summary:
            "শান্তিপূর্ণ উত্তরা সেক্টর ৪-এ দক্ষিণমুখী আলোকিত পারিবারিক অ্যাপার্টমেন্ট, যেখানে প্রতিটি বর্গফুটের নিখুঁত ব্যবহার নিশ্চিত করা হয়েছে।",
          floorHighlights: [
            "৩ দিক খোলা কর্নার প্লট যা প্রতিটি রুমে পর্যাপ্ত প্রাকৃতিক আলো নিশ্চিত করে",
            "প্রশস্ত বারান্দাযুক্ত লিভিং ও ডাইনিং স্পেস",
            "পৃথক নামাজের স্থান ও বহুমুখী কমিউনিটি হল",
          ],
          seismicStandard: "বিএনবিসি অনুমোদিত · নিরপেক্ষ তৃতীয় পক্ষ দ্বারা স্ট্রাকচারাল অডিটকৃত",
          amenities: [
            "রুফটপ জগিং ট্র্যাক ও পারগোলা",
            "ইন্টারকম ও সিসিটিভি পেরিমিটার গ্রিড",
            "সাব-স্টেশন ও অটো-ট্রান্সফার জেনারেটর",
            "আচ্ছাদিত গ্রাউন্ড ও বেজমেন্ট পার্কিং",
          ],
        },
        {
          id: "bts-purbachal-estates",
          category: "land" as PropertyCategory,
          status: "upcoming" as PropertyStatusKey,
          image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
          title: "বিটিএস গ্রিনভিউ এস্টেটস",
          location: "পূর্বাচল এক্সপ্রেস করিডোর, ঢাকা",
          stories: "গেটেড মাস্টার-প্ল্যানড টাউনশিপ",
          unitSize: "৫, ৭.৫ ও ১০ কাঠা প্লট",
          specs: ["১০০ ফুট প্রশস্ত সড়ক", "ভূগর্ভস্থ ইউটিলিটি", "লেকফ্রন্ট প্রমেনাড"],
          summary:
            "পূর্বাচল এক্সপ্রেস করিডোর সংলগ্ন শতভাগ নিষ্কণ্টক ও আধুনিক অবকাঠামোসমৃদ্ধ পরিকল্পিত আবাসিক ও বাণিজ্যিক ল্যান্ড প্রজেক্ট।",
          floorHighlights: [
            "শতভাগ মিউটেশন-রেডি ও প্রশস্ত অভ্যন্তরীণ সড়কসমৃদ্ধ মাস্টার লেআউট",
            "ভূগর্ভস্থ বিদ্যুৎ, ফাইবার এবং আধুনিক ড্রেনেজ নেটওয়ার্ক",
            "কেন্দ্রীয় মসজিদ, আন্তর্জাতিক স্কুল জোন ও লেক পার্ক",
          ],
          seismicStandard: "জিওটেকনিক্যাল সয়েল স্ট্যাবিলাইজেশন ও পরিকল্পিত ড্রেনেজ গ্রেডিং",
          amenities: [
            "২৪/৭ গেটেড নিরাপত্তা ও সীমানা প্রাচীর",
            "ক্লাবহাউস ও স্পোর্টস কমপ্লেক্স",
            "পৃথক বাণিজ্যিক বুলেভার্ড",
            "তাৎক্ষণিক সীমানা নির্ধারণ সুবিধা",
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
      eyebrow: "বিটিএস ডেভেলপারস লিমিটেড · রিয়েল এস্টেট ও নির্মাণ",
      heading: "আস্থার ভিত্তি, আগামীর আধুনিক স্থাপত্য।",
      desc: "বিটিএস ডেভেলপারস লিমিটেড নিখুঁত স্ট্রাকচারাল ইঞ্জিনিয়ারিং, আধুনিক ডিজাইন এবং শতভাগ স্বচ্ছতার মাধ্যমে নিরাপদ ও নান্দনিক আবাসিক ও বাণিজ্যিক ভবন নির্মাণ করে।",
      visionTitle: "আমাদের লক্ষ্য",
      visionText:
        "বিশ্বমানের, ভূমিকম্প-সহনশীল ও নান্দনিক স্থাপত্যের মাধ্যমে শহরের জীবনযাত্রার মানকে নতুন উচ্চতায় নিয়ে যাওয়া।",
      missionTitle: "আমাদের উদ্দেশ্য",
      missionText:
        "বিএনবিসি (BNBC) নীতিমালা অনুসরণ করে উন্নত নির্মাণসামগ্রী ও নির্ধারিত সময়ে মানসম্মত প্রকল্প হস্তান্তর নিশ্চিত করা।",
      valuesTitle: "আমাদের মূলনীতি",
      values: [
        "সর্বোচ্চ কাঠামোগত নিরাপত্তা",
        "শতভাগ আইনি ও আর্থিক স্বচ্ছতা",
        "দীর্ঘস্থায়ী স্থাপত্য মান",
        "নির্ধারিত সময়ে প্রকল্প হস্তান্তর",
      ],
      metrics: [
        { value: "২৪+ তলা", label: "ফ্ল্যাগশিপ উচ্চতা" },
        { value: "১০০% বিএনবিসি", label: "জোন-৪ ভূমিকম্প মান" },
        { value: "টার্নকি", label: "নকশা থেকে হস্তান্তর" },
        { value: "সময়মতো", label: "যাচাইকৃত ডেলিভারি" },
      ],
      pillarsHeading: "প্রকৌশল ও মান নিয়ন্ত্রণের স্তম্ভ",
      pillars: [
        {
          title: "গভীর বোরড পাইলিং",
          desc: "সর্বোচ্চ ভারবহন ক্ষমতার জন্য নিখুঁত সয়েল টেস্ট ও গভীর বোরড কংক্রিট পাইল ফাউন্ডেশন।",
        },
        {
          title: "গ্রেড-৬০/৭২ডব্লিউ স্টিল ও রেডি-মিক্স কংক্রিট",
          desc: "প্রতিটি ঢালাইয়ে পরীক্ষিত উচ্চ-শক্তির রড এবং অটোমেটেড ব্যাচ-প্ল্যান্ট রেডি-মিক্স কংক্রিট।",
        },
        {
          title: "লো-ই শব্দরোধী গ্লাস",
          desc: "টেম্পার্ড ডাবল-গ্লেজড কার্টেন ওয়াল যা তাপমাত্রা নিয়ন্ত্রণ করে এবং শহরের শব্দ দূর রাখে।",
        },
        {
          title: "আধুনিক অগ্নিনির্বাপণ ও নিরাপত্তা ব্যবস্থা",
          desc: "অটোমেটেড ফায়ার ডিটেকশন, প্রেশারাইজড এস্কেপ কোর এবং ২৪/৭ স্মার্ট সারভেইল্যান্স।",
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
      officeCardTitle: "কর্পোরেট প্রধান কার্যালয়",
      officeAddressLabel: "প্রধান কার্যালয়",
      officeAddress: "লেভেল ১২, বিটিএস কর্পোরেট টাওয়ার, গুলশান এভিনিউ, ঢাকা-১২১২, বাংলাদেশ",
      phoneLabel: "সরাসরি যোগাযোগ নম্বর",
      phones: ["+৮৮০ ১৭০০-০০০০০০", "+৮৮০ ২-৫৫০০০০০০"],
      emailLabel: "অফিসিয়াল ইমেইল",
      hoursLabel: "অফিস সময়সূচি",
      hours: "শনিবার – বৃহস্পতিবার · সকাল ১০:০০ – সন্ধ্যা ৭:০০",
      mapTitle: "গুলশান এভিনিউ · কূটনৈতিক ও বাণিজ্যিক কেন্দ্র",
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
      group: "বিটিএস ডেভেলপারস লিমিটেড",
      exploreTitle: "নেভিগেশন",
      developmentsTitle: "আমাদের সেবা",
      contactTitle: "যোগাযোগ",
      devItems: [
        "উচ্চতা-বিশিষ্ট বাণিজ্যিক টাওয়ার",
        "আধুনিক আবাসিক এস্টেট",
        "টার্নকি ইঞ্জিনিয়ারিং ও ডিজাইন",
        "যৌথ উদ্যোগে ভূমি উন্নয়ন",
      ],
      bottomTag: "আবাসিক · বাণিজ্যিক · অবকাঠামো",
    },
  },
} as const;
