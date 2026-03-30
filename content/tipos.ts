export type SpoilerLevel = 0 | 1 | 2 | 3;

export type SpoilerText = {
  level: SpoilerLevel;
  label?: string;
  text: string;
};

export type AnimeStatus = "em-lancamento" | "concluido" | "hiato";

export type RelationType =
  | "aliado"
  | "rival"
  | "mentor"
  | "familia"
  | "ameaca"
  | "time";

export type AnimeMeta = {
  slug: string;
  title: string;
  subtitle: string;
  synopsis: string;
  highlight: string;
  creator: string;
  origin: string;
  status: AnimeStatus;
  releaseDay: string;
  coverGradient: string;
  coverImageSrc?: string;
  pageBannerSrc?: string;
  accentColor: string;
  tags: string[];
  featuredCharacterSlugs: string[];
  featuredEventSlugs: string[];
};

export type HomeBanner = {
  slug: string;
  title: string;
  subtitle: string;
  synopsis: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageSrcMobile?: string;
  imageAlt: string;
  gradient: string;
  imagePosition?: string;
  imagePositionMobile?: string;
};

export type Arc = {
  slug: string;
  title: string;
  order: number;
  spoilerLevel: SpoilerLevel;
  summary: string;
  whyItMatters: string;
};

export type Episode = {
  slug: string;
  number: number;
  title: string;
  arcSlug: string;
  spoilerLevel: SpoilerLevel;
  summary: string;
  analysis: string;
  futureImpact: string;
};

export type Character = {
  slug: string;
  name: string;
  aliases?: string[];
  role: string;
  spoilerLevel: SpoilerLevel;
  avatarGradient: string;
  imageSrc?: string;
  tagline: string;
  story: SpoilerText[];
  personality: string;
  powers: string[];
  relationSlugs: string[];
  dossier?: {
    birthplace?: string;
    affiliation?: string;
    family?: string[];
    currentStatus?: string;
    notes?: string[];
  };
  fate?: {
    spoilerLevel: SpoilerLevel;
    statusLabel: string;
    how: string;
    episodeOrArc: string;
    killer: string;
    importance: string;
  };
};

export type Relation = {
  slug: string;
  from: string;
  to: string;
  type: RelationType;
  spoilerLevel: SpoilerLevel;
  summary: string;
};

export type Power = {
  slug: string;
  name: string;
  spoilerLevel: SpoilerLevel;
  ownerSlugs: string[];
  summary: string;
  simpleMeaning: string;
  whyItMatters: string;
  hiddenDetail: string;
};

export type TimelineEvent = {
  slug: string;
  title: string;
  order: number;
  spoilerLevel: SpoilerLevel;
  description: string;
  impact: string;
  relatedArcSlugs?: string[];
  relatedEpisodeSlugs?: string[];
};

export type EasterEgg = {
  slug: string;
  title: string;
  spoilerLevel: SpoilerLevel;
  detail: string;
  whyFansCare: string;
};

export type AnimeContent = {
  meta: AnimeMeta;
  arcs: Arc[];
  episodes: Episode[];
  characters: Character[];
  relations: Relation[];
  powers: Power[];
  timeline: TimelineEvent[];
  easterEggs: EasterEgg[];
};

export type BlackmatPick = {
  slug: string;
  animeSlug: string;
  title: string;
  pitch: string;
  whyNow: string;
  badge: string;
  imageSrc?: string;
  gradient?: string;
};

export type WeeklyUpdate = {
  slug: string;
  animeSlug: string;
  title: string;
  summary: string;
  content: string;
  publishedAt: string;
  isFeatured?: boolean;
  tags: string[];
};

export type AnnouncementCategory = "spotlight" | "weekly" | "off-radar";

export type Announcement = {
  id: string;
  category: AnnouncementCategory;
  title: string;
  eyebrow: string;
  summary: string;
  content: string;
  href?: string;
  ctaLabel?: string;
  publishedAt: string;
};
