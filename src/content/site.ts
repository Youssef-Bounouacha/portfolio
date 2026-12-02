export const siteConfig = {
  name: "Youssef Bounouacha",
  role: "Full-Stack Software Engineer",
  yearsExperience: "4+",

  contactEmail: "bnyoussef00@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/youssef-bounouacha/",
  phone: "+212610353236",
  cvPath: "/Youssef-Bounouacha-Software-Engineer-CV.pdf",

  experience: [
    {
      company: "ABA Technology",
      role: {
        en: "Full-Stack Engineer",
        fr: "Ingénieur full-stack",
      },
      period: {
        en: "Sep 2024 — Present",
        fr: "Sep 2024 — Présent",
      },
      detail: {
        en: "Building new product solutions on Fusion AI, an AI-powered low-code platform for data-driven business apps and dashboards under a shared login and workspace. The work is a React and TypeScript micro-frontend architecture with Vite and Module Federation, plus Node.js, Express.js, and MongoDB for features and data persistence. Reusable D3.js widgets extend Analytics Studio’s native charts across client dashboards, integrated through typed configurations and plugin manifests without changing the core charting system. Previously Frontend Engineer, then Frontend Lead on Connected Workers, a digital factory platform in Tangier and Kenitra: owned frontend delivery in a 17-person team, replacing paper handoffs with one app shared by the factory floor and the office. Led 6 developers, and shipped reusable Next.js components, a React Flow workflow editor, and responsive interfaces for desktop and factory tablets.",
        fr: "Nouvelles solutions produit sur Fusion AI, plateforme low-code propulsée par l’IA pour concevoir, automatiser et publier des applications métier et des tableaux de bord sous un même login. Architecture micro-frontend React et TypeScript avec Vite et Module Federation, et backend Node.js, Express.js et MongoDB pour les fonctionnalités et la persistance. Widgets D3.js réutilisables qui étendent les graphiques natifs d’Analytics Studio, intégrés via des configurations typées et des manifests de plugins sans modifier le système de graphiques. Auparavant Frontend Engineer, puis Frontend Lead sur Connected Workers, plateforme d’usine digitale à Tanger et Kénitra : frontend au sein d’une équipe de 17 personnes, en remplaçant les passages papier par une application partagée entre l’atelier et le bureau. Lead de 6 développeurs, composants Next.js réutilisables, éditeur de workflows React Flow, et interfaces desktop et tablettes d’usine.",
      },
    },
    {
      company: "ConstruFlow",
      role: {
        en: "Full-Stack Engineer",
        fr: "Ingénieur full-stack",
      },
      period: {
        en: "Apr 2026 — Present",
        fr: "Avr 2026 — Présent",
      },
      detail: {
        en: "Independent production multi-tenant construction SaaS, live with 2 paying clients, shipped alongside full-time work. Replaced fragmented spreadsheets with centralized cash flow and outstanding payment tracking, and automated invoice and financial statement generation from that live data. A Claude API Excel/CSV import maps each client’s spreadsheet columns to the data model, with mapping confirmation and a preview before anything is saved. PostgreSQL row-level security, role-based permissions, and English, French, and Arabic with RTL.",
        fr: "SaaS BTP multi-tenant indépendant, en production chez 2 clients payants, livré en parallèle du temps plein. Les tableurs dispersés sont remplacés par un suivi centralisé de la trésorerie et des paiements restants, et les factures et états financiers sont générés depuis ces données à jour. Un import Excel/CSV via l’API Claude mappe les colonnes des tableurs clients vers le modèle de données, avec confirmation du mapping et un aperçu avant enregistrement. Row Level Security PostgreSQL, permissions par rôle, et interfaces anglais, français et arabe avec RTL.",
      },
    },
    {
      company: "InsureBT",
      role: {
        en: "Frontend Engineer",
        fr: "Frontend Engineer",
      },
      period: {
        en: "Apr 2023 — Sep 2024",
        fr: "Avr 2023 — Sep 2024",
      },
      detail: {
        en: "Led the migration of 2 large insurance platforms (vehicle and dental) from legacy React/Node to Next.js and Node LTS with 2 developers over about 6 weeks, as the only person on the team with Next.js experience. Replaced deprecated dependencies, removed unused code and pages, and supported Ubuntu deployments with load balancing in a 10-developer team.",
        fr: "Pilotage de la migration de 2 grandes plateformes d’assurance (véhicule et dentaire) de React/Node legacy vers Next.js et Node LTS, avec 2 développeurs en environ 6 semaines, seul membre de l’équipe déjà à l’aise avec Next.js. Remplacement des dépendances dépréciées, suppression du code et des pages inutilisés, et déploiements Ubuntu avec répartition de charge dans une équipe de 10 développeurs.",
      },
    },
    {
      company: "Botticelli Web",
      role: {
        en: "Freelance Full-Stack Developer",
        fr: "Développeur full-stack freelance",
      },
      period: {
        en: "Feb 2023 — Apr 2023",
        fr: "Fév 2023 — Avr 2023",
      },
      detail: {
        en: "iOS and Android apps with React Native, and React web apps on a Laravel/MySQL backend.",
        fr: "Applications iOS et Android en React Native, et applications web React sur un backend Laravel/MySQL.",
      },
    },
    {
      company: "Kubicbit",
      role: {
        en: "Freelance Full-Stack Developer",
        fr: "Développeur full-stack freelance",
      },
      period: {
        en: "Aug 2022 — Feb 2023",
        fr: "Aoû 2022 — Fév 2023",
      },
      detail: {
        en: "Formerly Pull4YOU Services. Transportation-service web app with React, Redux, and REST APIs.",
        fr: "Anciennement Pull4YOU Services. Application web de transport avec React, Redux et API REST.",
      },
    },
    {
      company: "Hirschmann Automotive",
      role: {
        en: "Software Development Intern",
        fr: "Stagiaire en développement logiciel",
      },
      period: {
        en: "Mar 2022 — Aug 2022",
        fr: "Mar 2022 — Aoû 2022",
      },
      detail: {
        en: "Cross-platform Flutter app for technician interventions, with Firebase auth and realtime data. UI designed in Adobe XD.",
        fr: "Application Flutter multiplateforme pour les interventions techniciens, avec authentification Firebase et données temps réel. UI conçue dans Adobe XD.",
      },
    },
  ] as const,

  productName: "ConstruFlow Pro",
  demoCompany: "Atlas Builders",

  seo: {
    title: "Youssef Bounouacha — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer with 4+ years building production web applications across AI-powered SaaS, industrial operations, and insurance. Micro-frontend architecture, Node.js backends, a team of 6, and LLM API integration.",
    url: "https://portfolio-youssef-bounouacha.vercel.app",
  },
} as const;
