export interface SocialLink {
    platform: string;
    url: string;
    icon?: string; // Icon name from react-icons
}

export interface ExperienceItem {
    id: string;
    title: string;
    company: string;
    dateRange: string;
    description: string[];
}

export interface CertificateItem {
    id: string;
    name: string;
    provider: string;
    year: string;
    location: string;
    techStack: string[];
    logo?: string; // URL or local path
}

export interface EducationItem {
    id: string;
    university: string;
    degree: string;
    dateRange: string;
    honors?: string[];
    activities?: string[];
}

export interface EventItem {
    id: string;
    name: string;
    date: string;
    location: string;
}

export interface ContactInfo {
    email: string;
    phone: string[];
    linkedin: string;
}

export interface PortfolioData {
    name: string;
    title: string;
    aboutMe: string;
    socials: SocialLink[];
    experience: ExperienceItem[];
    certificates: CertificateItem[];
    education: EducationItem[];
    events: EventItem[];
    contact: ContactInfo;
    techHighlights: {
        category: string;
        skills: string[];
    }[];
}
