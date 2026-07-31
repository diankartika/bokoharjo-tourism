export interface GalleryImage {
  url: string;
  cap: string;
  loc: string;
  credit: string;
}

// NOTE: these are Unsplash stock placeholders, not actual photos of
// Bokoharjo. Swap the `url` for your own photography, and update
// `credit` to say who took it / where it's from (e.g. "Foto: Dian S."
// or "Sumber: Dokumentasi KKN-PPM UGM 2026").
export const GALLERY_IMAGES: GalleryImage[] = [
  { url: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=1000&auto=format&fit=crop', cap: 'Ratu Boko Gateway at Sunset', loc: 'Dusun Boko', credit: 'Foto: Unsplash (ganti dengan sumber asli)' },
  { url: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?q=80&w=1000&auto=format&fit=crop', cap: 'Prambanan Spire View', loc: 'Kalurahan Bokoharjo', credit: 'Foto: Unsplash (ganti dengan sumber asli)' },
  { url: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=1000&auto=format&fit=crop', cap: 'Candi Banyunibo Stupa Detail', loc: 'Dusun Cepit', credit: 'Foto: Unsplash (ganti dengan sumber asli)' },
  { url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop', cap: 'Opak River Valley Mist', loc: 'Bokoharjo Agrarian Zone', credit: 'Foto: Unsplash (ganti dengan sumber asli)' },
  { url: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=1000&auto=format&fit=crop', cap: 'Traditional Canting Wax Process', loc: 'Kampung Budaya', credit: 'Foto: Unsplash (ganti dengan sumber asli)' },
  { url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop', cap: 'Gamelan Performance at Pendopo', loc: 'Kalurahan Office', credit: 'Foto: Unsplash (ganti dengan sumber asli)' },
];
