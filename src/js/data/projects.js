/* ==========================================================================
   FEATURED PROJECTS DATA MODEL
   Complete Preserved Data Model for Virundhalayaa Home Foods Case Study
   ========================================================================== */

export const PROJECTS_DATA = [
  {
    id: "virundhaalayaa-brand-identity",
    title: "Virundhalayaa Home Foods — Brand Identity & Large-Format Print Design",
    subtitle: "End-to-End Brand Identity, Storefront Banners & Commercial Print System",
    role: "UI/Brand Designer • Print Designer",
    timeline: "1 Month • 2026",
    category: "Brand & Large-Format Print",
    tags: ["Brand Identity", "Storefront Banner (8x3 ft)", "Tamil Typography", "Print Production", "Standee Design"],
    thumbnailImg: "./src/assets/virundhaalayaa/ads-crest.png",
    websiteUrl: "https://www.virundhalayaa.com/",

    metadata: {
      role: "UI/Brand Designer • Print Designer",
      duration: "1 Month",
      year: "2026",
      tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma", "Tamil Calligraphy Engine"],
      category: "Brand & Large-Format Print",
      status: "Production Deployed",
      platform: "Physical Storefront & Digital Channels",
      deliverables: ["8 ft × 3 ft Storefront Banner", "Side Service Banner", "Standee Display", "Packaging Seals", "Digital Guidelines"]
    },

    gallery: [
      {
        title: "Main Storefront Banner (8 ft × 3 ft)",
        src: "./src/assets/virundhaalayaa/banner.png",
        caption: "Virundhaalayaa — Homemade food served with love. Gold & Emerald brand signature."
      },
      {
        title: "Handcrafted Tamil Calligraphy Logotype",
        src: "./src/assets/virundhaalayaa/logo-tamil.png",
        caption: "Custom handcrafted Tamil logotype paired with leaf monogram crest."
      },
      {
        title: "Daily Fresh Home-Cooked Menu & Service Standee",
        src: "./src/assets/virundhaalayaa/menu-card.png",
        caption: "Structured menu layout for daily meal subscribers, corporate lunch boxes, and delivery services."
      },
      {
        title: "ADS Gold Monogram Emblem",
        src: "./src/assets/virundhaalayaa/ads-crest.png",
        caption: "Gold embossed ADS emblem trademark for packaging seals, signage, and stationery."
      }
    ],

    overview: "Virundhalayaa is a cloud kitchen specializing in authentic homemade South Indian food. The client wanted a premium visual identity that would attract walk-in customers while maintaining a traditional, homely feel. The project included creating multiple large-format marketing assets installed at the physical location and preparing commercial print-ready artwork.",
    
    problem: "Designing for very large print sizes (8 ft × 3 ft) without quality loss, maintaining readability from a distance, balancing premium aesthetics with traditional South Indian branding, correcting Tamil text, and managing continuous client revisions while meeting strict commercial print specifications.",
    challenge: "Designing for very large print sizes (8 ft × 3 ft) without quality loss, maintaining readability from a distance, balancing premium aesthetics with traditional South Indian branding, correcting Tamil text, and managing continuous client revisions while meeting strict commercial print specifications.",
    
    goal: "Create a storefront and promotional print system that communicates: Homemade, Fresh, Traditional, Trustworthy, and Premium, while developing a structured design workflow that simplifies revision cycles.",
    businessGoal: "Create a storefront and promotional print system that communicates: Homemade, Fresh, Traditional, Trustworthy, and Premium, while developing a structured design workflow that simplifies revision cycles.",
    
    scope: [
      "Main storefront banner (8 ft × 3 ft)",
      "Side service banner",
      "Promotional standee",
      "Supporting marketing & delivery materials",
      "Commercial print-ready artwork preparation & bleed/scaling checks"
    ],
    constraints: [
      "Main storefront banner (8 ft × 3 ft)",
      "Side service banner",
      "Promotional standee",
      "Supporting marketing & delivery materials",
      "Commercial print-ready artwork preparation & bleed/scaling checks"
    ],

    research: [
      "Local restaurant and cloud kitchen branding benchmarks.",
      "Large-format banner readability & customer viewing distance math.",
      "Tamil typography calligraphic curves and correct rendering.",
      "User Insight: Customers value hygiene, homemade authenticity, and fast phone order numbers above decorative flourishes."
    ],
    competitorAnalysis: "Most local competitors suffered from visual clutter, poor typographic hierarchy, and illegible font choices. Virundhalayaa's system stands out by utilizing generous whitespace, structured service cards, and an emerald/gold luxury color palette.",

    personas: [
      { name: "Suresh (38, Corporate Professional)", role: "Daily Lunch Box Subscriber", goal: "Wants clean, authentic homemade food delivered punctually to office." },
      { name: "Meenakshi (62, Homemaker & Senior Citizen)", role: "Family Meal Plan Client", goal: "Seeks hygienic, low-oil traditional South Indian meals." }
    ],

    userJourney: [
      "1. Roadside View: Customer notices ADS Gold Emblem & Emerald Storefront Banner from 20 feet.",
      "2. Approach: Customer reads key meal packages (Bachelors, Senior Citizens, Events) on the Standee.",
      "3. Decision: Customer notes Swiggy/Zomato availability badges and prominent WhatsApp ordering contact.",
      "4. Fulfillment: Customer receives food box sealed with official ADS Gold Monogram Crest."
    ],

    informationArchitecture: [
      "ADS Monogram & Tamil Calligraphy Storefront Header",
      "Core Offerings Grid (Daily Meals, Bachelors, Senior Citizens, Gatherings)",
      "Special Services Bar (Sunday Specials, Pre-Booking, Corporate Boxes)",
      "Ordering Contacts & Delivery Partner Badges (Swiggy, Zomato, FSSAI)"
    ],

    wireframes: "Explored grid structures placing the brand mark at top center, followed by a structured 3-column service grid and a high-contrast footer containing contact numbers and delivery badges.",
    uiExploration: "Tested multiple layout combinations balancing visual weight between the Tamil logotype and English descriptors. Settled on a dual-language hero lockup with luxury gold accents.",
    designExploration: "Tested multiple layout combinations balancing visual weight between the Tamil logotype and English descriptors. Settled on a dual-language hero lockup with luxury gold accents.",

    typography: {
      primary: "Inter & Geist Mono (Clean UI & Technical Data)",
      calligraphy: "Custom Handcrafted Tamil Script (Authentic Heritage)",
      hierarchy: "Headline (72pt equivalent), Subhead (36pt equivalent), Body (18pt equivalent)"
    },

    colorSystem: {
      background: "#FAFAF7 (Warm Parchment Off-White)",
      primaryAccent: "#1B4332 (Deep Forest Emerald)",
      luxuryAccent: "#C5A059 (Warm Gold Monogram)",
      darkText: "#121214 (Rich Charcoal)"
    },

    components: [
      "8 ft × 3 ft Storefront Main Banner",
      "6 ft × 2.5 ft Service Entrance Side Banner",
      "5 ft × 2 ft Promotional Standee Display",
      "ADS Monogram Packaging Seals & Delivery Box Labels"
    ],

    responsiveBehavior: {
      physicalPrint: "Scales seamlessly from 2-inch packaging seals to 8-foot storefront banners without vector distortion.",
      digitalAdaptation: "Components collapse into single-column mobile views for WhatsApp promotional cards, Instagram posts, and Swiggy storefront headers."
    },

    finalSolution: [
      "8 ft × 3 ft Main Storefront Flex Banner",
      "Side Service Entrance Banner & Standee",
      "ADS Monogram Emblem for Packaging Seals",
      "Commercial Print Pre-Flight Vectors"
    ],

    outcome: [
      "100% Client Satisfaction & Immediate Signage Approval",
      "Established a High-Contrast Dual-Language Brand Identity System",
      "Zero DPI Pixelation & Perfect Commercial Bleed Execution"
    ],

    lessonsLearned: "Large-format print design requires strict pre-flight math for distant viewing and typography legibility. Applying structured UX design tokens to physical print assets dramatically speeds up revision approvals.",
    reflection: "Large-format print design requires strict pre-flight math for distant viewing and typography legibility. Applying structured UX design tokens to physical print assets dramatically speeds up revision approvals.",

    keyLearnings: [
      "Large-format print design requires meticulous attention to viewing distance mathematics and color pre-flight prep.",
      "Translating digital design system principles (tokens, components, spatial grids) to print speeds up revision cycles dramatically.",
      "Client collaboration improves when design decisions are anchored in user research and business goals."
    ],

    toolsUsed: ["Adobe Illustrator", "Adobe Photoshop", "Figma", "Tamil Calligraphy Engine"],

    designDecisions: {
      typography: "Paired custom Tamil calligraphic curves with clean geometric sans-serif to bridge traditional South Indian culinary heritage with modern, trustworthy design.",
      spacing: "Utilized an 8pt spatial grid scaled up for large-format print to maintain breathing room and prevent visual clutter from 15-foot viewing distances.",
      hierarchy: "Positioned the ADS Emblem and brand name at the optical top center, followed by categorized meal packages, placing actionable contact numbers in high-contrast footer pills.",
      accessibility: "Maintained a contrast ratio exceeding 8.5:1 for all text elements to ensure readability for senior citizens and under direct sunlight.",
      color: "Selected Deep Emerald (#1B4332) for freshness and hygiene, Warm Gold (#C5A059) for premium quality, and Parchment Off-White (#FAFAF7) for traditional warmth.",
      interaction: "Structured food packages into Bachelor, Senior Citizen, and Event cards, reducing cognitive load and speeding up customer order decisions."
    },

    challenges: {
      difficulties: "Managing ultra-large 300 DPI print files in Photoshop/Illustrator without vector rendering loss, and correcting complex Tamil font ligatures for print pre-flight checks.",
      feedbackPivots: "Initial client feedback requested listing every menu item; persuaded the client to group items into 4 core package cards to avoid visual chaos.",
      v2Roadmap: "Version 2 will introduce dynamic QR-code-enabled storefront standees linking directly to online WhatsApp ordering and eco-friendly packaging seal systems."
    }
  }
];
