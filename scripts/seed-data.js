/**
 * Firestore Seed Data Generator
 * 
 * HOW TO USE:
 * 1. Open Firebase Console > Firestore Database
 * 2. Create these collections with the documents below
 * 3. Or paste each object into the Firebase Console "Add Document" tool
 * 
 * Run this file with: node scripts/seed-data.js
 * (Requires: npm install firebase-admin)
 */

const seedData = {
  // ========== PROFILE ==========
  // Document ID: "main"
  // Collection: profile
  profile: {
    name: "Alex Chen",
    title: "Senior Software Engineer & Product Builder",
    intro: "I design and build scalable web applications with a sharp focus on performance, user experience, and clean architecture.",
    about: "I'm a senior full-stack engineer with a strong product mindset, focused on delivering exceptional user experiences through thoughtful system design and reliable implementation. My work blends modern web technologies, API architecture, and a practical understanding of business goals.",
    aboutTitle: "Building thoughtful digital products",
    skillsTitle: "Core strengths and technical focus",
    experienceTitle: "Professional journey",
    educationTitle: "Academic foundation",
    projectsTitle: "Selected work",
    projectsDescription: "A dynamic showcase of recent work and product thinking.",
    contactTitle: "Let's build something meaningful together",
    contactSubtitle: "Send your details and I'll follow up as soon as possible.",
    email: "hello@alexchen.dev",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    heroBadge: "Dynamic portfolio powered by Firestore",
    linkedin: "https://linkedin.com/in/alexchen",
    github: "https://github.com/alexchen",
    profileImage: "",
    footerText: "© 2026 Alex Chen — Built with React and Firebase.",
    socialLinks: [
      { label: "LinkedIn", url: "https://linkedin.com/in/alexchen", icon: "linkedin" },
      { label: "GitHub", url: "https://github.com/alexchen", icon: "github" },
      { label: "Website", url: "https://alexchen.dev", icon: "website" }
    ]
  },

  // ========== SKILLS ==========
  skills: [
    { name: "React", category: "Frontend", order: 1 },
    { name: "TypeScript", category: "Frontend", order: 2 },
    { name: "Next.js", category: "Frontend", order: 3 },
    { name: "Tailwind CSS", category: "Frontend", order: 4 },
    { name: "Node.js", category: "Backend", order: 5 },
    { name: "Express", category: "Backend", order: 6 },
    { name: "PostgreSQL", category: "Backend", order: 7 },
    { name: "GraphQL", category: "Backend", order: 8 },
    { name: "AWS", category: "Cloud & DevOps", order: 9 },
    { name: "Docker", category: "Cloud & DevOps", order: 10 },
    { name: "CI/CD", category: "Cloud & DevOps", order: 11 },
    { name: "Firebase", category: "Cloud & DevOps", order: 12 },
    { name: "Testing", category: "Other", order: 13 },
    { name: "Accessibility", category: "Other", order: 14 },
    { name: "Performance", category: "Other", order: 15 }
  ],

  // ========== EXPERIENCE ==========
  experience: [
    {
      role: "Senior Software Engineer",
      company: "Acme Labs",
      period: "2022 — Present",
      summary: "Lead end-to-end product development for customer-facing web applications, improving delivery speed and system resiliency.",
      order: 1
    },
    {
      role: "Full-Stack Developer",
      company: "BrightForge Studio",
      period: "2018 — 2022",
      summary: "Built and maintained scalable platforms with a focus on modern UI, clean APIs, and dependable release workflows.",
      order: 2
    },
    {
      role: "Junior Developer",
      company: "StartupXYZ",
      period: "2016 — 2018",
      summary: "Developed features for a SaaS analytics platform, working across the full stack in a fast-paced agile environment.",
      order: 3
    }
  ],

  // ========== EDUCATION ==========
  education: [
    {
      degree: "BSc in Computer Science",
      school: "University of Technology",
      period: "2014 — 2018",
      details: "Graduated with honors. Focus areas: Software Engineering, Distributed Systems, and Human-Computer Interaction.",
      order: 1
    }
  ],

  // ========== PROJECTS ==========
  projects: [
    {
      title: "Portfolio Platform",
      description: "A polished, content-rich portfolio experience with reusable sections and responsive layouts for showcasing professional work. Built with React, Firebase, and Tailwind CSS.",
      tags: ["React", "Firebase", "Tailwind CSS"],
      link: "https://github.com/alexchen/portfolio",
      image: "",
      order: 1
    },
    {
      title: "Analytics Dashboard",
      description: "Interactive dashboard for tracking performance metrics, built with a clean data visualization approach and accessible controls.",
      tags: ["TypeScript", "Charts", "UX"],
      link: "https://github.com/alexchen/analytics",
      image: "",
      order: 2
    },
    {
      title: "API Integration Layer",
      description: "A robust integration service designed to unify data flows across multiple systems with secure and efficient architecture.",
      tags: ["Node.js", "REST", "Architecture"],
      link: "https://github.com/alexchen/api-layer",
      image: "",
      order: 3
    }
  ]
}

console.log(JSON.stringify(seedData, null, 2))
console.log("\n--- Copy the sections above into Firebase Console ---")
console.log("\nInstructions:")
console.log("1. Go to Firebase Console > Firestore Database")
console.log("2. For each collection above, click 'Start Collection'")
console.log("3. For 'profile', set document ID to 'main'")
console.log("4. For all others, use auto-generated IDs")
console.log("5. Paste the fields and values as shown above")
