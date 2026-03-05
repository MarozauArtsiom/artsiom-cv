export interface PersonalInfo {
  name: string;
  title: string;
  summary: string;
  email: string;
  linkedin: string;
  github: string;
  cvPdfPath: string;
}

export interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  description: string;
  achievements: string[];
}

export interface RelatedLink {
  label: string;
  url: string;
}

export interface Speech {
  id: string;
  title: string;
  event: string;
  date: string;
  description: string;
  slidesPath?: string;
  relatedLinks?: RelatedLink[];
}

export interface Article {
  title: string;
  summary: string;
  date: string;
  url: string;
}

export interface SpeakerKit {
  shortBio: string;
  longBio: string;
  headshotPath: string;
  topics: string[];
}

export interface SiteData {
  personal: PersonalInfo;
  techStack: string[];
  experience: Experience[];
  speeches: Speech[];
  articles: Article[];
  speakerKit: SpeakerKit;
}
