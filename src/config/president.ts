export interface TimelineEvent {
  yearOrEra: string;
  title: string;
  category: "education" | "human-rights" | "social-welfare" | "leadership";
  description: string;
  badge: string;
}

export interface HumanitarianHighlight {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  iconName: string;
  badge: string;
  accentColor: string;
}

export const presidentProfile = {
  name: "Mohammed Shafi H Mahabari",
  salutation: "Janab",
  designation: "President",
  organization: "Warsia Educational & Social Development Trust",
  dateOfBirth: "26 November 1967",
  location: "Vijayapura (Bijapur), Karnataka, India",
  tagline: "A Life Dedicated to Education, Humanity, Equality and Social Service",
  portrait: "/images/president/mohammed-shafi-mahabari.jpg",
  portraitSquare: "/images/president/mohammed-shafi-mahabari-square.jpg",
  portraitCloseup: "/images/president/mohammed-shafi-mahabari-closeup.jpg",

  introductoryBio: [
    "Born on 26 November 1967, Mohammed Shafi H Mahabari is a respected and well-known personality in Vijayapura (Bijapur), Karnataka, recognized for his compassion, educational contributions, leadership, and unwavering commitment to social welfare.",
    "A kind-hearted individual with a deep sense of responsibility towards society, he has dedicated much of his life to uplifting underprivileged communities, supporting people in need, promoting education, and standing up for human rights and social justice.",
    "His philosophy is rooted in a simple yet powerful belief: humanity is the greatest service, and every individual deserves dignity, respect, and equal opportunities.",
  ],

  credentials: [
    {
      title: "Master of Arts (M.A.)",
      field: "Post-Graduate Higher Education",
      description: "Advanced post-graduate qualification reflecting dedication to humanities and scholarly learning.",
      badge: "Post-Graduate",
    },
    {
      title: "Bachelor of Education (B.Ed.)",
      field: "Pedagogy & Teacher Training",
      description: "Professional teaching qualification dedicated to educational methodologies and student empowerment.",
      badge: "Academic Degree",
    },
    {
      title: "General Secretary",
      field: "All India Human Rights, Vijayapura",
      description: "Committed leadership advocating for civil rights, social justice, and constitutional equality for all citizens.",
      badge: "Human Rights Leadership",
    },
    {
      title: "Trust President",
      field: "Warsia Educational & Social Development Trust",
      description: "Visionary leadership providing equal honorariums for Masjid Imams and Temple Pandits, blood donation drives, and food relief.",
      badge: "Humanitarian Founder",
    },
  ],

  educationSection: {
    title: "Educational Background & Commitment to Learning",
    subtitle: "Believing that knowledge is the true catalyst of human dignity and self-reliance.",
    narrative: [
      "Education has always been an important part of his life and social philosophy. He holds a Master of Arts (M.A.) degree and a Bachelor of Education (B.Ed.), reflecting his dedication to academic excellence and the development of future generations.",
      "Beyond his academic qualifications, he has demonstrated a genuine passion for teaching and sharing knowledge. During his educational career, he voluntarily delivered lectures at B.Ed. colleges in Vijayapura without accepting any payment.",
      "His willingness to offer his knowledge and teaching experience free of cost reflects his belief that education should be accessible and that empowering future educators is an investment in society's future.",
    ],
    highlights: [
      "Holder of Master of Arts (M.A.) and Bachelor of Education (B.Ed.) degrees",
      "Delivered honorary lectures at B.Ed. colleges in Vijayapura free of cost",
      "Passionate advocate for teacher training, student mentoring, and literacy",
      "Firm conviction that empowering educators builds a progressive society",
    ],
  },

  humanRightsSection: {
    title: "Leadership & Human Rights Advocacy",
    subtitle: "Courageous grassroots leadership standing shoulder-to-shoulder with the common citizen.",
    role: "General Secretary of All India Human Rights, Vijayapura",
    narrative: [
      "Alongside his educational and social contributions, Mohammed Shafi H Mahabari serves as the General Secretary of All India Human Rights, Vijayapura.",
      "Through his association with human rights activities, he has remained committed to advocating for justice, equality, dignity, and the protection of individual rights.",
      "He has been actively associated with social causes and public struggles, including his involvement in the struggle and strike concerning Bus Stand Road in Vijayapura. His participation reflects his willingness to stand alongside ordinary people and raise concerns about matters affecting the community.",
      "His leadership is guided by the conviction that meaningful social change requires courage, collective responsibility, and a willingness to speak for those whose voices often go unheard.",
    ],
    highlights: [
      "Serves as General Secretary of All India Human Rights, Vijayapura",
      "Stood alongside citizens in the public struggle and strike regarding Bus Stand Road",
      "Active defender of civil liberties, dignity, and constitutional justice",
      "Voice for vulnerable and underprivileged communities facing civic hardship",
    ],
  },

  humanitarianHighlights: [
    {
      id: "mass-marriages",
      title: "Mass Marriage Initiatives",
      subtitle: "Alleviating Economic Burdens for Deserving Families",
      description:
        "Recognizing the severe financial difficulties faced by economically disadvantaged families during wedding ceremonies, Mohammed Shafi H Mahabari has been actively involved in organizing dignified mass marriage programmes in Vijayapura.",
      points: [
        "Significantly eases the financial distress on economically weaker families",
        "Enables young couples to embark upon married life with dignity and communal blessing",
        "Fosters community solidarity, transparent coordination, and social equality",
      ],
      iconName: "Diversity1",
      badge: "Social Welfare",
      accentColor: "#006000",
    },
    {
      id: "annual-food-distribution",
      title: "Annual Food-Kit Distribution (~500 Kits)",
      subtitle: "Festive Joy Across Faiths During Ramadan & Diwali",
      description:
        "Promoting compassion, generosity, and communal harmony, he leads the annual distribution of approximately 500 comprehensive food ration kits during both Ramadan and Diwali across Vijayapura.",
      points: [
        "Annual distribution of approximately 500 food kits during Ramadan and Diwali",
        "Ensures vulnerable families celebrate festive occasions with nourishment and joy",
        "Unconditional outreach across religious lines, exemplifying genuine brotherhood",
      ],
      iconName: "VolunteerActivism",
      badge: "Interfaith Relief",
      accentColor: "#F27501",
    },
    {
      id: "underprivileged-support",
      title: "Continuous Support for Vulnerable Families",
      subtitle: "Year-Round Compassion Beyond Seasonal Initiatives",
      description:
        "His commitment to social welfare extends continuously throughout the year. He actively assists poor and vulnerable families facing medical hardship, livelihood crises, or immediate financial distress.",
      points: [
        "Direct personal involvement ensuring help reaches verified households",
        "Support for struggling seniors, distressed widows, and families in acute crisis",
        "Rooted in the belief that even a small act of kindness transforms a human life",
      ],
      iconName: "Handshake",
      badge: "Grassroots Aid",
      accentColor: "#002887",
    },
  ],

  visionInHumanity: {
    title: "A Vision Rooted in Humanity",
    subtitle: "Building a society where secular brotherhood and compassion are the living standard.",
    narrative: [
      "A defining aspect of his social philosophy is his commitment to unity and mutual respect among different religious communities.",
      "He believes that service to humanity should never be restricted by religion, caste, community, or background.",
      "This philosophy is reflected in the work of Warsia Educational & Social Development Trust, under his leadership, particularly its signature initiative: providing dignified monthly financial assistance to both Masjid Imams and Temple Pandits with absolute parity.",
      "Through these initiatives, the trust seeks to recognize the contributions of religious leaders and support those who dedicate their lives to serving their respective communities.",
      "His vision also extends to voluntary blood donation networks saving lives at critical hours, educational encouragement, and community social relief.",
    ],
    pillars: [
      "Monthly financial support for Masjid Imams and Temple Pandits with absolute parity",
      "24/7 voluntary blood donor mobilization for emergency hospital patients",
      "Educational guidance, moral literacy, and foundational study support for youth",
      "Equitable food ration distribution and winter welfare for distressed households",
      "Fostering interfaith fraternity, mutual respect, and secular peace in Karnataka",
    ],
  },

  timeline: [
    {
      yearOrEra: "26 Nov 1967",
      title: "Born in Vijayapura (Bijapur), Karnataka",
      category: "leadership",
      badge: "Early Foundations",
      description:
        "Born in the historic city of Vijayapura, developing an early and enduring sensitivity towards social equality, community welfare, and human dignity.",
    },
    {
      yearOrEra: "Academic Era",
      title: "Attained M.A. and B.Ed. Qualifications",
      category: "education",
      badge: "Higher Education",
      description:
        "Earned his Master of Arts (M.A.) and Bachelor of Education (B.Ed.), establishing a rigorous academic foundation focused on pedagogy, literature, and social development.",
    },
    {
      yearOrEra: "Educational Service",
      title: "Honorary Lectures at B.Ed. Colleges",
      category: "education",
      badge: "Pro-Bono Teaching",
      description:
        "Voluntarily delivered academic lectures at B.Ed. teacher training colleges in Vijayapura free of cost, investing his knowledge into shaping future generations of educators.",
    },
    {
      yearOrEra: "Human Rights Leadership",
      title: "General Secretary – All India Human Rights, Vijayapura",
      category: "human-rights",
      badge: "Advocacy",
      description:
        "Appointed General Secretary of All India Human Rights, Vijayapura, actively defending civil rights, constitutional dignity, and social justice for marginalized citizens.",
    },
    {
      yearOrEra: "Public Struggle",
      title: "Bus Stand Road Public Movement & Strike",
      category: "human-rights",
      badge: "Civic Action",
      description:
        "Stood shoulder-to-shoulder with the public in the civic struggle and strike regarding Bus Stand Road in Vijayapura, giving voice to ordinary citizens.",
    },
    {
      yearOrEra: "Community Upliftment",
      title: "Mass Marriage Community Programmes",
      category: "social-welfare",
      badge: "Social Welfare",
      description:
        "Organized community mass marriage initiatives to alleviate heavy financial burdens on economically disadvantaged families, helping couples wed with honor.",
    },
    {
      yearOrEra: "Annual Tradition",
      title: "Ramadan & Diwali ~500 Food-Kit Distribution",
      category: "social-welfare",
      badge: "Interfaith Charity",
      description:
        "Spearheaded the annual distribution of approximately 500 food ration kits during Ramadan and Diwali, sharing celebration and sustenance across all religious backgrounds.",
    },
    {
      yearOrEra: "2000 – Present",
      title: "President – Warsia Educational & Social Development Trust",
      category: "leadership",
      badge: "Trust Leadership",
      description:
        "Guiding the trust to pioneer dignified monthly honorariums for both Masjid Imams and Temple Pandits, blood donation drives, educational outreach, and continuous humanitarian aid.",
    },
  ] as TimelineEvent[],

  philosophy: {
    quote:
      "True greatness is not measured by wealth, position, or recognition, but by the lives we touch, the people we uplift, and the kindness we share.",
    slogan: "Service to Humanity – The Mark of True Faith.",
    reflection:
      "For Mohammed Shafi H Mahabari, social service is not merely an activity; it is a sacred responsibility and a lifelong commitment. His journey reflects the timeless values of generosity, education, courage, equality, and humanity.",
  },
};

