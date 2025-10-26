export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  category: 'web' | 'mobile' | 'fullstack';
}

export interface Skill {
  name: string;
  level: number; // 1-5
  category: 'frontend' | 'backend' | 'mobile' | 'tools' | 'other';
}

export interface ContactInfo {
  email: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  bio: string;
  location: string;
  avatar?: string;
  contact: ContactInfo;
}

export type RootStackParamList = {
  Home: undefined;
  About: undefined;
  Projects: undefined;
  Skills: undefined;
  Contact: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  AboutTab: undefined;
  ProjectsTab: undefined;
  SkillsTab: undefined;
  ContactTab: undefined;
};
