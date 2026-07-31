// Shared TypeScript types for the Bokoharjo Heritage site.
// Defining these properly is the whole point of moving to TSX:
// a missing translation key or malformed temple entry becomes a
// compile-time error instead of a silent blank spot on the page.

export type LangCode = 'id' | 'en' | 'ja';

export interface TimelineEvent {
  year: string;
  title: string;
  desc: string;
}

export interface CultureItem {
  title: string;
  category: string;
  desc: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Locale {
  langName: string;
  flag: string;
  code: string;
  nav: {
    kingdom: string;
    timeline: string;
    temples: string;
    life: string;
    culture: string;
    visit: string;
    map: string;
    gallery: string;
  };
  loader: {
    manuscript: string;
    subtitle: string;
    status: string;
  };
  hero: {
    tag: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    btnExplore: string;
    btnVisit: string;
    watermark: string;
  };
  kingdom: {
    tag: string;
    title: string;
    subtitle: string;
    p1: string;
    p2: string;
    quote: string;
  };
  timeline: {
    tag: string;
    title: string;
    subtitle: string;
    events: TimelineEvent[];
  };
  templesSection: {
    tag: string;
    title: string;
    subtitle: string;
    exploreBtn: string;
  };
  life: {
    tag: string;
    title: string;
    subtitle: string;
    desc: string;
  };
  cultureToday: {
    tag: string;
    title: string;
    subtitle: string;
    items: CultureItem[];
  };
  planning: {
    tag: string;
    title: string;
    subtitle: string;
    prepTitle: string;
    prepItems: string[];
    routeTitle: string;
    routeDesc: string;
    timeTitle: string;
    timeItems: string[];
    ticketTitle: string;
    ticketDesc: string;
  };
  map: {
    tag: string;
    title: string;
    subtitle: string;
    legendTitle: string;
    legendTemples: string;
    legendVillage: string;
    legendRiver: string;
  };
  gallery: {
    tag: string;
    title: string;
    subtitle: string;
  };
  faq: {
    tag: string;
    title: string;
    items: FaqItem[];
  };
  guidebook: {
    button: string;
    title: string;
    hint: string;
    downloadLabel: string;
  };
  atlas: {
    title: string;
    period: string;
    river: string;
    hills: string;
    hillsSub: string;
    valley: string;
    valleySub: string;
    boundary: string;
    legendRiver: string;
    legendHills: string;
    legendTemples: string;
    note: string;
    badgeTitle: string;
    badgeDynasty: string;
    badgeDesc: string;
    prambananName: string;
    prambananMeta: string;
    ratuBokoName: string;
    ratuBokoMeta: string;
    banyuniboName: string;
    banyuniboMeta: string;
  };
  footer: {
    attributionTitle: string;
    attributionMain: string;
    attributionDesc: string;
    ugmTagline: string;
    quickNav: string;
    contact: string;
    officeAddress: string;
    rights: string;
  };
}

export type LocaleMap = Record<LangCode, Locale>;

export interface MultiLangText {
  id: string;
  en: string;
  ja: string;
}

export interface Temple {
  id: string;
  name: MultiLangText;
  period: string;
  dynasty: string;
  type: string;
  heroImage: string;
  imageCredit: string;
  coord: { top: string; left: string };
  shortDesc: MultiLangText;
  history: MultiLangText;
  architecture: MultiLangText;
  culturalSignificance: MultiLangText;
  facts: string[];
}

export type ThemeMode = 'light' | 'dark' | 'system';
export type MapFilter = 'all' | 'temple' | 'village';