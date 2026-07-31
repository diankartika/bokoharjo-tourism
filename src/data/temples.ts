// The three temple monuments — deep-dive content for the modal and map pins.
import type { Temple } from '../types';

export const THREE_TEMPLES: Temple[] = [
  {
    id: 'prambanan',
    name: { id: 'Candi Prambanan (Siwagrha)', en: 'Prambanan Temple Complex (Siwagrha)', ja: 'プランバナン寺院群（シヴァグラ）' },
    period: 'Abad ke-9 Masehi (~850 M)',
    dynasty: 'Wangsa Sanjaya (Rakai Pikatan)',
    type: 'Kompleks Candi Hindu Siwa Terbesar',
    heroImage: '/images/temples/prambanan.jpg',
    imageCredit: 'Dokumentasi Tim KKN-PPM UGM 2026',
    coord: { top: '22%', left: '32%' },
    lat: -7.7520,
    lng: 110.4914,
    elevation: '105m mdpl',
    googlePlaceId: 'ChIJ0VnY2-Naei4RLVqVJTug5xk',
    unescoStatus: 'UNESCO World Heritage Site No. 642 (1991)',
    officialUrl: 'https://prambanan.injourneydestination.id/',
    shortDesc: {
      id: 'Mahakarya arsitektur batu bertaraf dunia dengan menara Siwa setinggi 47 meter yang menjulang di utara Kalurahan Bokoharjo.',
      en: 'A world-heritage masterwork of stone architecture with a 47-meter central Shiva spire soaring above northern Bokoharjo.',
      ja: 'ボコハルジョ村北部にそびえる高さ47メートルのシヴァ主堂を誇る、世界遺産のヒンドゥー石造寺院群。'
    },
    history: {
      id: 'Diresmikan melalui Prasasti Siwagrha bertanggal 778 Saka (856 M). Dibuat sebagai tandingan kemegahan Borobudur sekaligus simbol kembalinya kejayaan Wangsa Sanjaya di Jawa Tengah. Struktur utamanya didedikasikan untuk Trimurti: Brahma, Wisnu, dan Siwa.',
      en: 'Inaugurated via the Siwagrha Inscription in 856 CE. Built by Rakai Pikatan to mark the peak of the Sanjaya Dynasty. The primary courtyard is dedicated to the Hindu Trimurti: Brahma, Vishnu, and Shiva.',
      ja: '856年のシヴァグラ碑文によって記録されたヒンドゥー教大寺院。サンジャヤ王朝のラカイ・ピカタン王によって建立され、ブラフマー、ヴィシュヌ、シヴァの三大神を祀ります。'
    },
    architecture: {
      id: 'Mengadopsi pola mandala Hindu Vastu Purusha. Terdiri dari 3 zona: Nistani Mandala (luar), Madya Mandala (224 Candi Perwara), dan Utama Mandala (6 candi utama & 8 candi kelir). Mahkota candi berbentuk Ratna.',
      en: 'Employs the Hindu Vastu Purusha mandala geometry. Divided into three concentric zones containing 224 auxiliary temples surrounding six towering principal sanctuaries topped with Ratna crowns.',
      ja: 'ヒンドゥー教のヴァーストゥ・プルシャ・マンダラ幾何学構造に基づき、224の小お堂に囲まれた中央の6基の主堂が聳え立ちます。'
    },
    culturalSignificance: {
      id: 'Relief di dinding dalam memahat epik Ramayana dan Krishnayana secara rinci. Menjadi simbol toleransi dan keagungan seni pahat batu vulkanik abad ke-9.',
      en: 'The inner balustrades detail the narrative bas-reliefs of the Ramayana and Krishnayana epics, showcasing Central Javanese stone artistry.',
      ja: '回廊の壁面にはラーマーヤナ叙事詩の見事なレリーフが刻まれており、9世紀のジャワ石造彫刻の最高峰と称えられます。'
    },
    didYouKnow: {
      id: 'Kompleks Prambanan memiliki 240 bangunan candi yang tersusun dalam pola simetris mandala Vastu Purusha.',
      en: 'The Prambanan complex comprises 240 individual temple structures in a perfectly symmetrical mandala layout.',
      ja: 'プランバナン複合体には対称的に配置された240の寺院構造があります。'
    },
    timeline: [
      { year: '856 M', event: { id: 'Peresmian Candi Siwagrha melalui Prasasti Siwagrha.', en: 'Inauguration of Siwagrha Temple via the Siwagrha Inscription.', ja: 'シヴァグラ碑文による寺院の落成。' } },
      { year: '1733 M', event: { id: 'Penemuan kembali situs oleh peneliti kolonial Belanda.', en: 'Rediscovery of the site by Dutch colonial-era researchers.', ja: 'オランダ植民地時代の研究者による再発見。' } },
      { year: '1991 M', event: { id: 'Penetapan sebagai Situs Warisan Dunia UNESCO.', en: 'Inscription as a UNESCO World Heritage Site.', ja: 'ユネスコ世界遺産への登録。' } }
    ],
    visitInfo: {
      hours: '06.30 - 17.00 WIB',
      tips: {
        id: 'Disarankan datang pagi hari untuk menghindari terik dan menikmati keheningan situs.',
        en: 'Visit in the morning to avoid the heat and enjoy the site in relative quiet.',
        ja: '日中の暑さを避け静けさを楽しむため、午前中の訪問がおすすめです。'
      }
    },
    facts: [
      'Menara Candi Siwa setinggi 47 meter lebih tinggi daripada Candi Borobudur.',
      'Terletak persis di tepi Sungai Opak yang membelah Kalurahan Bokoharjo.',
      'Tercatat resmi dalam daftar Warisan Dunia UNESCO sejak tahun 1991.'
    ]
  },
  {
    id: 'ratu-boko',
    name: { id: 'Situs Keraton Ratu Boko', en: 'Ratu Boko Royal Plateau Complex', ja: 'ラートゥ・ボコ宮殿遺跡' },
    period: 'Abad ke-8 Masehi (~778 M)',
    dynasty: 'Wangsa Syailendra & Sanjaya',
    type: 'Kompleks Keraton & Vihara Perbukitan',
    heroImage: '/images/temples/ratu-boko.jpg',
    imageCredit: 'Dokumentasi Tim KKN-PPM UGM 2026',
    coord: { top: '48%', left: '54%' },
    lat: -7.7705,
    lng: 110.4894,
    elevation: '196m mdpl',
    googlePlaceId: 'ChIJRf5U05Jaei4RW_l2RPFEPxU',
    unescoStatus: 'Cagar Budaya Nasional Terdaftar',
    officialUrl: 'https://borobudurpark.com/temple/ratu-boko/',
    shortDesc: {
      id: 'Kompleks istana bertingkat di atas Bukit Boko dengan gerbang batu paduraksa, benteng parit, dan pemandian suci.',
      en: 'A monumental fortified royal palace complex situated on the Boko Plateau, featuring monumental stone gates and sacred pools.',
      ja: 'ボコ台地上に広がる城塞宮殿遺跡。壮大な石造門、防御用の堀、聖なる沐浴池を備えた王家居住地。'
    },
    history: {
      id: 'Pertama kali disebut dalam Prasasti Abhayagiri Vihara (792 M) sebagai tempat retret spiritual Rerakryan Panangkaran. Kemudian diperkuat oleh Rakai Walaing Pu Kumbhayoni sebagai benteng pertahanan keraton.',
      en: 'First mentioned in the 792 CE Abhayagiri Vihara inscription as a spiritual retreat. Later fortified by Rakai Walaing Pu Kumbhayoni into a royal citadel with dry moats and stone walls.',
      ja: '792年のアバヤギリ・ヴィハーラ碑文に仏教の瞑想所として初出。後に城塞構造へと拡張され、王家の居住・防御拠点を兼ねました。'
    },
    architecture: {
      id: 'Memadukan punden berundak tradisi Austronesia dengan teknik batu kering Hinduisme. Memiliki Gerbang Utama Paduraksa, Pendopo Batu, Candi Pembakaran, dan Kompleks Goa Hermit.',
      en: 'Combines indigenous Austronesian stepped terraces with classical Indian stone masonry. Features grand Paduraksa stone gates, stone audience halls, and sacred bathing complexes.',
      ja: 'ジャワの伝統的な段々テラス構造とインドの石造建築技法が融合。パドゥラクサ門、石造東屋、火葬壇などの遺構が残ります。'
    },
    culturalSignificance: {
      id: 'Menjadi bukti langka mengenai arsitektur pemukiman dan tempat tinggal raja, berbeda dari mayoritas situs yang murni berupa tempat ibadah.',
      en: 'Provides rare, irreplaceable evidence of secular royal domestic architecture in ancient Java, distinct from pure temple monuments.',
      ja: '純粋な宗教寺院とは異なり、古代ジャワの王宮生活と居住建築の姿を今に伝える極めて貴重な遺跡。'
    },
    didYouKnow: {
      id: 'Ratu Boko berfungsi sebagai kediaman raja dan tempat retret meditasi perbukitan, bukan sekadar tempat pemujaan ritual.',
      en: 'Ratu Boko served as a hilltop royal residence and meditation retreat rather than a standard ritual temple.',
      ja: 'ラートゥ・ボコは一般的な寺院ではなく、王宮および高台の瞑想所でした。'
    },
    timeline: [
      { year: '792 M', event: { id: 'Disebut dalam Prasasti Abhayagiri Vihara.', en: 'First mentioned in the Abhayagiri Vihara Inscription.', ja: 'アバヤギリ・ヴィハーラ碑文に記録される。' } },
      { year: '856 M', event: { id: 'Diperkuat oleh Rakai Walaing Pu Kumbhayoni menjadi benteng keraton.', en: 'Fortified into a royal citadel by Rakai Walaing Pu Kumbhayoni.', ja: 'ラカイ・ワライン・プ・クンバヨニによって城塞化される。' } },
      { year: 'Abad ke-18/19 M', event: { id: 'Penemuan kembali situs oleh peneliti kolonial (tanggal pasti masih diperdebatkan).', en: 'Rediscovery of the site by colonial-era researchers (exact date still debated).', ja: '植民地時代の研究者による再発見（正確な年代には諸説あり）。' } }
    ],
    visitInfo: {
      hours: '07.00 - 18.00 WIB',
      tips: {
        id: 'Nikmati pemandangan matahari terbenam (golden hour) dari atas plateau perbukitan.',
        en: 'Enjoy the sunset (golden hour) view from the hilltop plateau.',
        ja: '高台のプラトーから眺める夕日（ゴールデンアワー）をお楽しみください。'
      }
    },
    facts: [
      'Berada di ketinggian 196 meter di atas permukaan laut dengan pemandangan langsung Gunung Merapi.',
      'Satu-satunya situs era Mataram Kuno yang memiliki struktur gerbang beratap stone archway (paduraksa).',
      'Pemandangan matahari terbenam (sunset) Ratu Boko diakui secara internasional.'
    ]
  },
  {
    id: 'banyunibo',
    name: { id: 'Situs Candi Banyunibo', en: 'Candi Banyunibo Sanctuary', ja: 'バニュニボ寺院遺跡' },
    period: 'Abad ke-9 Masehi',
    dynasty: 'Wangsa Syailendra',
    type: 'Candi Buddha Lembah Agraris',
    heroImage: '/images/temples/banyunibo.jpg',
    imageCredit: 'Dokumentasi Tim KKN-PPM UGM 2026',
    coord: { top: '72%', left: '68%' },
    lat: -7.7788,
    lng: 110.4955,
    elevation: '120m mdpl',
    googlePlaceId: 'ChIJidYqHZdaei4R5dkP50iXjLU',
    unescoStatus: 'Cagar Budaya Dilindungi BPCB Wilayah DIY',
    officialUrl: 'https://kebudayaan.kemdikbud.go.id/',
    shortDesc: {
      id: 'Candi Buddha tunggal tersembunyi di tengah persawahan Bokoharjo, terkenal dengan kehalusan relief Dewi Hariti.',
      en: 'An exquisite single-stupa Buddhist temple nestled in Bokoharjo’s quiet rice paddies, renowned for Hariti reliefs.',
      ja: 'ボコハルジョののどかな田園に佇む仏教寺院。豊穣の女神ハーリティの繊細なレリーフで知られる。'
    },
    history: {
      id: 'Didirikan pada abad ke-9 Masehi sebagai tempat ibadah umat Buddha Mahayana di kawasan pedesaan. Nama "Banyunibo" berasal dari bahasa Jawa yang berarti "air yang jatuh menetes".',
      en: 'Built in the 9th century as a rural Mahayana Buddhist sanctuary. The name "Banyunibo" translates from Javanese as "dripping water," referencing nearby natural springs.',
      ja: '9世紀に建立された農村の大乗仏教寺院。「バニュニボ」とはジャワ語で「滴り落ちる水」を意味します。'
    },
    architecture: {
      id: 'Memiliki struktur tunggal berdinding tebal dengan atap berbentuk stupa besar bertingkat. Relief dinding luar memuat gambaran Dewi Hariti (dewi pelindung anak dan kesuburan) dan Kuwera.',
      en: 'Features a heavy single-chambered cella topped with a massive bell stupa. Exterior reliefs portray Goddess Hariti (patron of child fertility) and Kubera.',
      ja: '中央の単一堂の上に巨大なストゥーパ屋根を戴く構造。外壁には多産と子供の守護神ハーリティ（鬼子母神）が刻まれています。'
    },
    culturalSignificance: {
      id: 'Menjadi simbol doa masyarakat agraris pedesaan Bokoharjo untuk memohon kelimpahan air, kesuburan sawah, dan keselamatan keluarga.',
      en: 'Symbolizes the spiritual connection of ancient farming communities praying for water, crop fertility, and family prosperity.',
      ja: '古代の農民たちが水の恵み、田畑の豊穣、家族の平安を祈願した農村信仰の象徴。'
    },
    didYouKnow: {
      id: 'Nama "Banyunibo" melambangkan "air yang jatuh menetes", dipercaya menjadi sumber keberkahan irigasi sawah warga sejak zaman kuno.',
      en: 'The name "Banyunibo" signifies "dripping water," believed to symbolize the blessing of irrigation for local rice fields since ancient times.',
      ja: '「バニュニボ」は「滴り落ちる水」を意味し、古くから田畑を潤す湧き水の恵みを象徴すると信じられています。'
    },
    timeline: [
      { year: 'Abad ke-9 M', event: { id: 'Pembangunan Candi Banyunibo.', en: 'Construction of Banyunibo Temple.', ja: 'バニュニボ寺院の建立。' } },
      { year: '1940 M', event: { id: 'Penemuan awal reruntuhan oleh dinas purbakala kolonial.', en: 'Initial discovery of the ruins by the colonial-era archaeological service.', ja: '植民地時代の考古局による遺跡の発見。' } },
      { year: '1978 M', event: { id: 'Pemugaran komprehensif situs selesai dilakukan.', en: 'Comprehensive restoration of the site completed.', ja: '大規模な修復作業が完了。' } }
    ],
    visitInfo: {
      hours: '07.00 - 17.00 WIB',
      tips: {
        id: 'Suasananya tenang, cocok untuk fotografi lanskap pedesaan yang lebih personal.',
        en: 'The peaceful atmosphere is ideal for more personal, rural landscape photography.',
        ja: '静かな雰囲気で、より個人的な田園風景の撮影に最適です。'
      }
    },
    facts: [
      'Dikelilingi oleh 6 candi perwara kecil yang saat ini berupa fondasi batu.',
      'Satu-satunya candi di wilayah Prambanan yang memiliki hiasan relief Dewi Hariti begitu utuh.',
      'Menjadi pusat lokasi upacara ritual merti desa dan doa bersama para petani lokal.'
    ]
  }
];