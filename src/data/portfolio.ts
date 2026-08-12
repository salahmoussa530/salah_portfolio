import type {
  EducationItem,
  NavItem,
  Project,
  SkillGroup,
} from "@/types/portfolio";

export const portfolio = {
  person: {
    fullName: "Salah Nafez Moussa",
    displayName: "Salah Moussa",
    title: "Mobile Application Developer — Flutter",
    eyebrow: "FLUTTER DEVELOPER · MOBILE APPLICATION ENGINEER",
    location: "Tripoli, Lebanon",
    email: "salahmoussa530@gmail.com",
    phone: "+961 76 658 896",
    currentRole: "Software Engineer at Telepaty",
    availability: "Open to Flutter and mobile development opportunities",
    summary:
      "Flutter developer focused on maintainable cross-platform applications, structured state management, backend integration, and clear user experiences.",
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ] satisfies readonly NavItem[],
  about: {
    paragraphs: [
      "I build cross-platform mobile applications with Flutter and Dart, with an emphasis on code that remains understandable and maintainable as a product grows.",
      "My work includes Riverpod state management, Supabase-backed application data, RESTful API integration, Git-based collaboration, and user flows that connect mobile interfaces to real backend services.",
      "I currently work as a Software Engineer at Telepaty and continue strengthening my technical judgment, debugging process, and problem-solving skills through production application work.",
    ],
    facts: [
      ["Based in", "Tripoli, Lebanon"],
      ["Specialization", "Flutter development"],
      ["Current role", "Software Engineer at Telepaty"],
      ["Languages", "Arabic and English"],
    ],
  },
  spot: {
    title: "Spot",
    category: "Sports Venue Booking Application",
    description:
      "A cross-platform sports product that helps players discover nearby venues, review venue information, check availability, book fields, manage bookings, and create or join games through Play Together.",
    website: "https://nurvon.org",
    technologies: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Supabase",
      "Supabase Edge Functions",
      "Firebase Cloud Messaging",
      "Firebase",
      "go_router",
    ],
    capabilities: [
      "Discover nearby sports venues and review venue information",
      "Check availability and book sports fields or courts",
      "Manage upcoming, past, and cancelled bookings",
      "Join existing games or create new games through Play Together",
      "Receive booking and application notifications",
    ],
    contribution: [
      "Developed the Flutter application and its cross-platform user flows",
      "Implemented structured state and navigation flows",
      "Integrated Supabase services, backend logic, and authentication",
      "Added push-notification handling and deep-link navigation",
      "Built booking-management and Play Together experiences",
    ],
    challenges: [
      "Coordinating state across multi-step booking flows",
      "Routing users from notification taps to the correct booking details",
      "Integrating OTP-based phone authentication through WhatsApp",
      "Keeping Flutter interfaces aligned with Supabase-backed application data",
      "Maintaining an application structure that can grow with the product",
    ],
    images: [
      {
        src: "/assets/spot/book-venues.webp",
        alt: "Spot promotional screen showing nearby sports venue discovery",
      },
      {
        src: "/assets/spot/manage-booking.webp",
        alt: "Spot promotional screen presenting booking management",
      },
      {
        src: "/assets/spot/booking-list.webp",
        alt: "Spot booking list interface presented inside a phone mockup",
      },
      {
        src: "/assets/spot/play-together-pair.webp",
        alt: "Spot Play Together promotional composition with two phone screens",
      },
      {
        src: "/assets/spot/play-together.webp",
        alt: "Spot Play Together screen for joining or creating games",
      },
      {
        src: "/assets/spot/venue-booking-details.jpg",
        alt: "Spot venue page with field selection, date, and booking duration",
      },
      {
        src: "/assets/spot/time-slot-selection.jpg",
        alt: "Spot booking screen with available time slots and payment options",
      },
      {
        src: "/assets/spot/venue-location-reviews.jpg",
        alt: "Spot venue page showing its location, reviews, and ratings",
      },
      {
        src: "/assets/spot/booking-request-confirmation.jpg",
        alt: "Spot confirmation dialog for a pending venue booking request",
      },
    ],
  },
  projects: [
    {
      title: "Point of Sale System",
      category: "Offline-capable retail application",
      description:
        "A Flutter point-of-sale application designed to continue operating without connectivity and synchronize data when a connection becomes available again.",
      technologies: ["Flutter", "Dart", "Local database"],
      capabilities: [
        "Offline operation and automatic synchronization",
        "Thermal-printer integration",
        "Barcode-scanner integration",
        "Real-time inventory tracking",
      ],
    },
    {
      title: "Electronic Shop",
      category: "Full-stack e-commerce system",
      description:
        "A full-stack web application for managing commerce operations across products, providers, orders, customer communication, and shipment tracking.",
      technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      capabilities: [
        "Product, category, and brand management",
        "Provider portal and order processing",
        "Customer communication",
        "Product browsing, ordering, and shipment tracking",
      ],
    },
  ] satisfies readonly Project[],
  experience: {
    company: "Telepaty",
    role: "Software Engineer",
    period: "November 2024 — Present",
    responsibilities: [
      "Develop and maintain cross-platform Flutter applications.",
      "Use Riverpod to structure application state and improve code readability.",
      "Integrate RESTful APIs with backend services and present data accurately.",
      "Collaborate with backend developers on application flows and integration details.",
      "Use Git-based workflows and participate in code reviews.",
      "Maintain code quality, readability, and predictable user interactions.",
    ],
  },
  skills: [
    {
      title: "Mobile Development",
      description: "Cross-platform application development and interface implementation.",
      items: ["Flutter", "Dart"],
    },
    {
      title: "State & Navigation",
      description: "Predictable application state and controlled navigation flows.",
      items: ["Riverpod", "go_router"],
    },
    {
      title: "Backend & Cloud",
      description: "Connecting mobile applications to backend logic and cloud services.",
      items: [
        "Supabase",
        "Supabase Edge Functions",
        "Firebase Cloud Messaging",
        "RESTful API Integration",
        "Google People API",
      ],
    },
    {
      title: "Web Development",
      description: "Full-stack and foundational web implementation experience.",
      items: ["HTML", "CSS", "JavaScript", "PHP"],
    },
    {
      title: "Databases",
      description: "Hosted relational data and offline mobile persistence.",
      items: ["MySQL", "Supabase / PostgreSQL", "Local mobile databases"],
    },
    {
      title: "Development Tools",
      description: "Version control, collaboration, debugging, and daily delivery tools.",
      items: ["Git", "GitHub", "VS Code"],
    },
  ] satisfies readonly SkillGroup[],
  approach: [
    {
      title: "Maintainable architecture",
      description:
        "Organize code so that responsibilities remain clear as features and application scope expand.",
    },
    {
      title: "Reliable state management",
      description:
        "Use structured state patterns to keep interface behavior and application data consistent.",
    },
    {
      title: "Backend integration",
      description:
        "Connect mobile interfaces to services with explicit loading, success, and failure states.",
    },
    {
      title: "Collaborative delivery",
      description:
        "Use Git, code review, debugging, and clear communication to contribute effectively within a team.",
    },
  ],
  education: [
    {
      qualification: "Bachelor of Science",
      field: "Computer & Communication Engineering",
      institution: "Lebanese International University",
      period: "2021–2024",
    },
    {
      qualification: "Lebanese Baccalaureate",
      field: "General Science",
      institution: "AMAN School / Saba Zriek High School",
      period: "2021",
    },
  ] satisfies readonly EducationItem[],
  languages: [
    ["Arabic", "Native"],
    ["English", "Intermediate"],
  ],
  assets: {
    resume: "/assets/resume/Salah-Moussa-Resume.docx",
  },
} as const;
