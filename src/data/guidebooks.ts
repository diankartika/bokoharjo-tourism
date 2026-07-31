import type { LangCode } from '../types';

export interface GuidebookFile {
  lang: LangCode;
  label: string;
  href: string;
}

// These files don't exist yet — drop your 3 PDFs into
// `public/guidebooks/` using these exact filenames (or update the
// hrefs below to match whatever you name them). Vite copies
// everything in `public/` as-is to the root of the built site, so
// `/guidebooks/guidebook-id.pdf` on this list becomes
// `yoursite.com/guidebooks/guidebook-id.pdf` after deploy.
export const GUIDEBOOKS: GuidebookFile[] = [
  { lang: 'id', label: 'Bahasa Indonesia', href: '/guidebooks/guidebook-id.pdf' },
  { lang: 'en', label: 'English', href: '/guidebooks/guidebook-en.pdf' },
  { lang: 'ja', label: '日本語', href: '/guidebooks/guidebook-ja.pdf' },
];
