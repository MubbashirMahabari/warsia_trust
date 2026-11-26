import { FAQItem } from "./types";

export const WELCOME_MESSAGE =
  "Welcome to Warsia Educational & Social Development Trust! I am here to help you learn about our mission, activities, and community services. How can I assist you?";

export const FALLBACK_MESSAGE =
  "Sorry, I don't have an answer to that question yet. Please contact Warsia Trust directly for assistance.";

export const faqsData: FAQItem[] = [
  {
    id: "about-trust",
    category: "about",
    categoryLabel: "About Trust",
    question: "What is Warsia Educational & Social Development Trust?",
    answer:
      "Warsia Educational & Social Development Trust is an officially registered non-profit humanitarian organization based in Vijayapura (Bijapur), Karnataka. Founded under the leadership of President Mohammed Shafi H Mahabari, the trust operates on the core conviction: 'Service to Humanity – The Mark of True Faith'. We run regular monthly assistance for religious leaders, a 24/7 emergency blood donation network, child education guidance, mass marriages, and festive food kit distribution.",
    keywords: [
      "about",
      "warsia",
      "trust",
      "what is",
      "organization",
      "who are you",
      "overview",
      "bijapur",
      "vijayapura",
      "darphan",
    ],
    action: {
      label: "Read Full Trust Story",
      url: "/about",
      type: "link",
    },
    suggestedFollowUps: ["trust-mission", "trust-vision", "president-bio"],
  },
  {
    id: "trust-mission",
    category: "mission-vision",
    categoryLabel: "Mission & Vision",
    question: "What is the mission of Warsia Trust?",
    answer:
      "Our Mission is to serve society with compassion and equality through regular financial assistance for spiritual leaders (both Masjid Imams and Temple Pandits), rapid hospital emergency blood access, foundational educational support for underprivileged youth, and direct food relief without distinction of faith, caste, or background.",
    keywords: [
      "mission",
      "purpose",
      "goal",
      "aim",
      "objective",
      "values",
      "commitment",
    ],
    action: {
      label: "Explore Our Mission",
      url: "/about",
      type: "link",
    },
    suggestedFollowUps: ["trust-vision", "religious-equality-imams", "religious-equality-pandits"],
  },
  {
    id: "trust-vision",
    category: "mission-vision",
    categoryLabel: "Mission & Vision",
    question: "What is the vision of Warsia Trust?",
    answer:
      "Our Vision is a united, compassionate Vijayapura where mutual brotherhood flourishes across all communities and no family is left unsupported during medical emergencies, bereavement, or economic hardship. We envision a society where service to fellow human beings transcends all social divisions.",
    keywords: [
      "vision",
      "future",
      "philosophy",
      "aspiration",
      "dream",
      "brotherhood",
      "unity",
    ],
    action: {
      label: "Our Guiding Values",
      url: "/about",
      type: "link",
    },
    suggestedFollowUps: ["trust-mission", "about-trust"],
  },
  {
    id: "president-bio",
    category: "president",
    categoryLabel: "Leadership",
    question: "Who is the President of Warsia Trust?",
    answer:
      "The President of Warsia Trust is Mohammed Shafi H Mahabari (born 26 November 1967). He is a respected educationalist and social leader in Vijayapura (Bijapur), Karnataka. He holds M.A. and B.Ed. degrees and serves as General Secretary of All India Human Rights in Vijayapura. He has dedicated his life to education, communal harmony, mass marriages, and hands-on welfare.",
    keywords: [
      "president",
      "shafi",
      "mahabari",
      "mohammed shafi",
      "leader",
      "founder",
      "biography",
      "who is the president",
      "head",
    ],
    action: {
      label: "View President Biography",
      url: "/about/president",
      type: "link",
    },
    suggestedFollowUps: ["president-education", "president-human-rights", "fieldwork"],
  },
  {
    id: "president-education",
    category: "president",
    categoryLabel: "Leadership",
    question: "What are the educational qualifications of the President?",
    answer:
      "President Mohammed Shafi H Mahabari holds advanced post-graduate and professional academic degrees: Master of Arts (M.A.) and Bachelor of Education (B.Ed.). His academic training in pedagogy and humanities strongly guides the trust's commitment to child education, learning mentorship, and student retention in Vijayapura.",
    keywords: [
      "education of president",
      "qualifications",
      "degrees",
      "ma",
      "b.ed",
      "bed",
      "master of arts",
      "academic",
      "study",
    ],
    action: {
      label: "President Academic Profile",
      url: "/about/president#education-section",
      type: "link",
    },
    suggestedFollowUps: ["president-bio", "president-human-rights", "education-development"],
  },
  {
    id: "president-human-rights",
    category: "president",
    categoryLabel: "Leadership",
    question: "What are the President's human rights and advocacy activities?",
    answer:
      "Mohammed Shafi H Mahabari serves as the General Secretary of All India Human Rights, Vijayapura. His advocacy includes leading peaceful civic rallies for road infrastructure, submitting formal petitions at the Deputy Commissioner's office for citizens' welfare, resolving community grievances, and personally leading cleanliness initiatives under Swachh Bharat.",
    keywords: [
      "human rights",
      "all india human rights",
      "general secretary",
      "advocacy",
      "rights",
      "dc office",
      "petition",
      "protest",
      "swachh bharat",
    ],
    action: {
      label: "Human Rights Journey",
      url: "/about/president#human-rights-section",
      type: "link",
    },
    suggestedFollowUps: ["president-bio", "fieldwork", "contact-info"],
  },
  {
    id: "religious-equality-imams",
    category: "initiatives",
    categoryLabel: "Religious Harmony",
    question: "How does the monthly assistance for Masjid Imams work?",
    answer:
      "Warsia Trust provides dignified regular monthly financial assistance directly to Masjid Imams in Vijayapura. This initiative honors their dedicated spiritual guidance, daily prayers, and moral teaching in the community. It is carried out with complete parity alongside our Temple Pandit initiative to champion mutual brotherhood.",
    keywords: [
      "masjid",
      "imam",
      "imams",
      "mosque",
      "honorarium",
      "monthly assistance",
      "muslim",
      "prayers",
    ],
    action: {
      label: "Masjid Imam Initiative",
      url: "/initiatives/masjid-imam-support",
      type: "link",
    },
    suggestedFollowUps: ["religious-equality-pandits", "trust-mission"],
  },
  {
    id: "religious-equality-pandits",
    category: "initiatives",
    categoryLabel: "Religious Harmony",
    question: "How does the monthly assistance for Temple Pandits work?",
    answer:
      "Warsia Trust provides regular monthly financial honorariums to Temple Pandits in Vijayapura with absolute parity alongside Masjid Imams. This program honors their sacred devotion, spiritual rites, and cultural care. By supporting spiritual leaders of both faiths equally, Warsia Trust sets a living model of secular equality and peace.",
    keywords: [
      "temple",
      "pandit",
      "pandits",
      "pujari",
      "hindu",
      "honorarium",
      "monthly support",
      "harmony",
    ],
    action: {
      label: "Temple Pandit Initiative",
      url: "/initiatives/temple-pandit-support",
      type: "link",
    },
    suggestedFollowUps: ["religious-equality-imams", "trust-mission"],
  },
  {
    id: "blood-donation",
    category: "blood-donation",
    categoryLabel: "Blood Care",
    question: "How does the emergency blood donation network operate?",
    answer:
      "Warsia Trust operates a 24/7 voluntary emergency blood donor coordination network across Vijayapura district. When hospital patients face urgent surgeries, trauma emergencies, maternal care, or rare blood group needs, our coordinators mobilize willing voluntary donors immediately. All donations are 100% voluntary, safe, and non-commercial.",
    keywords: [
      "blood",
      "blood donation",
      "blood donor",
      "emergency",
      "hospital",
      "rare blood group",
      "plasma",
      "helpline",
      "patient",
      "need blood",
    ],
    action: {
      label: "Emergency Blood Desk (Call)",
      url: "tel:+919449779786",
      type: "tel",
    },
    suggestedFollowUps: ["contact-info", "volunteering"],
  },
  {
    id: "food-distribution",
    category: "welfare",
    categoryLabel: "Community Welfare",
    question: "What are the Ramadan and Diwali food distribution drives?",
    answer:
      "Every year during Ramadan and Diwali, Warsia Trust organizes extensive humanitarian food relief drives, distributing approximately 500 comprehensive food ration kits to underprivileged families in Vijayapura. Each kit contains essential grains and provisions, ensuring vulnerable families can celebrate auspicious occasions with dignity and joy.",
    keywords: [
      "food",
      "ration",
      "food kit",
      "food kits",
      "ramadan",
      "diwali",
      "distribution",
      "grocery",
      "relief",
      "500",
    ],
    action: {
      label: "Explore Community Welfare",
      url: "/initiatives/social-development",
      type: "link",
    },
    suggestedFollowUps: ["fieldwork", "volunteering"],
  },
  {
    id: "fieldwork",
    category: "welfare",
    categoryLabel: "Fieldwork",
    question: "What is President's Fieldwork and grassroots community action?",
    answer:
      "President Mohammed Shafi Mahabari believes in hands-on leadership from the ground. His documented fieldwork includes personally distributing food grains to families, sweeping streets as part of Swachh Bharat, leading public rallies for road repairs, submitting citizen petitions to the District Commissioner, and conducting community mass marriages.",
    keywords: [
      "fieldwork",
      "work",
      "ground",
      "action",
      "swachh bharat",
      "protest",
      "mass marriage",
      "photos",
      "gallery",
    ],
    action: {
      label: "View Fieldwork Gallery",
      url: "/gallery",
      type: "link",
    },
    suggestedFollowUps: ["president-bio", "food-distribution"],
  },
  {
    id: "education-development",
    category: "initiatives",
    categoryLabel: "Education",
    question: "What educational development work does Warsia Trust do?",
    answer:
      "Warsia Trust focuses on student retention in underprivileged neighborhoods of Vijayapura. We provide foundational learning guidance, youth mentoring, moral and humanitarian ethics education, and champion girls' schooling. We work directly with parents to overcome hesitation and keep children enrolled in formal education.",
    keywords: [
      "education",
      "school",
      "learning",
      "students",
      "children",
      "mentoring",
      "girls education",
      "study",
      "youth",
    ],
    action: {
      label: "Education Initiatives",
      url: "/initiatives/education",
      type: "link",
    },
    suggestedFollowUps: ["president-education", "volunteering"],
  },
  {
    id: "volunteering",
    category: "about",
    categoryLabel: "Volunteering",
    question: "How can I volunteer with Warsia Trust?",
    answer:
      "You can volunteer with Warsia Trust by contributing your time and skills. Areas of contribution include: emergency blood donation coordination, educational mentorship, food ration kit distribution, event organizing, and community outreach. Connect with our volunteer desk via our online form or directly on WhatsApp at +91 9449779786.",
    keywords: [
      "volunteer",
      "join",
      "help",
      "contribute",
      "participate",
      "get involved",
      "become a volunteer",
    ],
    action: {
      label: "Join as Volunteer",
      url: "/volunteer",
      type: "link",
    },
    suggestedFollowUps: ["contact-info", "blood-donation"],
  },
  {
    id: "trust-address",
    category: "contact",
    categoryLabel: "Location",
    question: "What is the official address of Warsia Trust?",
    answer:
      "The official headquarters of Warsia Educational & Social Development Trust is located at:\nNear PDJ High School, Darbar Galli, Vijayapur – 586101, Karnataka, India.",
    keywords: [
      "address",
      "location",
      "office",
      "where are you located",
      "headquarters",
      "bijapur",
      "vijayapur",
      "near pdj high school",
      "darbar galli",
      "pincode",
    ],
    action: {
      label: "View Office Location",
      url: "https://maps.google.com/?q=Darbar+Galli+Vijayapura+Karnataka+586101",
      type: "link",
      isExternal: true,
    },
    suggestedFollowUps: ["contact-info", "about-trust"],
  },
  {
    id: "contact-info",
    category: "contact",
    categoryLabel: "Contact",
    question: "How can I contact Warsia Trust?",
    answer:
      "You can reach Warsia Trust through any of our official helpline numbers:\n• +91 9449779786 (Primary 24/7)\n• +91 9620304427\n• +91 9606406210\n\nYou can also message us directly on WhatsApp at +91 9449779786 or visit our office near PDJ High School, Darbar Galli, Vijayapura.",
    keywords: [
      "contact",
      "phone",
      "mobile",
      "telephone",
      "call",
      "whatsapp",
      "number",
      "reach",
      "helpline",
    ],
    action: {
      label: "Chat on WhatsApp",
      url: "https://wa.me/919449779786?text=Hello%20Warsia%20Trust%2C%20I%20have%20an%20inquiry.",
      type: "whatsapp",
      isExternal: true,
    },
    suggestedFollowUps: ["trust-address", "blood-donation"],
  },
  {
    id: "darphan-registration",
    category: "about",
    categoryLabel: "Registration",
    question: "Is Warsia Trust registered with the Government?",
    answer:
      "Yes, Warsia Educational & Social Development Trust is an officially registered non-governmental organization adhering strictly to public trust compliance. It is recognized on the NITI Aayog NGO Darphan portal of the Government of India under official Darphan ID: KA/2026/0996453.",
    keywords: [
      "darphan",
      "registration",
      "registered",
      "legal",
      "government",
      "niti aayog",
      "darpan id",
      "ka/2026/0996453",
      "verified",
      "compliance",
    ],
    action: {
      label: "View Trust Credentials",
      url: "/about",
      type: "link",
    },
    suggestedFollowUps: ["about-trust", "contact-info"],
  },
];

export function getQuickQuestions(): FAQItem[] {
  const quickIds = [
    "about-trust",
    "president-bio",
    "religious-equality-imams",
    "blood-donation",
    "food-distribution",
    "contact-info",
  ];
  return quickIds
    .map((id) => faqsData.find((f) => f.id === id))
    .filter((f): f is FAQItem => Boolean(f));
}

export function getFAQById(id: string): FAQItem | undefined {
  return faqsData.find((item) => item.id === id);
}

/**
 * Intelligent keyword matching algorithm:
 * 1. Checks exact FAQ question match.
 * 2. Matches normalized user query words against FAQ keywords and question text.
 * 3. Scores each FAQ and returns highest scoring match above threshold.
 */
export function findMatchingFAQ(userQuery: string): FAQItem | null {
  const cleanQuery = userQuery.trim().toLowerCase();
  if (!cleanQuery) return null;

  // 1. Direct exact or substring match with question
  for (const faq of faqsData) {
    if (
      cleanQuery === faq.question.toLowerCase() ||
      faq.question.toLowerCase().includes(cleanQuery) ||
      cleanQuery.includes(faq.question.toLowerCase())
    ) {
      return faq;
    }
  }

  // 2. Tokenized keyword scoring
  // Remove punctuation and split into tokens
  const queryWords = cleanQuery
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2); // Ignore very short words like 'is', 'a', 'in', 'to'

  if (queryWords.length === 0) {
    // If user only typed something short like "hi", "hey"
    if (cleanQuery.includes("hi") || cleanQuery.includes("hello")) {
      return faqsData.find((f) => f.id === "about-trust") || null;
    }
    return null;
  }

  let bestMatch: FAQItem | null = null;
  let highestScore = 0;

  for (const faq of faqsData) {
    let score = 0;
    const faqQuestionLower = faq.question.toLowerCase();
    const faqKeywords = faq.keywords.map((k) => k.toLowerCase());

    for (const word of queryWords) {
      // High score if word matches a specific keyword
      for (const keyword of faqKeywords) {
        if (keyword === word) {
          score += 5;
        } else if (keyword.includes(word) || word.includes(keyword)) {
          score += 3;
        }
      }

      // Medium score if word appears in the question title
      if (faqQuestionLower.includes(word)) {
        score += 4;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = faq;
    }
  }

  // Threshold to avoid weak false positives
  if (highestScore >= 3 && bestMatch) {
    return bestMatch;
  }

  return null;
}
