// Trilingual content for every section of the site.
// Pulled out of the original single-file component so a translator
// can edit copy here without touching any component logic.
import type { LocaleMap } from '../types';

export const LOCALES: LocaleMap = {
  id: {
    langName: 'Bahasa Indonesia',
    flag: '🇮🇩',
    code: 'ID',
    nav: {
      kingdom: 'Kerajaan Kuno',
      timeline: 'Lini Masa',
      temples: 'Tiga Candi Utama',
      life: 'Kehidupan Desa',
      culture: 'Budaya Hari Ini',
      visit: 'Panduan Peziarah',
      map: 'Peta Warisan',
      gallery: 'Galeri'
    },
    loader: {
      manuscript: 'Naskah Kuno Lontar Bokoharjo',
      subtitle: 'Membuka Catatan Peradaban Mataram Kuno...',
      status: 'Memuat Artefak & Catatan Arkeologis'
    },
    hero: {
      tag: 'Cagar Budaya Kalurahan Bokoharjo • Prambanan',
      titleLine1: 'Bokoharjo',
      titleLine2: 'Di Mana Peradaban Kuno Tetap Lestari',
      subtitle: 'Sebuah ruang eksibisi digital yang merawat ingatan lanskap budaya Mataram Kuno, takdir tiga candi megah, serta peradaban manusia yang hidup berkelanjutan.',
      btnExplore: 'Jelajahi Warisan',
      btnVisit: 'Panduan Kunjungan',
      watermark: 'Designed by KKN-PPM UGM Period 2 • 2026'
    },
    kingdom: {
      tag: 'PERADABAN LEMBAH OPAK',
      title: 'Kerajaan Kuno di Pangkuan Pegunungan Seribu',
      subtitle: 'Kisah dua dinasti, perpaduan Siwa-Buddha, dan lanskap geologis kuno yang subur.',
      p1: 'Wilayah Kalurahan Bokoharjo membentang di dataran aluvial Sungai Opak yang subur hingga lereng utara Pegunungan Seribu. Pada abad ke-8 hingga ke-10 Masehi, kawasan ini merupakan pusat peradaban Kerajaan Mataram Kuno di bawah naungan Wangsa Sanjaya yang bernafaskan Hindu Siwa dan Wangsa Syailendra yang memeluk Buddha Mahayana.',
      p2: 'Ketimbang berdiri terpisah, masyarakat masa lalu membangun harmoni spiritual yang tercermin dalam keberadaan candi-candi megah. Bokoharjo bukan sekadar pemukiman biasa, melainkan koridor suci yang menghubungkan keraton di atas bukit dengan kompleks percandian di dataran rendah.',
      quote: 'Lapis-lapis batu vulkanik Merapi dan batu kapur Pegunungan Seribu menjadi saksi kecerdasan arsitektural dan kedamaian spiritual leluhur Bokoharjo.'
    },
    timeline: {
      tag: 'JEJAK KRONOLOGIS',
      title: 'Lini Masa Peradaban Bokoharjo',
      subtitle: 'Perjalanan panjang abad ke-8 Masehi hingga kehidupan masyarakat modern.',
      events: [
        { year: '778 M', title: 'Pembangunan Istana Ratu Boko', desc: 'Prasasti Abhayagiri Vihara mencatat pendirian vihara perbukitan yang kelak berkembang menjadi kompleks keraton berbenteng.' },
        { year: '850 M', title: 'Puncak Pembangunan Candi Prambanan', desc: 'Rakai Pikatan menginisiasi kompleks Mahakarya Siwagrha sebagai monumen kejayaan Mataram Kuno.' },
        { year: 'Abad 9 M', title: 'Pendirian Candi Banyunibo', desc: 'Situs suci Buddha didirikan di lembah persawahan sebagai pusat doa kesuburan dan kedamaian masyarakat pedesaan.' },
        { year: '929 M', title: 'Migrasi Pesisir & Masa Kegelapan', desc: 'Erupsi Gunung Merapi dan pergeseran politik memindahkan pusat kerajaan ke Jawa Timur, meninggalkan kompleks batu terpelihara alam.' },
        { year: '2026 M', title: 'Warisan Hidup Kalurahan Bokoharjo', desc: 'Warga Bokoharjo terus merawat ritual Merti Dusun dan menjaga kelestarian tiga candi utama dalam kehidupan modern.' }
      ]
    },
    templesSection: {
      tag: 'ARTEFAK UTAMA',
      title: 'Tiga Candi Megah di Bokoharjo',
      subtitle: 'Tiga penanda peradaban utama yang berada secara sah di dalam garis wilayah Kalurahan Bokoharjo.',
      exploreBtn: 'Eksplorasi Cerita Lengkap'
    },
    life: {
      tag: 'HARMONI ALAM',
      title: 'Kehidupan di Lembah Pedesaan Bokoharjo',
      subtitle: 'Sistem aluvial persawahan dan pengetahuan agraris turun-temurun.',
      desc: 'Masyarakat Bokoharjo sejak ratusan tahun mempraktikkan kearifan lokal dalam mengelola air Sungai Opak dan tanah vulkanik. Sawah-sawah terasering yang mengelilingi Candi Banyunibo bukan sekadar pemandangan, melainkan ekosistem pangan dan ritual syukur yang tak terputus.'
    },
    cultureToday: {
      tag: 'WARISAN TAKBENDA',
      title: 'Denyut Kebudayaan Hari Ini',
      subtitle: 'Tradisi, kriya, dan ritual yang terus dihidupkan oleh warga lokal.',
      items: [
        { title: 'Upacara Merti Dusun', category: 'Ritual Syukur', desc: 'Prosesi mengarak Gunungan hasil bumi melintasi jalan desa menuju situs kuno sebagai wujud syukur atas rezeki tanah.' },
        { title: 'Prajurit Bregada Tradisional', category: 'Seni Pengawalan', desc: 'Barisan pengawal adat berseragam khas keraton yang mengiringi upacara sakral dengan alunan seruling dan tambur.' },
        { title: 'Batik Tulis Canting', category: 'Kriya Kuno', desc: 'Seni goresan malam panas di atas kain dengan motif geometri batu relief candi karya pembatik perempuan Bokoharjo.' },
        { title: 'Karawitan & Macapat', category: 'Seni Suara & Musik', desc: 'Harmoni gamelan perunggu dan lantunan sajak Javanese kuno pada malam bulan purnama di pendopo desa.' }
      ]
    },
    planning: {
      tag: 'PANDUAN PEZIARAH & PENGUNJUNG',
      title: 'Mempersiapkan Kunjungan Berkelanjutan',
      subtitle: 'Petunjuk etika dan praktis bagi mereka yang ingin menghayati sejarah.',
      prepTitle: 'Hal yang Perlu Disiapkan',
      prepItems: [
        'Gunakan alas kaki berbahan lembut dan nyaman untuk melangkah di pelataran batu kuno.',
        'Bawa botol minum ulang (tumbler) guna menjaga kawasan cagar budaya bebas plastik.',
        'Kenakan pakaian sopan dan tertutup sebagai rasa hormat pada situs suci leluhur.',
        'Gunakan pelindung kepala atau payung saat berkunjung di siang hari.'
      ],
      routeTitle: 'Aksesibilitas & Rute',
      routeDesc: 'Bokoharjo berjarak 16–18 km di timur Kota Yogyakarta. Dapat diakses dengan kendaraan pribadi, taksi online, atau Trans Jogja koridor Prambanan dalam waktu 30–45 menit.',
      timeTitle: 'Waktu Paling Syahdu',
      timeItems: [
        'Pagi Hari (07.30 - 10.00 WIB): Kabut tipis di lembah Banyunibo dan sinar alami jernih.',
        'Sore Hari (15.30 - 18.00 WIB): Cahaya keemasan (Golden Hour) dari ketinggian Tebing Ratu Boko.'
      ],
      ticketTitle: 'Etika & Regulasi Balai',
      ticketDesc: 'Setiap situs dikelola di bawah pengawasan BPK (Balai Pelestarian Kebudayaan). Dilarang keras memanjat relief, merokok di pelataran, atau meninggalkan sampah.'
    },
    map: {
      tag: 'KARTOGRAFI DESA',
      title: 'Peta Cagar Budaya Bokoharjo',
      subtitle: 'Navigasi situs candi utama, lanskap persawahan, dan aliran Sungai Opak.',
      desc: 'Eksplorasi lanskap budaya, batas administrasi kalurahan, aliran Kali Opak, dan tiga candi utama secara interaktif.',
      controls: {
        allSites: 'Seluruh Cagar Budaya',
        layers: 'Lapisan Peta',
        resetView: 'Reset Tampilan',
        locate: 'Pusat Bokoharjo',
        satellite: 'Satelit',
        vector: 'Vektor'
      },
      layersModal: {
        title: 'Kontrol Lapisan Peta',
        sites: 'Situs Cagar Budaya (3 Candi)',
        boundary: 'Batas Kalurahan Bokoharjo',
        river: 'Aliran Kali Opak',
        roads: 'Jalan Utama Desa',
        terrain: 'Satelit / Medan Terrain'
      },
      opakTooltip: 'Kali Opak merupakan salah satu elemen geografis penting yang membentuk lanskap budaya dan perkembangan permukiman di Bokoharjo sejak masa Mataram Kuno.',
      galleryProvider: {
        officialGoogle: 'Foto Resmi Google Places API',
        curatedArchive: 'Dokumentasi Cagar Budaya Terverifikasi',
        noPhotos: 'Foto tidak tersedia saat ini',
        apiKeyInput: 'Masukkan Google Maps API Key untuk foto live (opsional)'
      },
      panel: {
        history: 'Sejarah & Asal Usul',
        architecture: 'Keunikan Arsitektur',
        significance: 'Signifikansi Budaya',
        didYouKnow: 'Tahukah Anda?',
        timeline: 'Lini Masa Penting',
        visitInfo: 'Informasi Kunjungan',
        openingHours: 'Jam Operasional',
        flyToSite: 'Arahkan Kamera',
        closePanel: 'Tutup Panel',
        officialSite: 'Situs Web Resmi'
      }
    },
    gallery: {
      tag: 'ARSIP VISUAL',
      title: 'Galeri Lanskap & Manusia Bokoharjo',
      subtitle: 'Dokumentasi fotografi ritme kehidupan, arsitektur batu, dan keheningan alam.'
    },
    faq: {
      tag: 'ETIKA & PERTANYAAN',
      title: 'Tata Krama & Pertanyaan Peziarah',
      items: [
        { q: 'Apakah ketiga candi berada dalam satu kawasan yang sama?', a: 'Ketiga candi berada di dalam wilayah Kalurahan Bokoharjo, namun memiliki karakter geografis berbeda: Ratu Boko di atas bukit, Prambanan di dataran utara, dan Banyunibo di lembah selatan.' },
        { q: 'Bagaimana etika yang benar saat menyentuh batu candi kuno?', a: 'Pengunjung diimbau tidak menyentuh relief yang rawan aus, tidak memanjat struktur batu tanpa tangga resmi, dan menjaga ketenangan.' },
        { q: 'Apakah ada pemandu lokal dari warga desa Bokoharjo?', a: 'Ya, warga lokal yang tergabung dalam Pokdarwis siap mendampingi dengan narasi sejarah yang otentik.' }
      ]
    },
    guidebook: {
      button: 'Guidebook (PDF)',
      title: 'Unduh Buku Panduan',
      hint: 'Pilih bahasa PDF yang ingin diunduh.',
      downloadLabel: 'Unduh PDF'
    },
    atlas: {
      title: 'ATLAS LANSKAP GEOGRAFIS MATARAM KUNO',
      period: 'Abad VIII–X M',
      river: 'KALI OPAK (SUNGAI OPAK)',
      hills: 'PEGUNUNGAN SERIBU',
      hillsSub: '(Perbukitan Batu Kapur & Plateau)',
      valley: 'LEMBAH ALUVIAL MERAPI',
      valleySub: 'Dataran Subur Pertanian Kuno',
      boundary: 'BATAS KALURAHAN BOKOHARJO',
      legendRiver: 'Sungai Opak',
      legendHills: 'Pegunungan Seribu',
      legendTemples: 'Situs Candi Utama',
      note: '*Peta skematik geologi & cagar budaya Bokoharjo',
      badgeTitle: 'Lembah Mataram',
      badgeDynasty: 'Wangsa Sanjaya & Syailendra',
      badgeDesc: 'Koridor spiritual antara gunung vulkanik & perbukitan kapur (750 - 929 M)',
      prambananName: 'Candi Prambanan',
      prambananMeta: '105m mdpl • Siwagrha',
      ratuBokoName: 'Keraton Ratu Boko',
      ratuBokoMeta: '196m mdpl • Vihara Bukit',
      banyuniboName: 'Candi Banyunibo',
      banyuniboMeta: '120m mdpl • Stupa Buddha'
    },
    footer: {
      attributionTitle: 'Didukung & Dikembangkan oleh',
      attributionMain: 'KKN-PPM Universitas Gadjah Mada • Periode 2 Tahun 2026',
      attributionDesc: 'Situs ini dirancang dan dibangun sebagai bagian dari program pengabdian kepada masyarakat untuk mendukung pelestarian, promosi digital, dan dokumentasi warisan budaya Kalurahan Bokoharjo, Kapanewon Prambanan, Kabupaten Sleman, D.I. Yogyakarta.',
      ugmTagline: 'Mengakar Kuat, Menjulang Tinggi • UGM untuk Indonesia',
      quickNav: 'Navigasi Dokumentasi',
      contact: 'Sekretariat Desa',
      officeAddress: 'Kantor Kalurahan Bokoharjo, Jl. Ratu Boko No.1, Prambanan, Sleman, D.I. Yogyakarta 55571',
      rights: '© 2026 Pemerintah Kalurahan Bokoharjo & KKN-PPM UGM. Seluruh hak cipta dilindungi.'
    }
  },
  en: {
    langName: 'English',
    flag: '🇬🇧',
    code: 'EN',
    nav: {
      kingdom: 'Ancient Kingdom',
      timeline: 'Timeline',
      temples: 'Three Temples',
      life: 'Village Life',
      culture: 'Living Culture',
      visit: 'Visit Guide',
      map: 'Heritage Map',
      gallery: 'Gallery'
    },
    loader: {
      manuscript: 'Ancient Bokoharjo Lontar Manuscript',
      subtitle: 'Opening the Archives of Mataram Kingdom...',
      status: 'Loading Archaeological Artifacts & Chronicles'
    },
    hero: {
      tag: 'Cultural Heritage Sanctuary • Bokoharjo, Prambanan',
      titleLine1: 'Bokoharjo',
      titleLine2: 'Where Ancient Civilizations Live On',
      subtitle: 'A digital museum repository preserving the historical memory of the Ancient Mataram Kingdom, the destiny of three monumental temples, and living human traditions.',
      btnExplore: 'Explore Heritage',
      btnVisit: 'Visit Information',
      watermark: 'Designed by KKN-PPM UGM Period 2 • 2026'
    },
    kingdom: {
      tag: 'OPAK VALLEY CIVILIZATION',
      title: 'An Ancient Kingdom in the Cradle of the Thousand Hills',
      subtitle: 'A saga of two dynasties, Shiva-Buddhist harmony, and fertile volcanic terrain.',
      p1: 'The territory of Bokoharjo Village stretches across the fertile alluvial plains of the Opak River to the northern foothills of the Gunung Sewu range. Between the 8th and 10th centuries CE, this landscape served as the epicenter of the Ancient Mataram Kingdom under the Hindu-Shiva Sanjaya Dynasty and the Mahayana-Buddhist Syailendra Dynasty.',
      p2: 'Rather than existing in isolation, these cultures formed a spiritual harmony reflected in the monumental stone temples. Bokoharjo was not merely a residential outpost, but a sacred royal corridor connecting hilltop palaces to valley sanctuaries.',
      quote: 'Layers of Merapi volcanic stone and karst limestone stand as silent witnesses to the architectural mastery and spiritual peace of Bokoharjo’s ancestors.'
    },
    timeline: {
      tag: 'CHRONOLOGICAL FOOTPRINTS',
      title: 'Timeline of Bokoharjo Civilization',
      subtitle: 'From 8th-century royal foundations to contemporary living heritage.',
      events: [
        { year: '778 CE', title: 'Foundation of Ratu Boko Palace', desc: 'The Abhayagiri Vihara inscription notes the establishment of a hilltop retreat that evolved into a fortified palace.' },
        { year: '850 CE', title: 'Peak Construction of Prambanan', desc: 'King Rakai Pikatan commissions the Siwagrha sanctuary complex as the crowning achievement of Central Javanese art.' },
        { year: '9th C. CE', title: 'Erection of Candi Banyunibo', desc: 'A serene Buddhist sanctuary built in the agrarian valley to invoke fertility and cosmic peace.' },
        { year: '929 CE', title: 'Political Shift & Volcanic Silence', desc: 'Mount Merapi eruptions and political reallocation move the royal court eastwards, leaving stone temples preserved by nature.' },
        { year: '2026 CE', title: 'Living Heritage of Bokoharjo', desc: 'Villagers continue traditional Merti Dusun rituals while safeguarding the three sacred temples in modern times.' }
      ]
    },
    templesSection: {
      tag: 'MAJOR ARTIFACTS',
      title: 'The Three Monumental Temples of Bokoharjo',
      subtitle: 'The three principal heritage monuments legally and historically situated within Bokoharjo Village.',
      exploreBtn: 'Explore Full Story'
    },
    life: {
      tag: 'NATURAL HARMONY',
      title: 'Life in the Agrarian Opak Valley',
      subtitle: 'Alluvial rice irrigation and ancestral ecological wisdom.',
      desc: 'For centuries, Bokoharjo villagers have practiced sustainable agriculture, harnessing the Opak River. The terraced fields surrounding Banyunibo Temple are not just scenery, but an enduring food ecosystem and spiritual thanksgiving ritual.'
    },
    cultureToday: {
      tag: 'INTANGIBLE HERITAGE',
      title: 'Living Traditions Today',
      subtitle: 'Rituals, crafts, and arts nurtured by local villagers.',
      items: [
        { title: 'Merti Dusun Harvest Ritual', category: 'Gratitude Ceremony', desc: 'A procession carrying produce mountains (Gunungan) across village paths to ancient sites in thanksgiving.' },
        { title: 'Bregada Honor Guard', category: 'Folk Court Guard', desc: 'Village guards dressed in traditional court attire marching to sacred flutes and drums.' },
        { title: 'Canting Batik Crafting', category: 'Fiber Art', desc: 'Delicate application of hot wax on cotton depicting geometric reliefs carved into temple stone.' },
        { title: 'Gamelan & Macapat Recitals', category: 'Music & Poetry', desc: 'Bronze gong harmonies and ancient Javanese poetic recitations under wooden village pendopos.' }
      ]
    },
    planning: {
      tag: 'VISITOR GUIDELINES',
      title: 'Preparing a Mindful Visit',
      subtitle: 'Practical etiquette for pilgrims and historical appreciators.',
      prepTitle: 'Things to Prepare',
      prepItems: [
        'Wear comfortable, non-abrasive footwear for walking over ancient stone courtyards.',
        'Bring a refillable water bottle to help maintain a plastic-free heritage environment.',
        'Wear modest attire respecting the sacred nature of ancient ancestral grounds.',
        'Bring a wide-brim hat or sun protection for mid-day exploration.'
      ],
      routeTitle: 'Getting Here',
      routeDesc: 'Located 16–18 km east of central Yogyakarta. Easily reachable in 30–45 minutes via private car, taxi, or Trans Jogja bus (Prambanan Corridor).',
      timeTitle: 'Optimal Hours',
      timeItems: [
        'Morning (07:30 – 10:00 AM): Cool valley mist at Banyunibo and crisp light.',
        'Late Afternoon (15:30 – 18:00 PM): Sunset golden hour from Ratu Boko Plateau.'
      ],
      ticketTitle: 'Etiquette & Conservation Rules',
      ticketDesc: 'All sites are protected under Cultural Heritage Conservation boards. Climbing fragile reliefs, smoking, or littering is strictly prohibited.'
    },
    map: {
      tag: 'VILLAGE CARTOGRAPHY',
      title: 'Bokoharjo Heritage Map',
      subtitle: 'Navigating the three principal temples, rice paddies, and the Opak River.',
      desc: 'Interactively explore the cultural landscape, village boundary, Opak River flow, and three principal temples.',
      controls: {
        allSites: 'All Heritage Sites',
        layers: 'Map Layers',
        resetView: 'Reset View',
        locate: 'Center Bokoharjo',
        satellite: 'Satellite',
        vector: 'Vector'
      },
      layersModal: {
        title: 'Map Layer Controls',
        sites: 'Heritage Sites (3 Temples)',
        boundary: 'Bokoharjo Village Boundary',
        river: 'Opak River Flow',
        roads: 'Main Village Roads',
        terrain: 'Satellite / Terrain Base'
      },
      opakTooltip: 'The Opak River is a fundamental geographical feature shaping the cultural landscape and settlement of Bokoharjo since the Ancient Mataram Kingdom.',
      galleryProvider: {
        officialGoogle: 'Official Google Places API Photos',
        curatedArchive: 'Verified Cultural Heritage Documentation',
        noPhotos: 'No photographs available',
        apiKeyInput: 'Enter a Google Maps API key for live photos (optional)'
      },
      panel: {
        history: 'History & Origin',
        architecture: 'Architectural Features',
        significance: 'Cultural Significance',
        didYouKnow: 'Did You Know?',
        timeline: 'Historical Timeline',
        visitInfo: 'Visiting Information',
        openingHours: 'Opening Hours',
        flyToSite: 'Center Camera',
        closePanel: 'Close Panel',
        officialSite: 'Official Website'
      }
    },
    gallery: {
      tag: 'VISUAL ARCHIVE',
      title: 'Landscape & Community Gallery',
      subtitle: 'Documenting village rhythms, stone masonry, and natural serenity.'
    },
    faq: {
      tag: 'ETIQUETTE & FAQ',
      title: 'Visitor Etiquette & Guidance',
      items: [
        { q: 'Are all three temples located close to each other?', a: 'All three are within Bokoharjo Village borders, though in distinct topographies: Ratu Boko on the plateau, Prambanan on the northern plain, and Banyunibo in the southern valley.' },
        { q: 'What is the correct conduct near ancient temple stone?', a: 'Visitors must refrain from touching delicate reliefs, climbing unapproved stone structures, and maintaining quiet reverence.' },
        { q: 'Are local village guides available?', a: 'Yes, local guides from Bokoharjo’s tourism group provide authentic historical storytelling.' }
      ]
    },
    guidebook: {
      button: 'Guidebook (PDF)',
      title: 'Download Guidebook',
      hint: 'Choose which language PDF to download.',
      downloadLabel: 'Download PDF'
    },
    atlas: {
      title: 'ANCIENT MATARAM GEOGRAPHIC ATLAS',
      period: '8th–10th C. CE',
      river: 'OPAK RIVER (KALI OPAK)',
      hills: 'THOUSAND HILLS RANGE',
      hillsSub: '(Karst Hills & Plateau)',
      valley: 'MERAPI ALLUVIAL VALLEY',
      valleySub: 'Fertile Ancient Agricultural Plain',
      boundary: 'BOKOHARJO VILLAGE BOUNDARY',
      legendRiver: 'Opak River',
      legendHills: 'Thousand Hills',
      legendTemples: 'Principal Temple Sites',
      note: '*Schematic geological & cultural atlas of Bokoharjo',
      badgeTitle: 'Mataram Valley',
      badgeDynasty: 'Sanjaya & Syailendra Dynasties',
      badgeDesc: 'Spiritual corridor between volcanic slopes & karst plateau (750 - 929 CE)',
      prambananName: 'Prambanan Temple',
      prambananMeta: '105m ASL • Siwagrha',
      ratuBokoName: 'Ratu Boko Plateau',
      ratuBokoMeta: '196m ASL • Royal Retreat',
      banyuniboName: 'Banyunibo Temple',
      banyuniboMeta: '120m ASL • Buddhist Stupa'
    },
    footer: {
      attributionTitle: 'Designed & Developed by',
      attributionMain: 'KKN-PPM Universitas Gadjah Mada • Period 2 • 2026',
      attributionDesc: 'This website was created as part of the community service program to support the preservation, promotion, and digital documentation of Bokoharjo’s cultural heritage.',
      ugmTagline: 'Locally Rooted, Globally Respected • UGM for Indonesia',
      quickNav: 'Documentation Links',
      contact: 'Village Secretariat',
      officeAddress: 'Bokoharjo Village Office, Jl. Ratu Boko No.1, Prambanan, Sleman, D.I. Yogyakarta 55571',
      rights: '© 2026 Bokoharjo Village Government & KKN-PPM UGM. All rights reserved.'
    }
  },
  ja: {
    langName: '日本語',
    flag: '🇯🇵',
    code: 'JP',
    nav: {
      kingdom: '古代王国',
      timeline: '歴史年表',
      temples: '三大寺院',
      life: '農村の暮らし',
      culture: '現代の文化',
      visit: '参観案内',
      map: '遺産マップ',
      gallery: 'ギャラリー'
    },
    loader: {
      manuscript: 'ボコハルジョ古代ロンタル写本',
      subtitle: '古マタラム王国の記録をひもとく...',
      status: '考古学資料・歴史文書の読み込み中'
    },
    hero: {
      tag: '文化遺産保護区 • ボコハルジョ村（プランバナン）',
      titleLine1: 'ボコハルジョ',
      titleLine2: '古代文明が今も息づく地',
      subtitle: '古マタラム王国の歴史的記憶、三大寺院遺跡の運命、そして受け継がれる人々の営みを記録したデジタルミュージアム。',
      btnExplore: '遺産を探訪する',
      btnVisit: '参観案内を見る',
      watermark: 'Designed by KKN-PPM UGM Period 2 • 2026'
    },
    kingdom: {
      tag: 'オパック川流域の文明',
      title: 'グヌン・スウ山脈の麓に栄えた古代王国',
      subtitle: '二つの王朝、ヒンドゥー・仏教の調和、そして豊かな火山性風土。',
      p1: 'ボコハルジョ村の領域は、オパック川の豊かな沖積平野からグヌン・スウ山脈の北麓へと広がっています。8世紀から10世紀にかけて、この地はヒンドゥー教シヴァ派のサンジャヤ王朝と大乗仏教のシャイレーンドラ王朝が統治した古マタラム王国の中心地でした。',
      p2: '両文化は孤立することなく、壮大な石造寺院に象徴される精神的調和を育みました。ボコハルジョは単なる集落ではなく、高台の宮殿と平野の聖域を結ぶ王家の神聖な回廊でした。',
      quote: 'ムラピ山の火山岩とグヌン・スウの石灰岩層は、ボコハルジョの先祖が誇る建築の叡智と精神的平穏を今に伝えています。'
    },
    timeline: {
      tag: '歴史の足跡',
      title: 'ボコハルジョ文明の歴史年表',
      subtitle: '8世紀の王宮創設から現代に受け継がれる生きた文化遺産まで。',
      events: [
        { year: '778年', title: 'ラートゥ・ボコ宮殿の建立', desc: 'アバヤギリ・ヴィハーラ碑文に記録された高台の瞑想所。後に城塞宮殿へと発展。' },
        { year: '850年', title: 'プランバナン寺院の全盛期', desc: 'ラカイ・ピカタン王がシヴァグラ（プランバナン主堂）を建立。中央ジャワ美術の金字塔。' },
        { year: '9世紀', title: 'バニュニボ寺院の建立', desc: '五穀豊穣と宇宙の安寧を祈願して農村の谷間に建てられた静かな仏教寺院。' },
        { year: '929年', title: '遷都と自然による保護', desc: 'ムラピ山の噴火と政治的変動により王都が東ジャワへ移動。石造寺院は自然に守られて眠りにつく。' },
        { year: '2026年', title: 'ボコハルジョ村の生きた遺産', desc: '村人たちは伝統のメルティ・ドゥスン祭を守り続け、現代において三大寺院と共に暮らす。' }
      ]
    },
    templesSection: {
      tag: '主要遺産',
      title: 'ボコハルジョ村の三大寺院遺跡',
      subtitle: '行政的・歴史的にボコハルジョ村内に位置する三つの象徴的遺跡。',
      exploreBtn: '詳細な解説を読む'
    },
    life: {
      tag: '自然との調和',
      title: 'オパック川流域の農村の暮らし',
      subtitle: '水田かんがいと先人から受け継ぐ生態学的知恵。',
      desc: '何世紀にもわたり、ボコハルジョの村人たちはオパック川の恵みを利用して持続可能な農業を営んできました。バニュニボ寺院を囲む棚田は単なる風景ではなく、食の循環と感謝の祈りが融合したエコシステムです。'
    },
    cultureToday: {
      tag: '無形文化遺産',
      title: '村の日常に息づく伝統',
      subtitle: '住民によって大切に守られている儀礼・工芸・芸能。',
      items: [
        { title: 'メルティ・ドゥスン収穫祭', category: '収穫感謝儀礼', desc: '農産物を積み上げた神輿（グヌンガン）を担ぎ、遺跡を巡って大地の恵みに感謝する祭り。' },
        { title: 'ブレガダ伝統護衛隊', category: '伝統儀仗隊', desc: '宮廷兵士の装束を纏い、横笛と太鼓の聖なるリズムに合わせて行進する村の護衛隊。' },
        { title: '手描きバティック（チャンティン）', category: '伝統工芸', desc: '寺院レリーフの幾何学文様をモチーフに、金属ペンで熱したロウを布に描く繊細な技法。' },
        { title: 'ガムラン演奏とマチャパット詩詠唱', category: '音楽と詩歌', desc: '満月の夜、村の東屋（ペンドポ）で響き渡る青銅打楽器と古代詩の詠唱。' }
      ]
    },
    planning: {
      tag: '参観案内',
      title: '文化探訪のための準備とマナー',
      subtitle: '歴史を尊重する参拝者のための実用的な案内。',
      prepTitle: '事前準備',
      prepItems: [
        '石造の境内を歩くため、底の柔らかい歩きやすい靴をご着用ください。',
        '環境保護のため、マイボトル（水筒）のご持参にご協力ください。',
        '神聖な遺蹟に対する敬意を表し、露出の少ない服装をお願いいたします。',
        '日中の散策には帽子や日よけ用品をご用意ください。'
      ],
      routeTitle: '交通アクセス',
      routeDesc: 'ジョグジャカルタ中心部から東へ16〜18km。車、タクシー、トランス・ジョグジャ（バス）で約30〜45分。',
      timeTitle: '推奨見学時間',
      timeItems: [
        '午前（07:30〜10:00）：バニュニボの谷を満たす朝霧と澄んだ光。',
        '夕刻（15:30〜18:00）：ラートゥ・ボコ高台から望む黄昏時の絶景。'
      ],
      ticketTitle: '拝観マナーと規定',
      ticketDesc: 'すべての遺跡は文化遺産保護局の管理下にあります。レリーフへの登頂、喫煙、ポイ捨ては厳禁です。'
    },
    map: {
      tag: '村の地理地図',
      title: 'ボコハルジョ文化遺産マップ',
      subtitle: '三大寺院、水田地帯、オパック川の位置関係を表示。',
      desc: 'ボコハルジョ村の文化景観、境界線、オパック川の流れ、三大寺院の位置関係をインタラクティブに探訪。',
      controls: {
        allSites: 'すべての文化遺産',
        layers: 'マップレイヤー',
        resetView: '表示リセット',
        locate: '中心位置',
        satellite: '衛星写真',
        vector: 'ベクター'
      },
      layersModal: {
        title: 'レイヤー設定',
        sites: '文化遺産（三大寺院）',
        boundary: 'ボコハルジョ村境界線',
        river: 'オパック川の流れ',
        roads: '主要道路',
        terrain: '衛星画像・地形'
      },
      opakTooltip: 'オパック川は、古マタラム王国時代からボコハルジョ村の文化景観と集落の発展を育んできた重要な地理的要素です。',
      galleryProvider: {
        officialGoogle: 'Google Places API 公式写真',
        curatedArchive: '検証済み文化遺産の記録写真',
        noPhotos: '写真はありません',
        apiKeyInput: 'ライブ写真用のGoogle Maps APIキー（任意）'
      },
      panel: {
        history: '歴史と由来',
        architecture: '建築の特徴',
        significance: '文化的意義',
        didYouKnow: 'ご存知ですか？',
        timeline: '歴史年表',
        visitInfo: '参観情報',
        openingHours: '開園時間',
        flyToSite: 'カメラ移動',
        closePanel: 'パネルを閉じる',
        officialSite: '公式サイト'
      }
    },
    gallery: {
      tag: '写真アーカイブ',
      title: '風景と人々のギャラリー',
      subtitle: '村の日常、石造建築、自然の静寂を記録した写真集。'
    },
    faq: {
      tag: 'マナーと質問',
      title: '参観マナーよくある質問',
      items: [
        { q: '三大寺院は近い場所にありますか？', a: 'すべてボコハルジョ村内に位置していますが、地形が異なります。ラートゥ・ボコは高台、プランバナンは北側平野、バニュニボは南側の谷間にあります。' },
        { q: '遺跡を見学する際の注意点は何ですか？', a: '繊細な石彫レリーフへの接触や落書きは禁止されています。神聖な場所として静かにご見学ください。' },
        { q: '村のガイドを頼むことはできますか？', a: 'はい、ボコハルジョ観光グループ（Pokdarwis）の地元ガイドが歴史の物語をご案内します。' }
      ]
    },
    guidebook: {
      button: 'ガイドブック（PDF）',
      title: 'ガイドブックをダウンロード',
      hint: 'ダウンロードする言語を選択してください。',
      downloadLabel: 'PDFをダウンロード'
    },
    atlas: {
      title: '古マタラム歴史地理アトラス',
      period: '8～10世紀',
      river: 'オパック川（KALI OPAK）',
      hills: 'グヌン・スウ山脈',
      hillsSub: '(カルスト丘陵・台地)',
      valley: 'ムラピ沖積平野',
      valleySub: '古代の豊かな農耕地帯',
      boundary: 'ボコハルジョ村境界',
      legendRiver: 'オパック川',
      legendHills: 'グヌン・スウ山脈',
      legendTemples: '三大寺院遺跡',
      note: '*ボコハルジョ村の地質・文化遺産概略図',
      badgeTitle: 'マタラムの谷',
      badgeDynasty: 'サンジャヤ・シャイレーンドラ王朝',
      badgeDesc: '火山麓と石灰岩台地を結ぶ神聖なる回廊（750 - 929年）',
      prambananName: 'プランバナン寺院',
      prambananMeta: '標高105m • シヴァグラ',
      ratuBokoName: 'ラートゥ・ボコ宮殿',
      ratuBokoMeta: '標高196m • 瞑想所',
      banyuniboName: 'バニュニボ寺院',
      banyuniboMeta: '標高120m • 仏塔'
    },
    footer: {
      attributionTitle: '企画・制作・開発',
      attributionMain: 'ガジャ・マダ大学（UGM）地域奉仕活動 KKN-PPM 2026年第2期',
      attributionDesc: '本デジタルミュージアムは、ボコハルジョ村の文化遺産の保存・デジタル記録・広報を支援するため、UGMの社会貢献プログラム（KKN-PPM）の一環として制作されました。',
      ugmTagline: '地域に根ざし、世界に貢献する • UGM for Indonesia',
      quickNav: 'クイックリンク',
      contact: '村役場窓口',
      officeAddress: 'ボコハルジョ村役場, Jl. Ratu Boko No.1, Prambanan, Sleman, Yogyakarta 55571',
      rights: '© 2026 ボコハルジョ村役場 & ガジャ・マダ大学 KKN-PPM. All rights reserved.'
    }
  }
};