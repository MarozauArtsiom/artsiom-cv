export interface PersonalInfo {
  name: string;
  title: string;
  summary: string;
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

export type RelatedLinkType = "presentation" | "article" | "link";

export interface RelatedLink {
  label: string;
  url: string;
  type?: RelatedLinkType;
}

export interface Speech {
  id: string;
  title: string;
  event: string;
  eventLink?: string;
  date: string;
  description: string;
  slidesPath?: string;
  relatedLinks?: RelatedLink[];
  labels?: string[];
}

export interface Article {
  id: string;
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
