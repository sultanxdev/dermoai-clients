// ============================================================
//  CENTRALIZED CLIENT CONFIGURATION — DERMOAI DEMO
//  ─────────────────────────────────────────────────────────
//  This is the single source of truth for website content,
//  contact details, SEO settings, theme, and feature flags.
//
//  IMPORTANT:
//  - This file contains illustrative demo content.
//  - Doctor identity, qualifications, clinic address, hours,
//    contact details, fees, ratings, and testimonials must be
//    verified/replaced before using this for a real clinic.
//  - Keep `demo.isDemo: true` while showing this preview.
// ============================================================

export const clientData = {
  // ── 0. SEO & GOOGLE INTEGRATION ───────────────────────────
  seo: {
    // Live domain for this DermoAI demo website.
    siteUrl: "https://dermoai.in",
    titleTemplate: "%s | DermoAI Skin & Hair Clinic",
    metaDescription:
      "Preview the DermoAI skin and hair clinic website demo. Explore dermatology service sections, sample doctor information, and WhatsApp appointment enquiries.",
    keywords:
      "DermoAI, dermatology clinic website demo, skin clinic website, dermatologist website design, clinic appointment booking, skin and hair care website",
    ogImage: "/og-image.png",

    // Add the real Google Search Console verification token before launch.
    googleSiteVerification: "",

    // Add the real Google Analytics 4 Measurement ID before launch.
    googleAnalyticsId: "",

    locale: "en_IN",
    region: "IN",
    twitterHandle: "",
  },

  // ── 1. DEMO / RESELLER FLAGS ──────────────────────────────
  // Keep this true for previews. Set false only after replacing
  // the sample content with verified clinic information.
  demo: {
    isDemo: true,
    bannerText:
      "DEMO WEBSITE — Sample clinic details and content for preview only.",
    bannerSubText:
      "This design can be customised with your clinic name, verified doctor profile, services, contact details, and branding.",
  },

  // ── 2. BRAND ──────────────────────────────────────────────
  brand: {
    name: "DermoAI Skin & Hair Clinic",
    tagline: "Thoughtful Care for Healthy Skin",
    logoText: "DermoAI",
    builtBy: "Sultandev",
  },

  // ── 3. DOCTOR PROFILE ─────────────────────────────────────
  // Fictional placeholder profile. Do not present as a real doctor.
  aboutDoctor: {
    heading: "Meet Your Dermatologist",
    name: "Dr. Aanya Mehta",
    role: "Sample Dermatologist Profile",
    credentials: "Demo profile — replace with verified qualifications",
    bioParagraphs: [
      "This is illustrative profile content for the DermoAI website preview. Replace it with the treating clinician's verified education, medical registration, and professional background.",
      "A real clinic profile can describe its approach to general dermatology, skin health, hair and scalp concerns, and aesthetic services, using only services the clinic actually provides.",
      "Every patient's needs are different. The clinic should provide an individual assessment and explain suitable options during a consultation.",
    ],
    highlights: [
      { value: "08+", label: "Sample Service Categories" },
      { value: "01", label: "Demo Doctor Profile" },
      { value: "100%", label: "Customisable Website Content" },
    ],
    ctaText: "Book a Consultation",
    imageUrl: "/doctor-portrait.png",
  },

  // ── 4. CONTACT & LOCATION ─────────────────────────────────
  // The phone number is carried over from the supplied config.
  // Confirm that it is the correct clinic/demo enquiry number.
  // Create and test the email inbox before publishing it.
  contact: {
    phone: "+91 9111951752",
    email: "appointments@dermoai.in",
    address: "Demo clinic address — replace with the verified address before launch",
    workingHours: "Mon – Sat: 10:00 AM – 7:00 PM (sample hours)",
    // Digits only: country code + number.
    whatsappNumber: "919111951752",
  },

  // ── 5. SOCIAL LINKS ───────────────────────────────────────
  // Empty values hide social icons until official profiles exist.
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
    whatsapp: "https://wa.me/919111951752",
  },

  // ── 6. APPOINTMENT FORM ───────────────────────────────────
  appointment: {
    formTitle: "Request an Appointment",
    formSubTitle:
      "Share your details on WhatsApp. The clinic can review your request and confirm availability.",
    submitVia: "whatsapp" as "whatsapp" | "email" | "both",
    fields: {
      name: {
        label: "Full Name",
        placeholder: "Enter your full name",
        required: true,
        enabled: true,
      },
      phone: {
        label: "Phone Number",
        placeholder: "+91 98765 00000",
        required: true,
        enabled: true,
      },
      email: {
        label: "Email Address",
        placeholder: "you@example.com",
        required: false,
        enabled: true,
      },
      service: {
        label: "Concern / Service",
        placeholder: "Select a service or describe your concern",
        required: false,
        enabled: true,
      },
      message: {
        label: "Additional Notes",
        placeholder: "Add a preferred day or any details for the clinic…",
        required: false,
        enabled: true,
      },
    },
    successMessage:
      "Your appointment request is ready. Send the pre-filled WhatsApp message so the clinic can review it.",
  },

  // ── 7. HERO SECTION ───────────────────────────────────────
  hero: {
    headline: "Confident Skin Starts with Thoughtful Care",
    subheadline:
      "Explore a sample skin and hair clinic experience with clear service information and a simple appointment enquiry process.",
    ctaText: "Book Appointment",
    imageUrl:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop",
    badge: "DermoAI clinic website demo",
    // Zero avoids displaying an invented clinic rating in the preview.
    rating: 0,
    patientCount: "Demo preview — no real patient count",
    ratingDisclaimer: "No verified clinic rating is configured.",
    note: {
      title: "Care begins with a conversation",
      text: "Share your concern and the clinic can guide you on the next step.",
    },
  },

  // ── 8. SERVICES ───────────────────────────────────────────
  services: [
    {
      id: "acne",
      title: "Acne & Breakout Care",
      description:
        "Information and consultation options for common acne and breakout concerns.",
      icon: "Sparkles",
    },
    {
      id: "pigmentation",
      title: "Pigmentation Care",
      description:
        "Consultation for uneven skin tone, dark spots, and pigmentation concerns.",
      icon: "Droplets",
    },
    {
      id: "hair-scalp",
      title: "Hair & Scalp Care",
      description:
        "Assessment and guidance for common hair and scalp concerns.",
      icon: "Stethoscope",
    },
    {
      id: "eczema",
      title: "Eczema & Dermatitis Consultation",
      description:
        "Support for discussing recurring irritation, dryness, and dermatitis concerns.",
      icon: "Leaf",
    },
    {
      id: "psoriasis",
      title: "Psoriasis Consultation",
      description:
        "A consultation option for people seeking an assessment of psoriasis concerns.",
      icon: "ShieldCheck",
    },
    {
      id: "chemical-peels",
      title: "Chemical Peel Consultation",
      description:
        "Discuss whether a professional skin-resurfacing treatment is appropriate.",
      icon: "Droplets",
    },
    {
      id: "laser-hair",
      title: "Laser Hair Reduction",
      description:
        "Learn about the clinic's laser hair-reduction service and suitability assessment.",
      icon: "Zap",
    },
    {
      id: "general-consultation",
      title: "General Skin Consultation",
      description:
        "A starting point for discussing skin concerns with a qualified clinician.",
      icon: "Stethoscope",
    },
  ],

  // ── 8B. TREATMENTS (FOR BOOKING FORM) ─────────────────────
  treatments: [
    { id: "acne", name: "Acne & Breakout Care" },
    { id: "pigmentation", name: "Pigmentation Care" },
    { id: "hair-scalp", name: "Hair & Scalp Care" },
    { id: "eczema", name: "Eczema & Dermatitis Consultation" },
    { id: "psoriasis", name: "Psoriasis Consultation" },
    { id: "chemical-peels", name: "Chemical Peel Consultation" },
    { id: "laser-hair", name: "Laser Hair Reduction" },
    { id: "general-consultation", name: "General Skin Consultation" },
  ],

  // ── 8C. BOOKING FORM CONFIG ───────────────────────────────
  booking: {
    enabled: true,
    formTitle: "Book Your Appointment",
    formSubtitle:
      "Send an enquiry with your preferred service and contact details.",
    successMessage:
      "Your request is ready to share on WhatsApp. The clinic should confirm the appointment separately.",
    stickyCtaEnabled: true,
  },

  // ── 9. TESTIMONIALS ───────────────────────────────────────
  // These are clearly labelled sample quotes, not real patient reviews.
  // Replace them only with genuine reviews used with permission.
  testimonials: [
    {
      id: 1,
      name: "Sample Patient 01",
      text: "The appointment process was clear and the information was easy to understand.",
      rating: 5,
      source: "Demo sample — not a real review",
    },
    {
      id: 2,
      name: "Sample Patient 02",
      text: "The website made it simple to find the service information and send an enquiry.",
      rating: 5,
      source: "Demo sample — not a real review",
    },
    {
      id: 3,
      name: "Sample Patient 03",
      text: "A clean and straightforward clinic website experience.",
      rating: 5,
      source: "Demo sample — not a real review",
    },
  ],

  // ── 10. FAQs ──────────────────────────────────────────────
  faqs: [
    {
      question: "Do I need to book an appointment in advance?",
      answer:
        "For this demo, use the appointment form to send an enquiry on WhatsApp. The clinic should confirm availability directly.",
    },
    {
      question: "What are the consultation charges?",
      answer:
        "Consultation fees are not configured in this demo. Contact the clinic for its current fees, or add verified pricing before launch.",
    },
    {
      question: "What services are listed on this website?",
      answer:
        "This sample website includes acne and breakout care, pigmentation care, hair and scalp care, eczema and dermatitis consultation, psoriasis consultation, chemical peel consultation, laser hair reduction, and general skin consultation. Confirm the actual services with the clinic before publishing.",
    },
    {
      question: "Who can enquire with the clinic?",
      answer:
        "The sample appointment form is designed for general enquiries. The clinic should confirm its patient eligibility and appointment policies.",
    },
    {
      question: "Are the doctor profile and patient reviews real?",
      answer:
        "No. This is a website demo. The doctor profile, testimonials, and other sample details must be replaced with verified clinic information before the website goes live.",
    },
  ],

  // ── 11. THEME / COLORS ────────────────────────────────────
  // Deep indigo, muted green, and warm neutral palette.
  colors: {
    primary: "#282B4A",
    primaryHover: "#3A4E39",
    accent: "#FAF8F5",
    background: "#F5F6F0",
    textMain: "#4B624A",
    textMuted: "#4B624A",
  },

  // ── 12. TYPOGRAPHY ─────────────────────────────────────────
  typography: {
    fontName: "Geist Mono",
    fontFamily: "var(--font-mono), 'Geist Mono', monospace",
    googleFontUrl: "https://fonts.google.com/specimen/Geist+Mono",
    className: "font-mono",
  },
};
