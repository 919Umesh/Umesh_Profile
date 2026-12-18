export const site = {
  name: "Umesh Shahi Thakuri",
  title: "Flutter Developer",
  location: "Kathmandu, Nepal",
  email: "thakuriumesh919@gmail.com",
  phone: "9868732774",
  description:
    "Flutter Developer based in Kathmandu, building cross-platform mobile applications with clean architecture and scalable systems.",
} as const;

export const links = [
  { label: "GitHub", href: "https://github.com/919Umesh" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/umesh-shahi-4a71b5324" },
  { label: "Email", href: "mailto:thakuriumesh919@gmail.com" },
] as const;

export const hero = {
  line1: "Flutter",
  line2: "developer",
  line3: "building",
  line3End: "cross-platform apps.",
  intro:
    "I'm Umesh Shahi Thakuri, a software engineer with 30+ months of experience building cross-platform mobile applications. I care about clean architecture, performance, and delivering user-centric solutions.",
  cta1: "View work",
  cta2: "Get in touch",
} as const;

export const techStack = [
  "Flutter",
  "Dart",
  "BLoC",
  "Provider",
  "GetX",
  "Firebase",
  "Supabase",
  "PostgreSQL",
  "SQL Lite",
  ".NET APIs",
  "FlutterFlow",
  "Git",
  "Android Studio",
  "Google Analytics",
] as const;

export type Project = {
  year: string;
  stack: string;
  title: string;
  description: string;
  url?: string;
};

export const projects: Project[] = [
  {
    year: "2025",
    stack: "FlutterFlow / Supabase / PostgreSQL",
    title: "Krayam",
    description:
      "E-commerce platform with scalable workflows, automated rider assignment, inbound inventory handling, order packing, and third-party payment integrations.",
    url: "https://dev.krayam.com",
  },
  {
    year: "2024",
    stack: "Flutter / Dart / .NET APIs / Firebase",
    title: "OMS Sales Force",
    description:
      "Sales force management app with real-time data sync, MVC architecture, and optimized performance for field operations.",
    url: "https://play.google.com/store/apps/details?id=com.solution.omssalesforce",
  },
  {
    year: "2024",
    stack: "Flutter / Dart / GetX / BLoC",
    title: "OMS ERP",
    description:
      "Enterprise resource planning mobile app built with clean architecture, integrating backend APIs for seamless business operations.",
    url: "https://play.google.com/store/apps/details?id=com.globaltech.erpsolution",
  },
  {
    year: "2024",
    stack: "Flutter / Dart / Firebase",
    title: "OMS Retails",
    description:
      "Retail commerce application with optimized UI responsiveness, state management, and regular feature updates based on user feedback.",
    url: "https://play.google.com/store/apps/details?id=com.omsretails.retailsoms.oms",
  },
  {
    year: "2024",
    stack: "Flutter / Dart / Firebase",
    title: "OMS B2B",
    description:
      "Business-to-business commerce app with clean architecture and seamless data flow through backend API integration.",
    url: "https://play.google.com/store/apps/details?id=com.globaltech.b2b",
  },
  {
    year: "2024",
    stack: "Flutter / Dart / .NET APIs",
    title: "OMS Mechanic",
    description:
      "Mechanic service management app with real-time updates and performance-optimized mobile experience.",
    url: "https://play.google.com/store/apps/details?id=com.globaltech.mechanic",
  },
  {
    year: "2024",
    stack: "Flutter / Dart / .NET APIs",
    title: "OMS Parking",
    description:
      "Parking management solution with efficient state management and responsive cross-platform design.",
    url: "https://play.google.com/store/apps/details?id=com.solution.omsparking",
  },
];

export type Experience = {
  period: string;
  role: string;
  company: string;
  url?: string;
  description: string;
  tags: string[];
};

export const experience: Experience[] = [
  {
    period: "2025 — Present",
    role: "Flutter Developer",
    company: "Inovaara Technologies",
    url: "https://www.inovaara.com/",
    description:
      "Designed and developed an e-commerce platform using FlutterFlow. Built automated operational flows including rider assignment, inbound inventory, and order packing. Delivered third-party integrations and set up analytics with Google Analytics.",
    tags: ["FlutterFlow", "Supabase", "PostgreSQL", "Google Analytics"],
  },
  {
    period: "2023 — 2025",
    role: "Mid-level Mobile Developer",
    company: "Global Tech Nepal",
    url: "https://www.globaltech.com.np/",
    description:
      "Built cross-platform mobile apps with Flutter using MVC and Clean Architecture. Implemented state management with GetX, Provider, and BLoC. Shipped the OMS suite to the Play Store.",
    tags: ["Flutter", "Dart", ".NET APIs", "Firebase", "GetX", "BLoC"],
  },
  {
    period: "2023",
    role: "Supporting Officer (Account)",
    company: "Global Tech Nepal",
    url: "https://www.globaltech.com.np/",
    description:
      "Provided training on accounting software, managed audit reports and financial statements, and collaborated with clients from organizations like Foodmandu, Black Horse, and Rita Automobile.",
    tags: ["Accounting Software", "Training", "Client Relations"],
  },
];

export const about = {
  intro:
    "Software engineer with 30+ months of experience building cross-platform mobile apps and e-commerce platforms. I've shipped six production apps to the Play Store and led operational automation using Flutter, Supabase, Firebase, and .NET APIs.",
  second:
    "Currently at Inovaara Technologies working on scaling and integrations. Previously shipped the OMS suite at Global Tech Nepal. Based in Kathmandu, pursuing a B.IT at Amrit Science Campus.",
  facts: [
    { label: "Focus", value: "Cross-platform mobile apps" },
    { label: "Ships", value: "Clean UI · Fast · Reliable" },
    { label: "Based in", value: "Kathmandu, Nepal" },
    { label: "Status", value: "Open to opportunities" },
  ],
} as const;

export const toolkit = {
  "Languages": ["Dart"],
  "Frameworks": ["Flutter", "FlutterFlow"],
  "State Management": ["BLoC", "Provider", "GetX"],
  "Backend & DB": ["Supabase", "PostgreSQL", "Firebase", "SQL Lite", ".NET APIs"],
  "Tools": ["Git", "Android Studio", "Google Analytics"],
} as const;

export const education = [
  {
    degree: "B.IT (Bachelor of Information Technology)",
    institution: "Amrit Science Campus, Lainchaur",
    year: "Expected 2026",
  },
  {
    degree: "+2 Science",
    institution: "Premier College, New Baneshwor",
    year: "2021",
  },
] as const;
