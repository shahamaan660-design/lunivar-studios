export interface SocialLink {
  name: string;
  url: string;
  isPrimary: boolean;
  status: 'active' | 'coming_soon';
  description?: string;
  iconName: 'youtube' | 'instagram' | 'tiktok' | 'twitter' | 'facebook' | 'linkedin';
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "YouTube",
    url: "https://youtube.com/@lunivarstudios",
    isPrimary: true,
    status: "active",
    description: "Official trailers, behind-the-scenes, and cinematic reveals",
    iconName: "youtube"
  },
  {
    name: "Instagram",
    url: "https://instagram.com/lunivarstudios",
    isPrimary: true,
    status: "active",
    description: "Exclusive concept art, announcements, and visual updates",
    iconName: "instagram"
  },
  {
    name: "TikTok",
    url: "https://tiktok.com/@lunivarstudios",
    isPrimary: false,
    status: "coming_soon",
    description: "Short form teasers and community highlights",
    iconName: "tiktok"
  },
  {
    name: "X (Twitter)",
    url: "https://x.com/lunivarstudios",
    isPrimary: false,
    status: "coming_soon",
    description: "Real-time updates and direct studio announcements",
    iconName: "twitter"
  },
  {
    name: "Facebook",
    url: "https://facebook.com/lunivarstudios",
    isPrimary: false,
    status: "coming_soon",
    description: "Official studio page and announcements",
    iconName: "facebook"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/company/lunivarstudios",
    isPrimary: false,
    status: "coming_soon",
    description: "Industry news and career opportunities",
    iconName: "linkedin"
  }
];
