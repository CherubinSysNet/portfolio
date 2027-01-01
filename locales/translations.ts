export interface Translations {
  nav: {
    home: string;
    about: string;
    certifications: string;
    skills: string;
    projects: string;
    contact: string;
    cv: string;
    switchLang: string;
  };
  hero: {
    typewriter: string[];
    role: string;
    slogan: string;
    exploreProjects: string;
    downloadCv: string;
  };
  ticker: {
    badge: string;
  };
  about: {
    title: string;
    titleAccent: string;
    subtitle: string;
    roleTag: string;
    bioP1: string;
    bioP2: string;
    experienceTitle: string;
    internshipsBadge: string;
  };
  certifications: {
    title: string;
    titleAccent: string;
    subtitle: string;
    verifiedBadge: string;
    expand: string;
    modalTitle: string;
    issuedBy: string;
    date: string;
    credentialId: string;
    verifyLink: string;
    close: string;
  };
  skills: {
    title: string;
    titleAccent: string;
    subtitle: string;
    techCountSuffix: string;
    productionReady: string;
    validatedPractice: string;
    categories: {
      system: { title: string; subtitle: string };
      network: { title: string; subtitle: string };
      devops: { title: string; subtitle: string };
      monitoring: { title: string; subtitle: string };
    };
  };
  projects: {
    title: string;
    titleAccent: string;
    subtitle: string;
    filterAll: string;
    categories: {
      all: string;
      systemsNetworks: string;
      automationDevops: string;
      supervisionMonitoring: string;
    };
    fullDetails: string;
    detailsArchitecture: string;
    sourceCode: string;
    liveDemo: string;
    modal: {
      headerSubtitle: string;
      closeAria: string;
      overviewObjectives: string;
      keyMetrics: string;
      technicalFeatures: string;
      architectureEnvironment: string;
      techStack: string;
      close: string;
    };
  };
  contact: {
    title: string;
    titleAccent: string;
    subtitle: string;
    directEmail: string;
    fastResponse: string;
    linkedin: string;
    verifiedProfile: string;
    whatsapp: string;
    directChat: string;
    cv: string;
    location: string;
    locationValue: string;
    status: string;
    statusValue: string;
  };
  footer: {
    tagline: string;
    navigation: string;
    specialties: string;
    contact: string;
    chat: string;
    allRightsReserved: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<'fr' | 'en', Translations> = {
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À Propos',
      certifications: 'Certifications',
      skills: 'Compétences',
      projects: 'Projets',
      contact: 'Contact',
      cv: 'CV',
      switchLang: 'Passer en anglais',
    },
    hero: {
      typewriter: [
        "Administrateur Systèmes & Réseaux",
        "Spécialiste Infrastructure & DevOps",
        "Automatisation Ansible & Python",
        "Supervision Réseau & Zabbix"
      ],
      role: "Administrateur Systèmes et Réseaux",
      slogan: "Passionné par les systèmes et les réseaux, j'explore l'automatisation pour créer des solutions pratiques et robustes.",
      exploreProjects: "Découvrir mes projets",
      downloadCv: "CV",
    },
    ticker: {
      badge: "STACK TECHNIQUE",
    },
    about: {
      title: "À Propos",
      titleAccent: "Expérience",
      // subtitle: "Expertise en administration d'infrastructures hybrides, automatisation de services critiques et supervision réseau.",
      roleTag: "Administrateur Systèmes et Réseaux",
      bioP1: "Passionné par les technologies d'infrastructure, je conçois et maintiens des environnements fiables et automatisés à travers des projets rigoureux et des laboratoires de test.",
      bioP2: "Mon expertise s'articule autour de l'administration avancée Windows Server & Linux (Ubuntu/Debian), de la virtualisation, du routage/commutation Cisco et de l'automatisation via Ansible, Python et PowerShell.",
      experienceTitle: "Expériences",
      internshipsBadge: "Stages & Missions",
    },
    certifications: {
      title: "Certifications",
      titleAccent: "Officielles",
      // subtitle: "Diplômes et attestations techniques validés, attestant des compétences en réseaux, matériel informatique, configuration et scripting.",
      verifiedBadge: "Certifications vérifiées et actives",
      expand: "Agrandir",
      modalTitle: "Détails de la certification",
      issuedBy: "Délivré par",
      date: "Date d'obtention",
      credentialId: "Identifiant",
      verifyLink: "Vérifier le certificat officiel",
      close: "Fermer",
    },
    skills: {
      title: "Compétences",
      titleAccent: "Expertise",
      // subtitle: "Stack technologique polyvalente axée sur la haute disponibilité, l'automatisation et la robustesse réseau.",
      techCountSuffix: "techs",
      productionReady: "Production Ready",
      validatedPractice: "Pratique opérationnelle validée",
      categories: {
        system: {
          title: "Systèmes & OS",
          subtitle: "Windows Server, Linux & Hyperviseurs",
        },
        network: {
          title: "Réseaux & Sécurité",
          subtitle: "Commutation, routage, simulateurs & protocoles",
        },
        devops: {
          title: "DevOps & Automation",
          subtitle: "Infrastructure as Code & scripts d'administration",
        },
        monitoring: {
          title: "Supervision & Alerting",
          subtitle: "Observabilité, télémétrie & métriques temps réel",
        },
      },
    },
    projects: {
      title: "Projets",
      titleAccent: "Réalisés",
      // subtitle: "Ensemble complet des projets d'ingénierie démontrant la mise en œuvre de solutions d'infrastructure, d'automatisation et de supervision.",
      filterAll: "Tous",
      categories: {
        all: "Tous",
        systemsNetworks: "Systèmes & Réseaux",
        automationDevops: "Automatisation & DevOps",
        supervisionMonitoring: "Supervision & Monitoring",
      },
      fullDetails: "Détails complets",
      detailsArchitecture: "Détails & Architecture",
      sourceCode: "Code Source",
      liveDemo: "Voir en direct",
      modal: {
        headerSubtitle: "Détails techniques du projet",
        closeAria: "Fermer la boîte de dialogue",
        overviewObjectives: "Vue d'ensemble & Objectifs",
        keyMetrics: "Indicateurs & Résultats Clés",
        technicalFeatures: "Fonctionnalités & Réalisations Techniques",
        architectureEnvironment: "Architecture & Environnement Technique",
        techStack: "Technologies & Outils Mobilisés",
        close: "Fermer",
      },
    },
    contact: {
      title: "Travaillons",
      titleAccent: "Ensemble",
      // subtitle: "Disponible pour des opportunités en administration systèmes & réseaux, des projets d'automatisation d'infrastructure ou de supervision proactive.",
      directEmail: "Email Direct",
      fastResponse: "Réponse rapide",
      linkedin: "LinkedIn",
      verifiedProfile: "Profil vérifié",
      whatsapp: "WhatsApp",
      directChat: "Discuter en direct",
      cv: "CV",
      location: "Localisation",
      locationValue: "Lubumbashi, RDC",
      status: "Statut",
      statusValue: "À l'écoute d'opportunités",
    },
    footer: {
      tagline: "Conception, sécurisation et automatisation d'infrastructures informatiques critiques. Passionné par l'administration hybride Windows/Linux et l'observabilité temps réel.",
      navigation: "Navigation",
      specialties: "Spécialités",
      contact: "Coordonnées",
      chat: "Discuter",
      allRightsReserved: "Tous droits réservés.",
      backToTop: "Retour en haut",
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      certifications: 'Certifications',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
      cv: 'CV',
      switchLang: 'Switch to French',
    },
    hero: {
      typewriter: [
        "Systems & Network Administrator",
        "Infrastructure & DevOps Specialist",
        "Ansible & Python Automation",
        "Network Monitoring & Zabbix"
      ],
      role: "Systems and Network Administrator",
      slogan: "Passionate about systems and networks, exploring automation to build practical, robust solutions.",
      exploreProjects: "Explore My Projects",
      downloadCv: "CV",
    },
    ticker: {
      badge: "// TECH STACK & ECOSYSTEM",
    },
    about: {
      title: "About",
      titleAccent: "Experience",
      // subtitle: "Expertise in hybrid infrastructure administration, critical service automation, and proactive network monitoring.",
      roleTag: "Systems & Network Administrator",
      bioP1: "Systems and Network Administrator passionate about infrastructure technologies, designing and maintaining dependable, automated environments through rigorous projects and hands-on test labs.",
      bioP2: "My expertise centers on advanced Windows Server & Linux (Ubuntu/Debian) administration, virtualization, Cisco routing/switching, and infrastructure automation with Ansible, Python, and PowerShell.",
      experienceTitle: "Experiences",
      internshipsBadge: "Internships & Assignments",
    },
    certifications: {
      title: "Certifications",
      titleAccent: "Certifications",
      // subtitle: "Validated technical diplomas and credentials, demonstrating proficiency in networking, hardware, system configuration, and scripting.",
      verifiedBadge: "Verified & active certifications",
      expand: "Expand",
      modalTitle: "Certification Details",
      issuedBy: "Issued by",
      date: "Issue date",
      credentialId: "Credential ID",
      verifyLink: "Verify official certificate",
      close: "Close",
    },
    skills: {
      title: "Skills",
      titleAccent: "Expertise",
      // subtitle: "Versatile technology stack focused on high availability, automation, and network resilience.",
      techCountSuffix: "techs",
      productionReady: "Production Ready",
      validatedPractice: "Validated operational practice",
      categories: {
        system: {
          title: "Systems & OS",
          subtitle: "Windows Server, Linux & Hypervisors",
        },
        network: {
          title: "Networks & Security",
          subtitle: "Switching, routing, simulators & protocols",
        },
        devops: {
          title: "DevOps & Automation",
          subtitle: "Infrastructure as Code & administrative scripting",
        },
        monitoring: {
          title: "Monitoring & Alerting",
          subtitle: "Observability, telemetry & real-time metrics",
        },
      },
    },
    projects: {
      title: "Projects",
      titleAccent: "Projects",
      // subtitle: "Comprehensive collection of engineering projects demonstrating the implementation of infrastructure, automation, and monitoring solutions.",
      filterAll: "All",
      categories: {
        all: "All",
        systemsNetworks: "Systems & Networks",
        automationDevops: "Automation & DevOps",
        supervisionMonitoring: "Monitoring & Observability",
      },
      fullDetails: "Full Details",
      detailsArchitecture: "Details & Architecture",
      sourceCode: "Source Code",
      liveDemo: "Live Demo",
      modal: {
        headerSubtitle: "Project Technical Details",
        closeAria: "Close dialog",
        overviewObjectives: "Overview & Objectives",
        keyMetrics: "Key Metrics & Results",
        technicalFeatures: "Features & Technical Implementations",
        architectureEnvironment: "Architecture & Technical Environment",
        techStack: "Technologies & Tools Used",
        close: "Close",
      },
    },
    contact: {
      title: "Let's Work",
      // titleAccent: "Together",
      // subtitle: "Available for opportunities in systems & network administration, infrastructure automation projects, or proactive monitoring.",
      directEmail: "Direct Email",
      fastResponse: "Fast response",
      linkedin: "LinkedIn",
      verifiedProfile: "Verified profile",
      whatsapp: "WhatsApp",
      directChat: "Chat directly",
      cv: "CV",
      location: "Location",
      locationValue: "Lubumbashi, DRC",
      status: "Status",
      statusValue: "Open to opportunities",
    },
    footer: {
      tagline: "Design, hardening, and automation of mission-critical IT infrastructure. Passionate about hybrid Windows/Linux administration and real-time observability.",
      navigation: "Navigation",
      specialties: "Specialties",
      contact: "Contact Details",
      chat: "Chat",
      allRightsReserved: "All rights reserved.",
      backToTop: "Back to top",
    },
  },
};
