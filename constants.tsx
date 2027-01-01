import React from 'react';
import { Server, Network, Shield, Terminal, Cloud, Monitor, Cpu, Globe, Database, Activity, BarChart, AlertTriangle, TrendingUp, PlayCircle, Code2, SlidersHorizontal, Box, Share2, Layers } from 'lucide-react';
import { Project, Skill, Certification, Experience, Education, Language } from './types';

export const PROFILE = {
  name: "Cherubin Tshienda",
  role: "Administrateur Systèmes et Réseaux",
  roleEn: "Systems and Network Administrator",
  // slogan: "Passionné par les systèmes et les réseaux, j'explore l'automatisation pour créer des solutions pratiques et robustes.",
  // sloganEn: "Passionate about systems and networks, exploring automation to build practical, robust solutions.",
  // about: "Passionné par les technologies informatiques, je développe progressivement mes compétences à travers des projets personnels, des laboratoires pratiques et des environnements de test.<br/><br/>Je m'exerce à l'administration Windows Server et Linux, à la configuration des réseaux, à la virtualisation et à l'automation.<br/><br/>Motivé, sérieux et déterminé, je m'investis pleinement dans l'apprentissage continu et l'amélioration de mes connaissances afin de devenir compétent, capable de contribuer efficacement aux projets IT.",
  // aboutEn: "Systems and Network Administrator passionate about IT infrastructure technologies, continuously developing my skills through personal engineering projects, practical labs, and test environments.<br/><br/>Experienced in Windows Server and Linux administration, network provisioning, virtualization, and automation.<br/><br/>Driven, rigorous, and determined, I am committed to continuous learning to deliver high-availability, secure solutions to IT infrastructure projects.",
  email: "tshienda.cherubin23@gmail.com",
  linkedin: "https://www.linkedin.com/in/chérubin-tshienda/",
  github: "https://github.com/CherubinSysNet",
  phone: "+243 975 130 019",
  phone2: "+243 839 498 963",
  website: "https://cherubin.vercel.app",
  // Image de profil
  avatar: "/assets/img/profil.png",
  avatar2: "/assets/img/hero_bg_old.jpg"
};
export const SKILLS: Skill[] = [
  // Systèmes
  { name: "Windows Server & Active Directory", nameEn: "Windows Server & Active Directory", category: 'system', icon: <Monitor size={18} /> },
  { name: "Linux / Ubuntu Server", nameEn: "Linux / Ubuntu Server", category: 'system', icon: <Terminal size={18} /> },
  { name: "Virtualisation (VMware, Hyper-V)", nameEn: "Virtualization (VMware, Hyper-V)", category: 'system', icon: <Layers size={18} /> },

  // Réseaux
  { name: "TCP/IP, VLAN, DNS & DHCP", nameEn: "TCP/IP, VLAN, DNS & DHCP", category: 'network', icon: <Network size={18} /> },
  { name: "Routage & Commutation Cisco", nameEn: "Cisco Routing & Switching", category: 'network', icon: <Share2 size={18} /> },
  { name: "Packet Tracer & GNS3", nameEn: "Packet Tracer & GNS3", category: 'network', icon: <Globe size={18} /> },

  // Automatisation
  { name: "Python", nameEn: "Python", category: 'devops', icon: <Code2 size={18} /> },
  { name: "PowerShell & Bash", nameEn: "PowerShell & Bash", category: 'devops', icon: <SlidersHorizontal size={18} /> },
  { name: "Ansible", nameEn: "Ansible", category: 'devops', icon: <Cpu size={18} /> },

  // Supervision
  { name: "Zabbix", nameEn: "Zabbix", category: 'monitoring', icon: <Activity size={18} /> },
  { name: "Grafana & Prometheus", nameEn: "Grafana & Prometheus", category: 'monitoring', icon: <BarChart size={18} /> }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: "Automatisation du déploiement Windows Server avec Ansible",
    titleEn: "Automated Windows Server Deployment with Ansible",
    category: "Automatisation & DevOps",
    categoryEn: "Automatisation & DevOps",
    description: "Ce projet automatise le déploiement et la configuration des services essentiels d'un contrôleur de domaine Windows Server à l'aide d'Ansible.",
    descriptionEn: "Automates the provisioning and configuration of essential Windows Server Domain Controller services using Ansible.",
    fullDescription: "Conception et écriture d'une suite complète de playbooks Ansible modulaires pour provisionner et administrer des instances Windows Server 2022 depuis un nœud de contrôle Ubuntu Linux. Le projet garantit l'idempotence des configurations, élimine les erreurs manuelles lors des déploiements et sécurise les communications d'administration.",
    fullDescriptionEn: "Designed and authored a complete suite of modular Ansible playbooks to provision and administer Windows Server 2022 instances from an Ubuntu Linux control node. Ensures configuration idempotency, eliminates human error during provisioning, and secures administrative communication channels.",
    features: [
      "Installation automatisée et promotion du rôle Active Directory Domain Services (AD DS)",
      "Configuration des zones de recherche directe et inverse du serveur DNS",
      "Déploiement et paramétrage du serveur DHCP avec étendues et réservations",
      "Chiffrement et gestion des identifiants sensibles via Ansible Vault",
      "Sécurisation des flux Linux vers Windows via WinRM sur HTTPS (port 5986)"
    ],
    featuresEn: [
      "Automated installation and promotion of Active Directory Domain Services (AD DS) role",
      "Configuration of DNS server forward and reverse lookup zones",
      "Deployment and parameterization of DHCP server with scopes and reservations",
      "Encryption and secret credential management using Ansible Vault",
      "Hardening of Linux-to-Windows communication via WinRM over HTTPS (port 5986)"
    ],
    architecture: [
      "Nœud de contrôle : Ubuntu Server 22.04 LTS avec Ansible Core",
      "Nœuds managés : Windows Server 2022 Datacenter",
      "Protocole de transport : WinRM HTTPS avec authentification par certificats",
      "Automatisation sous-jacente : Scripts PowerShell & modules Ansible Windows"
    ],
    architectureEn: [
      "Control node: Ubuntu Server 22.04 LTS with Ansible Core",
      "Managed nodes: Windows Server 2022 Datacenter",
      "Transport protocol: WinRM HTTPS with certificate-based authentication",
      "Underlying automation: PowerShell scripts & Ansible Windows modules"
    ],
    metrics: [
      { label: "Temps de déploiement", labelEn: "Deployment Time", value: "< 8 minutes", valueEn: "< 8 minutes" },
      { label: "Gain de temps", labelEn: "Manual Effort Saved", value: "-85% d'effort manuel", valueEn: "-85% manual effort" },
      { label: "Idempotence", labelEn: "Idempotency", value: "100% reproductible", valueEn: "100% reproducible" }
    ],
    tags: ["Windows Server", "Ubuntu Server", "Ansible", "Ansible Vault", "WinRM", "PowerShell"],
    image: "/assets/img/projets/ansible 2.png",
    github: "https://github.com/CherubinSysNet/automation_ansible"
  },
  {
    id: '2',
    title: "Serveur de Visioconférence Jitsi Meet",
    titleEn: "Local Self-Hosted Jitsi Meet Videoconferencing Server",
    category: "Systèmes & Réseaux",
    categoryEn: "Systems & Networks",
    description: "Déploiement d'un serveur de visioconférence open source Jitsi Meet fonctionnant entièrement en réseau local, sans aucune dépendance à Internet.",
    descriptionEn: "Deployment of a self-hosted open source Jitsi Meet videoconferencing server running entirely on a local network, with no Internet dependency.",
    fullDescription: "Mise en place d'une solution de visioconférence collaborative auto-hébergée basée sur Jitsi Meet et orchestrée via Docker Compose. Le serveur intègre Prosody (signalisation XMPP), Jicofo (orchestration), JVB (pont vidéo) et Nginx (interface web), avec certificat auto-signé, persistance de configuration et isolation complète dans le réseau local (LAN).",
    fullDescriptionEn: "Implementation of a self-hosted collaborative videoconferencing solution powered by Jitsi Meet and orchestrated through Docker Compose. The server integrates Prosody (XMPP signaling), Jicofo (orchestration), JVB (video bridge), and Nginx (web frontend), with a self-signed certificate, persistent configuration, and complete isolation within the local network (LAN).",
    features: [
      "Déploiement complet via Docker Compose (Prosody, Jicofo, JVB, Web)",
      "Fonctionnement 100% en réseau local sans accès Internet ni service cloud",
      "Génération et application de certificats auto-signés pour HTTPS",
      "Persistance de la configuration via volumes Docker dédiés",
      "Gestion des flux audio/vidéo via le port UDP 10000 du JVB",
      "Configuration du pare-feu UFW et exposition sécurisée des ports",
      "Support multi-participants avec chat, partage d'écran et arrière-plans virtuels"
    ],
    featuresEn: [
      "Complete deployment via Docker Compose (Prosody, Jicofo, JVB, Web)",
      "100% local network operation with no Internet access or cloud service",
      "Generation and enforcement of self-signed certificates for HTTPS",
      "Configuration persistence through dedicated Docker volumes",
      "Audio/video flow management via the JVB UDP port 10000",
      "UFW firewall configuration and secure port exposure",
      "Multi-participant support with chat, screen sharing, and virtual backgrounds"
    ],
    architecture: [
      "Système d'exploitation : Ubuntu Server 22.04 / 24.04 LTS",
      "Orchestration : Docker & Docker Compose",
      "Composants : Prosody (XMPP), Jicofo, JVB, Web (Nginx)",
      "Protocoles : HTTPS (8443), XMPP (5222/5280), RTP/UDP (10000)",
      "Sécurité : Certificat auto-signé, pare-feu UFW, isolation LAN"
    ],
    architectureEn: [
      "Operating system: Ubuntu Server 22.04 / 24.04 LTS",
      "Orchestration: Docker & Docker Compose",
      "Components: Prosody (XMPP), Jicofo, JVB, Web (Nginx)",
      "Protocols: HTTPS (8443), XMPP (5222/5280), RTP/UDP (10000)",
      "Security: Self-signed certificate, UFW firewall, LAN isolation"
    ],
    metrics: [
      { label: "Confidentialité", labelEn: "Confidentiality", value: "100% en réseau local", valueEn: "100% on local network" },
      { label: "Disponibilité", labelEn: "Availability", value: "Service continu sans Internet", valueEn: "Continuous service without Internet" },
      { label: "Participants", labelEn: "Participants", value: "Multi-utilisateurs simultanés", valueEn: "Multiple concurrent users" }
    ],
    tags: ["Jitsi", "Visioconférence", "Docker", "Ubuntu Server", "Open Source"],
    image: "/assets/img/projets/jitsi.png",
    github: "https://github.com/CherubinSysNet/jitsi-meet"
  },
  {
    id: '3',
    title: "Chatbot d'Administration Système",
    titleEn: "System Administration Chatbot",
    category: "Automatisation & DevOps",
    categoryEn: "Automatisation & DevOps",
    description: "Développement d'un chatbot capable d'interagir avec plusieurs serveurs Ubuntu pour effectuer des tâches d'administration basiques via telegram",
    descriptionEn: "Development of a chatbot capable of interacting with multiple Ubuntu servers to execute routine administration tasks via Telegram.",
    fullDescription: "Solution mobile d'assistance DevOps développée en Python permettant aux administrateurs systèmes de surveiller, interroger et piloter à distance un cluster de serveurs Linux directement depuis Telegram, avec vérification cryptographique et contrôle d'accès strict par ID utilisateur autorisé.",
    fullDescriptionEn: "DevOps mobile assistance solution crafted in Python allowing system administrators to monitor, query, and remotely command a cluster of Linux servers directly from Telegram, featuring cryptographic authentication and strict user-whitelist access control.",
    features: [
      "Interrogation en temps réel de la charge CPU, RAM, disques et uptime système",
      "Gestion à distance des services critiques (status, restart, stop pour Nginx, MySQL, SSH)",
      "Alertes push automatiques instantanées lors du franchissement de seuils d'alerte",
      "Filtrage de sécurité par whitelist stricte d'identifiants Telegram autorisés",
      "Journalisation complète (audit log) de toutes les commandes administratives exécutées"
    ],
    featuresEn: [
      "Real-time inspection of CPU load, RAM usage, storage volumes, and system uptime",
      "Remote management of critical services (status, restart, stop for Nginx, MySQL, SSH)",
      "Automated push notifications and instant alerts when resource thresholds are exceeded",
      "Security filtering through strict whitelist of authorized Telegram user IDs",
      "Comprehensive audit logging of all executed administrative commands"
    ],
    architecture: [
      "Backend : Python 3 avec python-telegram-bot & sessions distantes Paramiko / SSH",
      "Serveurs cibles : Ubuntu Server 20.04 & 22.04 LTS",
      "Sécurité : Clés SSH asymétriques dédiées avec commandes sudoers restreintes",
      "Mode d'exécution : Démon système systemd avec redémarrage automatique"
    ],
    architectureEn: [
      "Backend: Python 3 with python-telegram-bot & Paramiko SSH remote sessions",
      "Target servers: Ubuntu Server 20.04 & 22.04 LTS",
      "Security: Dedicated asymmetric SSH keys with restricted sudoers privileges",
      "Execution mode: Systemd daemon service with automated restarts"
    ],
    metrics: [
      { label: "Délai de notification", labelEn: "Notification Latency", value: "< 3 secondes", valueEn: "< 3 seconds" },
      { label: "Accès nomade", labelEn: "Mobile Access", value: "Pilotage 24/7 sur mobile", valueEn: "24/7 mobile control" },
      { label: "Empreinte ressource", labelEn: "Resource Footprint", value: "< 25 Mo RAM", valueEn: "< 25 MB RAM" }
    ],
    tags: ["Python", "Automation", "Ubuntu", "Bot", "Telegram", "Telegram API"],
    image: "/assets/img/projets/chatbot_1.png",
    video: "https://drive.google.com/file/d/1xw1SR4m_zR0nF4TxbwzZrZh7BJ5Ndqgf/preview"
  },
  {
    id: '4',
    title: "Supervision réseau avec Zabbix (monitoring et alerting)",
    titleEn: "Network Monitoring & Alerting with Zabbix",
    category: "Supervision & Monitoring",
    categoryEn: "Supervision & Monitoring",
    description: "Déploiement et configuration de Zabbix pour la supervision des équipements réseau et serveurs, incluant la mise en place d’indicateurs de performance (CPU, RAM, réseau), de tableaux de bord et de systèmes d’alertes pour la détection proactive des incidents.",
    descriptionEn: "Deployment and tuning of Zabbix to supervise network appliances and servers, establishing performance indicators (CPU, RAM, bandwidth), interactive dashboards, and alerting workflows for proactive incident mitigation.",
    fullDescription: "Mise en œuvre d'une plateforme de supervision centralisée Zabbix Server pour collecter, analyser et visualiser en temps réel les métriques de performance et de santé des serveurs physiques, machines virtuelles et équipements réseaux Cisco.",
    fullDescriptionEn: "Implementation of a centralized Zabbix Server observability platform to collect, analyze, and visualize real-time performance and health metrics across physical hosts, virtual machines, and Cisco network equipment.",
    features: [
      "Supervision hybride : agents Zabbix v2 (Linux/Windows) et interrogation sans agent via SNMP v2c/v3 pour switchs et routeurs",
      "Définition de déclencheurs d'alertes granulaires avec gestion des seuils de criticité",
      "Création de tableaux de bord dynamiques et de cartographies topologiques réseau (Network Maps)",
      "Notification immédiate d'incidents par email et webhooks pour une prise en charge rapide",
      "Archivage de séries temporelles pour le capacity planning et l'analyse de tendance"
    ],
    featuresEn: [
      "Hybrid monitoring: Zabbix agents v2 (Linux/Windows) and agentless polling via SNMP v2c/v3 for switches and routers",
      "Definition of granular alert triggers with tiered criticality thresholds",
      "Creation of dynamic telemetry dashboards and topological network maps",
      "Instantaneous incident dispatch via email and webhooks for rapid triage",
      "Time-series telemetry archiving for capacity planning and historical trend analysis"
    ],
    architecture: [
      "Serveur principal : Zabbix Server avec base de données relationnelle MySQL",
      "Interface : Frontend Zabbix web propulsé par Nginx & PHP-FPM",
      "Cibles surveillées : Switchs & routeurs Cisco (SNMP), serveurs Linux & Windows",
      "Canaux d'alertes : Relais SMTP local et webhooks automatisés"
    ],
    architectureEn: [
      "Core server: Zabbix Server backed by MySQL relational database",
      "Interface: Web frontend powered by Nginx & PHP-FPM",
      "Monitored targets: Cisco switches & routers (SNMP), Linux & Windows hosts",
      "Alert pathways: Local SMTP relay and automated webhook pipelines"
    ],
    metrics: [
      { label: "Visibilité réseau", labelEn: "Network Visibility", value: "Temps réel à 360°", valueEn: "360° Real-time tracking" },
      { label: "Détection incidents", labelEn: "Incident Detection", value: "Proactive avant coupure", valueEn: "Proactive before outages" },
      { label: "Protocoles", labelEn: "Protocols", value: "SNMP, ICMP, Zabbix Agent", valueEn: "SNMP, ICMP, Zabbix Agent" }
    ],
    tags: ["Zabbix", "Monitoring", "Alerting", "Réseaux", "SNMP", "MySQL"],
    image: "/assets/img/projets/zabbix.png",
    github: "#"
  },
  // {
  //   id: '5',
  //   title: "Déploiement Samba 4 en Contrôleur de Domaine Active Directory",
  //   titleEn: "Samba 4 Active Directory Domain Controller Deployment",
  //   category: "Systèmes & Réseaux",
  //   categoryEn: "Systèmes & Réseaux",
  //   description: "Mise en place complète d'un domaine AD avec Samba 4 sur Ubuntu Server, incluant la configuration DNS, Kerberos, la gestion des utilisateurs et l'intégration de clients Windows et Linux.",
  //   descriptionEn: "Comprehensive AD domain rollout with Samba 4 on Ubuntu Server, including DNS, Kerberos, centralized user governance, and dual Windows/Linux client domain joining.",
  //   fullDescription: "Implémentation d'une alternative open-source performante aux contrôleurs de domaine Windows Server propriétaires en exploitant Samba 4 AD DC. La solution offre un annuaire LDAP compatible Active Directory, l'authentification Kerberos centralisée et l'application de stratégies de groupe (GPO).",
  //   fullDescriptionEn: "High-performance open-source alternative to proprietary Windows Server domain controllers using Samba 4 AD DC. Provides Active Directory-compatible LDAP directory services, centralized Kerberos ticket authentication, and Group Policy Object (GPO) enforcement.",
  //   features: [
  //     "Provisioning complet du domaine Samba 4 en mode contrôleur Active Directory (AD DC)",
  //     "Intégration du serveur DNS interne Samba et paramétrage des enregistrements SRV requis",
  //     "Gestion centralisée des unités d'organisation (OU), des utilisateurs et des groupes",
  //     "Jonction transparente de postes clients Windows 10/11 et serveurs Linux au domaine",
  //     "Gestion et déploiement des stratégies de groupe (GPO) via les consoles RSAT Microsoft"
  //   ],
  //   featuresEn: [
  //     "Full domain provisioning of Samba 4 in Active Directory Domain Controller (AD DC) mode",
  //     "Integration of Samba internal DNS server with required SRV resource records",
  //     "Centralized governance of Organizational Units (OUs), user accounts, and security groups",
  //     "Seamless domain join for Windows 10/11 client workstations and Linux member servers",
  //     "Distribution and enforcement of Group Policy Objects (GPOs) via Microsoft RSAT consoles"
  //   ],
  //   architecture: [
  //     "Système d'exploitation : Ubuntu Server 22.04 LTS durci",
  //     "Moteur d'annuaire : Samba 4 AD DC avec KDC Kerberos & LDAP intégrés",
  //     "Résolution de noms : DNS interne Samba avec redirection vers DNS externe",
  //     "Outils d'administration : CLI samba-tool et consoles graphiques RSAT distantes"
  //   ],
  //   architectureEn: [
  //     "Operating system: Hardened Ubuntu Server 22.04 LTS",
  //     "Directory engine: Samba 4 AD DC with built-in Kerberos KDC & LDAP",
  //     "Name resolution: Internal Samba DNS with upstream external forwarding",
  //     "Admin toolset: samba-tool CLI and remote Microsoft RSAT GUI consoles"
  //   ],
  //   metrics: [
  //     { label: "Coût de licences", labelEn: "Licensing Cost", value: "Économie 100% sur CALs", valueEn: "100% savings on Windows CALs" },
  //     { label: "Interopérabilité", labelEn: "Interoperability", value: "Clients Windows & Linux", valueEn: "Windows & Linux workstations" },
  //     { label: "Compatibilité", labelEn: "Compatibility", value: "AD DC natif", valueEn: "Native AD DC protocol suite" }
  //   ],
  //   tags: ["Samba 4", "Active Directory", "Ubuntu Server", "Kerberos", "DNS", "Linux"],
  //   image: "/assets/img/projets/samba-dc.png",
  //   github: "#"
  // },
  {
    id: '7',
    title: "Pipeline CI/CD Jenkins, Docker & Ansible",
    titleEn: "Jenkins, Docker & Ansible CI/CD Pipeline",
    category: "DevOps & Automatisation",
    categoryEn: "DevOps & Automation",
    description: "Pipeline CI/CD complet déployé sur serveur Ubuntu : Jenkins déclenché par webhook GitHub, étapes de qualité (lint HTML/CSS, scan de vulnérabilités), build d'images Docker et déploiement automatisé via Ansible, avec supervision Prometheus et Grafana.",
    descriptionEn: "End-to-end CI/CD pipeline running on Ubuntu server: Jenkins triggered by GitHub webhook, quality gates (HTML/CSS lint, vulnerability scan), Docker image builds, and fully automated deployment via Ansible, with Prometheus and Grafana observability.",
    fullDescription: "Chaîne d'intégration et de déploiement continus construite de bout en bout sur une infrastructure auto-hébergée. Chaque commit poussé sur GitHub déclenche automatiquement un pipeline Jenkins qui valide la conformité du code, construit une image Docker taguée, la scanne à la recherche de vulnérabilités critiques, puis la déploie via Ansible dans un conteneur Nginx. L'ensemble du serveur et des conteneurs est surveillé en temps réel par une stack Prometheus/Grafana/cAdvisor avec dashboards interactifs et détection des dérives temporelles (NTP).",
    fullDescriptionEn: "End-to-end continuous integration and delivery chain built on self-hosted infrastructure. Every commit pushed to GitHub automatically triggers a Jenkins pipeline that validates code compliance, builds a tagged Docker image, scans it for critical vulnerabilities, and deploys it via Ansible into an Nginx container. The entire server and its containers are monitored in real time by a Prometheus/Grafana/cAdvisor stack with interactive dashboards and NTP time-drift detection.",
    features: [
      "Déclenchement automatique du pipeline via webhook GitHub à chaque push sur la branche main",
      "Quality gates obligatoires : validation HTML (htmlhint) et CSS moderne (stylelint) bloquant le déploiement en cas d'erreur",
      "Construction d'images Docker taguées par numéro de build avec scan de vulnérabilités HIGH/CRITICAL via Trivy",
      "Déploiement idempotent du conteneur Nginx sur le serveur via playbook Ansible sans become root",
      "Monitoring temps réel : serveur (node-exporter), conteneurs (cAdvisor) et dashboards Grafana interactifs"
    ],
    featuresEn: [
      "Automatic pipeline triggering via GitHub webhook on every push to the main branch",
      "Enforced quality gates: HTML validation (htmlhint) and modern CSS linting (stylelint) blocking deployment on failure",
      "Docker image builds tagged per build number with HIGH/CRITICAL vulnerability scanning through Trivy",
      "Idempotent Nginx container deployment on the host through an Ansible playbook without root escalation",
      "Real-time observability: host (node-exporter), containers (cAdvisor), and interactive Grafana dashboards"
    ],
    architecture: [
      "Orchestration : Jenkins 2.568+ en mode déclaratif avec plugin GitHub Integration et Docker Pipeline",
      "Conteneurisation : Docker + Docker Compose v2 pour la stack applicative et de supervision",
      "Automatisation : Ansible utilisant le module docker_container et l'inventaire local",
      "Supervision : Prometheus, Grafana, cAdvisor et node-exporter exposés sur ports dédiés (9091, 3000, 8081, 9100)",
      "Sécurité : Personal Access Token GitHub avec scope repo, secrets jamais commités"
    ],
    architectureEn: [
      "Orchestration: Jenkins 2.568+ in declarative pipeline mode with GitHub Integration and Docker Pipeline plugins",
      "Containerization: Docker + Docker Compose v2 for both application and observability stacks",
      "Automation: Ansible leveraging the docker_container module with a local inventory",
      "Observability: Prometheus, Grafana, cAdvisor, and node-exporter exposed on dedicated ports (9091, 3000, 8081, 9100)",
      "Security: GitHub Personal Access Token scoped to repo, no secrets committed to version control"
    ],
    metrics: [
      { label: "Déclenchement", labelEn: "Trigger", value: "Automatique (webhook)", valueEn: "Automatic (webhook)" },
      { label: "Étapes du pipeline", labelEn: "Pipeline Stages", value: "6 (Checkout, Lint HTML, Lint CSS, Build, Scan, Deploy)", valueEn: "6 (Checkout, HTML Lint, CSS Lint, Build, Scan, Deploy)" },
      { label: "Supervision", labelEn: "Observability", value: "Prometheus + Grafana + cAdvisor", valueEn: "Prometheus + Grafana + cAdvisor" }
    ],
    tags: ["Jenkins", "Docker", "Ansible", "CI/CD", "Prometheus", "Grafana", "DevOps", "Ubuntu", "Nginx"],
    image: "/assets/img/projets/jenkins.png",
  },
  {
  id: '7',
  title: "Linux Admin Toolkit",
  titleEn: "Linux Admin Toolkit",
  category: "Administration Système & Automatisation",
  categoryEn: "System Administration & Automation",

  description: "Boîte à outils modulaire en Bash pour automatiser et simplifier les tâches courantes d'administration Linux : monitoring, diagnostics réseau, audit de sécurité, sauvegardes et maintenance.",
  descriptionEn: "A modular Bash toolkit designed to automate and simplify common Linux administration tasks, including system monitoring, network diagnostics, security auditing, backups, and maintenance.",
  fullDescription: "Développement d'un outil CLI modulaire en Bash permettant de centraliser plusieurs opérations d'administration Linux. Le projet intègre une interface personnalisée, la journalisation, la validation des entrées, la génération de rapports JSON, des tests automatisés et une pipeline CI avec GitHub Actions.",
  fullDescriptionEn: "Development of a modular Bash CLI tool designed to centralize Linux administration tasks. The project includes a custom CLI interface, logging, input validation, JSON report generation, automated tests, and a CI pipeline with GitHub Actions.",
  features: [
    "Monitoring des ressources système : CPU, mémoire, stockage, charge et processus",
    "Diagnostics réseau : interfaces, passerelle, DNS, connectivité et ports en écoute",
    "Audit de sécurité non destructif avec vérification des services, utilisateurs privilégiés et fichiers sensibles",
    "Création et restauration de sauvegardes avec vérification SHA-256",
    "Génération de rapports système au format JSON",
    "Tests automatisés et contrôle qualité avec ShellCheck et GitHub Actions"
  ],

  featuresEn: [
    "System monitoring: CPU, memory, storage, load average, and processes",
    "Network diagnostics: interfaces, gateway, DNS, connectivity, and listening ports",
    "Non-destructive security auditing of services, privileged users, and sensitive files",
    "Backup creation and restoration with SHA-256 verification",
    "System report generation in JSON format",
    "Automated testing and code quality checks with ShellCheck and GitHub Actions"
  ],

  architecture: [
    "Langage : Bash",
    "Architecture : CLI modulaire basée sur des scripts indépendants",
    "Modules : System, Network, Security, Backup et Maintenance",
    "Qualité & CI : ShellCheck et GitHub Actions",
    "Sorties : Interface CLI et rapports JSON"
  ],

  architectureEn: [
    "Language: Bash",
    "Architecture: Modular CLI based on independent scripts",
    "Modules: System, Network, Security, Backup, and Maintenance",
    "Quality & CI: ShellCheck and GitHub Actions",
    "Output: CLI interface and JSON reports"
  ],

  metrics: [
    {
      label: "Modules",
      labelEn: "Modules",
      value: "5 modules d'administration",
      valueEn: "5 administration modules"
    },
    {
      label: "Interface",
      labelEn: "Interface",
      value: "CLI Bash personnalisée",
      valueEn: "Custom Bash CLI"
    },
    {
      label: "Automatisation",
      labelEn: "Automation",
      value: "Rapports JSON + CI/CD",
      valueEn: "JSON reports + CI/CD"
    }
  ],

  tags: [
    "Bash",
    "Linux",
    "Shell Scripting",
    "Automation",
    "DevOps",
    "ShellCheck",
    "GitHub Actions"
  ],

  image: "/assets/img/projets/linux-admin-toolkit.png",

  github: "https://github.com/CherubinSysNet/linux-admin-toolkit"
}
]

export const CERTIFICATIONS: Certification[] = [
  { 
    id: '8', 
    title: "CCNA : PRESENTATION DES RESEAUX", 
    issuer: "Cisco NetaCad | UDBL", 
    date: "2026",
    image: "/assets/img/certifs/ccna.png"
  },
  { 
    id: '7', 
    title: "LEARN-A-THON 2026", 
    issuer: "Cisco NetaCad", 
    date: "2026",
    image: "/assets/img/certifs/learn-a-thon2.png"
  },
  { 
    id: '6', 
    title: "NETWORK TECHNICIAN CAREER PATH", 
    issuer: "Cisco NetaCad | SoraCert", 
    date: "2026",
    image: "/assets/img/certifs/network-technician.png"
  },
  { 
    id: '2', 
    title: "COMPUTER HARDWARE BASICS", 
    issuer: "Cisco NetaCad", 
    date: "2025",
    image: "/assets/img/certifs/computer-hardware.png"
  },
  { 
    id: '3', 
    title: "LEARN-A-THON 2025", 
    issuer: "Cisco NetaCad", 
    date: "2025",
    image: "/assets/img/certifs/learn-a-thon.png"
  },
  { 
    id: '4', 
    title: "PYTHON ESSENTIALS 1", 
    issuer: "Cisco NetaCad/SoraCert", 
    date: "2025",
    image: "/assets/img/certifs/python-essentials.png"
  },
  { 
    id: '5', 
    title: "IT CUSTOMER SUPPORT BASICS", 
    issuer: "Cisco NetaCad", 
    date: "2025",
    image: "/assets/img/certifs/it-support-basics.png"
  },
  { 
    id: '1', 
    title: "ÉQUIPEMENTS RESEAU ET CONFIGURATION DE BASE", 
    issuer: "Cisco NetaCad", 
    date: "2024",
    image: "/assets/img/certifs/network-config.png"
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    role: "IT Support (Stage)",
    roleEn: "IT Support (Internship)",
    company: "MMG KINSEVERE",
    period: "05/2025 – 06/2025",
    periodEn: "05/2025 – 06/2025",
    description: [
      "Assisisté les utilisateurs en résolvant des problèmes informatiques, permettant une continuité de service.",
      "Effectué le diagnostic et le dépannag des problèmes matériels et logiciels, réduisant les temps d'arrêt.",
      "Géré et suivi les sauvegardes avec une Tape Library, assurant la sécurité des données critiques.",
      "Géré et suivi les points d'accès Wi-Fi, améliorant la connectivité réseau pour les utilisateurs."
    ],
    descriptionEn: [
      "Assists users by solving IT problems, enabling continuity of service.", 
      "Performed diagnosis and troubleshooting of hardware and software issues, reducing downtime.", 
      "Managed and tracked backups with a Tape Library, ensuring the security of critical data.", 
      "Managed and monitored Wi-Fi access points, enhancing network connectivity for users." 
    ]
  },
  {
    id: '2',
    role: "Administration Systèmes (Stage)",
    roleEn: "Systems Administration (Internship)",
    company: "INPP",
    period: "04/2025 – 05/2025",
    periodEn: "04/2025 – 05/2025",
    description: [
      "Administration sous Windows Server : Installation et configuration.",
      "Gestion des rôles et services (AD DS, DNS, DHCP, IIS).",
      "Administration des comptes utilisateurs, groupes, permissions et partages réseau."
    ],
    descriptionEn: [
      "Windows Server administration: comprehensive installation and configuration.",
      "Management of mission-critical roles and services (AD DS, DNS, DHCP, IIS).",
      "Administration of user accounts, organizational groups, permissions, and network shares."
    ]
  }
];

export const FORMATIONS: Education[] = [
  {
    id: '1',
    degree: "Licence en Administration Systèmes et Réseaux",
    degreeEn: "Bachelor's Degree in Systems and Network Administration",
    school: "Université Don Bosco de Lubumbashi",
    period: "2021 - 2025",
    description: "Administration systèmes et réseaux",
    descriptionEn: "Systems and network administration"
  },
  {
    id: '2',
    degree: "Chimie Biologie",
    degreeEn: "Chemistry & Biology",
    school: "Collège Saint François Xavier",
    period: "2015 - 2021",
    description: "Diplôme d'État",
    descriptionEn: "State Diploma"
  }
];

export const LANGUAGES = [
  { name: "Français", nameEn: "French", level: "Courant", levelEn: "Fluent" },
  { name: "Swahili", nameEn: "Swahili", level: "Courant", levelEn: "Fluent" },
  { name: "Anglais", nameEn: "English", level: "Basique", levelEn: "Basic" },
];

// Helper functions to get localized data
export const getLocalizedProjects = (lang: Language): Project[] => {
  if (lang === 'fr') return PROJECTS;
  return PROJECTS.map(p => ({
    ...p,
    title: p.titleEn || p.title,
    category: p.categoryEn || p.category,
    description: p.descriptionEn || p.description,
    fullDescription: p.fullDescriptionEn || p.fullDescription,
    features: p.featuresEn || p.features,
    architecture: p.architectureEn || p.architecture,
    metrics: p.metrics?.map(m => ({
      label: m.labelEn || m.label,
      value: m.valueEn || m.value
    }))
  }));
};

export const getLocalizedExperiences = (lang: Language): Experience[] => {
  if (lang === 'fr') return EXPERIENCES;
  return EXPERIENCES.map(e => ({
    ...e,
    role: e.roleEn || e.role,
    period: e.periodEn || e.period,
    description: e.descriptionEn || e.description
  }));
};
