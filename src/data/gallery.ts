import type { MultiLangText } from '../types';

export interface GalleryImage {
  url: string;
  cap: MultiLangText;
  loc: MultiLangText;
  credit: string;
}

// Photos live in public/images/gallery/ — numbered gallery-2.jpg through
// gallery-7.jpg (there's no gallery-1.jpg; numbering just starts at 2).
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    url: '/images/gallery/gallery-2.jpg',
    cap: {
      id: 'Wisatawan Bermain Egrang di Ratu Boko',
      en: 'Tourists Playing Egrang (Bamboo Stilts)',
      ja: '観光客がラートゥ・ボコで竹馬（エグラン）を楽しむ様子'
    },
    loc: { id: 'Kompleks Ratu Boko', en: 'Ratu Boko Complex', ja: 'ラートゥ・ボコ遺跡群' },
    credit: 'Dokumentasi Tim KKN-PPM UGM 2026'
  },
  {
    url: '/images/gallery/gallery-3.jpg',
    cap: {
      id: 'Kwetiau Jawa, Favorit Warga Bokoharjo',
      en: 'Kwetiau Jawa, a Local Favorite',
      ja: 'ボコハルジョで人気のクウェティアウ・ジャワ（ジャワ風焼きビーフン）'
    },
    loc: { id: 'Kuliner Bokoharjo', en: 'Bokoharjo Culinary', ja: 'ボコハルジョのグルメ' },
    credit: 'Dokumentasi Tim KKN-PPM UGM 2026'
  },
  {
    url: '/images/gallery/gallery-4.jpg',
    cap: {
      id: 'Pedati (Gerobak Sapi) Berkeliling Desa',
      en: 'Pedati (Ox Cart) Touring the Village',
      ja: '村を巡る牛車（プダティ）'
    },
    loc: { id: 'Jalan Desa Bokoharjo', en: 'Bokoharjo Village Roads', ja: 'ボコハルジョ村道' },
    credit: 'Dokumentasi Tim KKN-PPM UGM 2026'
  },
  {
    url: '/images/gallery/gallery-5.jpg',
    cap: {
      id: 'Lontong Tahu Telur, Khas Bokoharjo',
      en: 'Lontong Tahu Telur, a Bokoharjo Specialty',
      ja: 'ボコハルジョ名物のロントン・タフ・トゥロール（米ケーキと豆腐卵料理）'
    },
    loc: { id: 'Kuliner Bokoharjo', en: 'Bokoharjo Culinary', ja: 'ボコハルジョのグルメ' },
    credit: 'Dokumentasi Tim KKN-PPM UGM 2026'
  },
  {
    url: '/images/gallery/gallery-6.jpg',
    cap: {
      id: 'Salah Satu Candi di Kompleks Prambanan',
      en: 'One of the Temples in Prambanan Complex',
      ja: 'プランバナン寺院群の一角'
    },
    loc: { id: 'Kompleks Candi Prambanan', en: 'Candi Prambanan Complex', ja: 'プランバナン寺院群' },
    credit: 'Dokumentasi Tim KKN-PPM UGM 2026'
  },
  {
    url: '/images/gallery/gallery-7.jpg',
    cap: {
      id: 'Matahari Terbit di Kompleks Candi Prambanan',
      en: 'Sunrise over Prambanan Temple Complex',
      ja: 'プランバナン寺院群の日の出'
    },
    loc: { id: 'Kompleks Candi Prambanan', en: 'Candi Prambanan Complex', ja: 'プランバナン寺院群' },
    credit: 'Dokumentasi Tim KKN-PPM UGM 2026'
  }
];