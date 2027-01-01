import React from 'react';
import { 
  Server, 
  Terminal, 
  Cpu, 
  Network, 
  Shield, 
  Activity, 
  BarChart3, 
  TrendingUp, 
  Layers, 
  Globe, 
  GitBranch, 
  Code2, 
  Box, 
  SlidersHorizontal,
  HardDrive
} from 'lucide-react';
import FadeIn from './FadeIn';
import { useLanguage } from '../context/LanguageContext';

interface TechItem {
  name: string;
  category: string;
  categoryEn: string;
  icon: React.ReactNode;
}

const TECH_ITEMS_ROW1: TechItem[] = [
  { name: "Linux (Ubuntu / Debian)", category: "Système OS", categoryEn: "Operating System", icon: <Terminal size={20} className="text-[#C8FF3D]" /> },
  { name: "Windows Server", category: "Active Directory", categoryEn: "Active Directory", icon: <Server size={20} className="text-[#C8FF3D]" /> },
  { name: "Docker & Containers", category: "Virtualisation", categoryEn: "Containers & IaC", icon: <Box size={20} className="text-[#C8FF3D]" /> },
  { name: "Ansible Automation", category: "IaC & Playbooks", categoryEn: "IaC & Playbooks", icon: <Cpu size={20} className="text-[#C8FF3D]" /> },
  { name: "Cisco Networking", category: "Routage & Switch", categoryEn: "Routing & Switching", icon: <Network size={20} className="text-[#C8FF3D]" /> },
  { name: "Python Scripting", category: "Automatisation", categoryEn: "Automation", icon: <Code2 size={20} className="text-[#C8FF3D]" /> },
  { name: "Zabbix Monitoring", category: "Supervision", categoryEn: "Observability", icon: <Activity size={20} className="text-[#C8FF3D]" /> },
  { name: "PowerShell", category: "Scripting Windows", categoryEn: "Windows Scripting", icon: <SlidersHorizontal size={20} className="text-[#C8FF3D]" /> },
  { name: "Grafana Dashboards", category: "Métriques & Visualisation", categoryEn: "Metrics & Viz", icon: <BarChart3 size={20} className="text-[#C8FF3D]" /> },
  { name: "VMware & Hyper-V", category: "Hyperviseurs", categoryEn: "Hypervisors", icon: <Layers size={20} className="text-[#C8FF3D]" /> },
  { name: "Bash / Shell", category: "Scripts Linux", categoryEn: "Linux Scripting", icon: <Terminal size={20} className="text-[#C8FF3D]" /> },
  { name: "Prometheus", category: "Time-Series Alerting", categoryEn: "Time-Series Alerting", icon: <TrendingUp size={20} className="text-[#C8FF3D]" /> },
  { name: "Git & Versioning", category: "CI/CD & Code", categoryEn: "CI/CD & Code", icon: <GitBranch size={20} className="text-[#C8FF3D]" /> }
];

const TechCard: React.FC<{ item: TechItem; language: 'fr' | 'en' }> = ({ item, language }) => (
  <div className="flex items-center gap-3.5 px-5 py-3 rounded-xl bg-[#12151B] border border-[#202633] hover:border-[#C8FF3D]/60 transition-all duration-300 group shadow-sm hover:shadow-[0_0_20px_rgba(200,255,61,0.12)] whitespace-nowrap cursor-default">
    <div className="w-10 h-10 rounded-lg bg-[#181D26] border border-[#2D3546] flex items-center justify-center group-hover:border-[#C8FF3D]/40 group-hover:bg-[#C8FF3D]/10 transition-colors">
      {item.icon}
    </div>
    <div className="flex flex-col text-left">
      <span className="text-[#F7F7F5] font-semibold text-sm font-mono tracking-tight group-hover:text-[#C8FF3D] transition-colors">
        {item.name}
      </span>
      <span className="text-[#A6A9AD] text-xs font-sans">
        {language === 'en' ? item.categoryEn : item.category}
      </span>
    </div>
  </div>
);

const TechTicker: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section className="py-12 bg-[#0B0D10] border-y border-[#202633]/80 relative overflow-hidden">
      <FadeIn className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex items-center gap-3">
        <div className="w-2.5 h-2.5 rounded-full bg-[#C8FF3D] animate-ping"></div>
        <span className="text-xs font-mono tracking-widest text-[#C8FF3D] uppercase font-bold">
          // {t.ticker.badge}
        </span>
      </FadeIn>

      {/* Ticker Container with gradient fade mask */}
      <FadeIn delay={0.15} direction="none" className="relative w-full overflow-hidden">
        {/* Left and Right Fade Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-[#0B0D10] via-[#0B0D10]/90 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-[#0B0D10] via-[#0B0D10]/90 to-transparent z-10 pointer-events-none"></div>

        {/* Row 1: Leftward scrolling */}
        <div className="mb-4 overflow-hidden">
          <div className="animate-marquee-left flex gap-4">
            {/* First set */}
            {TECH_ITEMS_ROW1.map((item, idx) => (
              <TechCard key={`r1-a-${idx}`} item={item} language={language} />
            ))}
            {/* Duplicated for seamless loop */}
            {TECH_ITEMS_ROW1.map((item, idx) => (
              <TechCard key={`r1-b-${idx}`} item={item} language={language} />
            ))}
            {TECH_ITEMS_ROW1.map((item, idx) => (
              <TechCard key={`r1-c-${idx}`} item={item} language={language} />
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
};

export default TechTicker;
