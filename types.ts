import React from 'react';

export type Language = 'fr' | 'en';

export interface Skill {
  name: string;
  nameEn?: string;
  level: number; // 0 to 100
  icon?: React.ReactNode;
  category: 'system' | 'network' | 'devops' | 'monitoring';
}

export interface Project {
  id: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  tags: string[];
  link?: string;
  github?: string;
  image: string;
  category?: string;
  categoryEn?: string;
  fullDescription?: string;
  fullDescriptionEn?: string;
  features?: string[];
  featuresEn?: string[];
  architecture?: string[];
  architectureEn?: string[];
  metrics?: { label: string; labelEn?: string; value: string; valueEn?: string }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  image?: string;
  link?: string;
}

export interface Experience {
  id: string;
  role: string;
  roleEn?: string;
  company: string;
  period: string;
  periodEn?: string;
  description: string[];
  descriptionEn?: string[];
}

export interface Education {
  id: string;
  degree: string;
  degreeEn?: string;
  school: string;
  period: string;
  description?: string;
  descriptionEn?: string;
}
