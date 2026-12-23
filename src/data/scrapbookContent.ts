export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  objectPosition?: string; // Opsional, misal 'center top' kalau ada wajah yang kepotong
}

export interface DateMemory {
  id: string;
  date: string;
  title: string;
  highlights: string[];
  note: string;
  media: MediaItem[];
}

export type CityId = 'jakarta' | 'bandung' | 'jogja';

export interface CityData {
  id: CityId;
  name: string;
  badge: string;
  pinX: number; // Posisi X di SVG Peta Jawa (viewBox 0 0 600 220)
  pinY: number; // Posisi Y di SVG Peta Jawa
  labelOffset: { x: number; y: number };
  color: string;
  dates: DateMemory[];
}

export interface JopawPolaroid {
  id: number;
  src: string;
  caption: string;
  rotation: number;
  tapeColor: 'pink' | 'mint' | 'yellow' | 'lavender';
}

export const SCRAPBOOK_DATA = {
  gate: {
    title: 'Buku Rahasia 🔒',
    question: 'Siapa ya ini?',
    answer: 'jopaw', // Sesuaikan jawaban kalian
    hint: 'nama panggilan kamu dari aku sampe sekarang loh (pake w)',
    wrongMessages: [
      'Eits, masa salah sih? 🤨',
      'bjirr, masa salah terus...',
      'yauda tuh klik bantuan 😝',
    ],
  },

  // Foto-foto pembuka / polaroid candid dari folder public/photos/jopaw/
  jopawGallery: [
    {
      id: 1,
      src: '/photos/jopaw/jopaw1.jpeg',
      caption: 'Ini capa yhh?? 🌸',
      rotation: -3,
      tapeColor: 'pink',
    },
    {
      id: 2,
      src: '/photos/jopaw/jopaw2.jpeg',
      caption: 'gemasnyoo anjoyy-!!',
      rotation: 2,
      tapeColor: 'yellow',
    },
    {
      id: 3,
      src: '/photos/jopaw/jopaw3.jpeg',
      caption: 'Always my favorite view',
      rotation: -2,
      tapeColor: 'mint',
    },
    {
      id: 4,
      src: '/photos/jopaw/jopaw4.jpeg',
      caption: 'manyun dikit, cekrek ✨',
      rotation: 3,
      tapeColor: 'lavender',
    },
    {
      id: 5,
      src: '/photos/jopaw/jopaw5.jpeg',
      caption: 'Cutie alert! 💕',
      rotation: -3,
      tapeColor: 'pink',
    },
    {
      id: 6,
      src: '/photos/jopaw/jopaw6.jpeg',
      caption: 'hai ukhti',
      rotation: 2,
      tapeColor: 'mint',
    },
    {
      id: 7,
      src: '/photos/jopaw/jopaw7.jpeg',
      caption: 'lagi sakit tetep gemas',
      rotation: -2,
      tapeColor: 'yellow',
    },
    {
      id: 8,
      src: '/photos/jopaw/jopaw8.JPEG',
      caption: 'pink dan jopa adalah combo maut',
      rotation: 3,
      tapeColor: 'lavender',
    },
    {
      id: 9,
      src: '/photos/jopaw/jopaw9.jpeg',
      caption: 'Jopaw',
      rotation: -1,
      tapeColor: 'pink',
    },
  ] as JopawPolaroid[],

  // Data Peta Pulau Jawa (3 Kota, 8 Momen)
  cities: [
    {
      id: 'jakarta',
      name: 'Jakarta',
      badge: '1 Trip',
      pinX: 112,
      pinY: 72,
      labelOffset: { x: 0, y: -18 },
      color: '#FB6F92',
      dates: [
        {
          id: 'jkt-feb-2025',
          date: 'Feb 2025',
          title: 'Jakarta Trip & Meet Mama',
          highlights: [
            'Little walk in Monas and Istiqlal',
            'Kuliner di Blok M',
            'Meet mama kamu',
          ],
          note: 'Ngantuk banget sih jujur, tapi kebayar sama seru nya jalan jalan di jakarta sama kamu, bisa ngobrol langsung sama mama dan nenek juga walaupun sebentar.',
          media: [
            { id: 'jkt-1', type: 'image', src: '/photos/JAKARTA/JKT-1.JPEG' },
            { id: 'jkt-2', type: 'image', src: '/photos/JAKARTA/JKT-2.JPEG' },
            { id: 'jkt-3', type: 'image', src: '/photos/JAKARTA/JKT-3.JPEG' },
            { id: 'jkt-4', type: 'image', src: '/photos/JAKARTA/JKT-4.JPEG' },
          ],
        },
      ],
    },
    {
      id: 'bandung',
      name: 'Bandung',
      badge: '2 Trips',
      pinX: 162,
      pinY: 108,
      labelOffset: { x: 0, y: 24 },
      color: '#FF8FAB',
      dates: [
        {
          id: 'bdg-jan-2024',
          date: 'Jan 2024',
          title: 'First Time in Bandung',
          highlights: [
            'Jalan-jalan ke Baksil',
            'Makan Sambal Bakar di Dipatiukur',
            'First time cuddle',
            'Our first photobooth',
          ],
          note: 'first time kamu ke bandung gimana rasanya? seru sih walaupun ga ke tempat tempat yang seru.',
          media: [
            { id: 'bdg-24-1', type: 'image', src: '/photos/BANDUNG/2024/bandung-20241.jpg' },
            { id: 'bdg-24-2', type: 'image', src: '/photos/BANDUNG/2024/bandung-20242.jpg' },
            { id: 'bdg-24-v1', type: 'video', src: '/photos/BANDUNG/2024/bandung-2024.mp4' },
            { id: 'bdg-24-v2', type: 'video', src: '/photos/BANDUNG/2024/bandung-20242.mp4' },
          ],
        },
        {
          id: 'bdg-aug-2025',
          date: 'Aug 2025',
          title: 'Graduation Day & Hujan-hujanan',
          highlights: [
            'Kamu dateng ke wisuda',
            'Kehujanan karena ga prepare jas hujan',
            'Ngopi di Bajawa',
          ],
          note: 'tengkyu ya udah dateng ke wisudaku, trus nungguin temen temen aku sampe maghrib sampe kita kehujanan. ga banyak momen sih tapi tetep aku inget.',
          media: [
            { id: 'bdg-w1', type: 'image', src: '/photos/BANDUNG/WISUDA/wisuda1.JPEG' },
            { id: 'bdg-w2', type: 'image', src: '/photos/BANDUNG/WISUDA/wisuda2.JPEG' },
          ],
        },
      ],
    },
    {
      id: 'jogja',
      name: 'Yogyakarta',
      badge: '5 Trips',
      pinX: 318,
      pinY: 138,
      labelOffset: { x: 0, y: 24 },
      color: '#F48FB1',
      dates: [
        {
          id: 'jogja-may-2023',
          date: 'May 2023',
          title: 'Our First Meet',
          highlights: [
            'Jalan-jalan Malioboro',
            'Ngopi di JNM Bloc',
            'First kiss and sunset di Pantai Goa Cemara',
          ],
          note: 'deg-degan, dan ga naruh ekspektasi apapun. tapi ini titik awal perjalanan kitaa. canggung banget tapi momen di pantai memorable banget sih.',
          media: [
            { id: 'jg-fm-1', type: 'image', src: '/photos/JOGJA/FIRST-MEET/first-meet-pantai3.jpeg' },
            { id: 'jg-fm-2', type: 'image', src: '/photos/JOGJA/FIRST-MEET/first-meet-pantai2.jpg' },
            { id: 'jg-fm-3', type: 'image', src: '/photos/JOGJA/FIRST-MEET/first-meet-pantai1.jpg' },
          ],
        },
        {
          id: 'jogja-aug-2023',
          date: 'Aug 2023',
          title: 'Quick Escape (Kunjungan Industri)',
          highlights: [
            'Not many moments, lagi kunjungan industri',
            'Jalan-jalan dari sore sampai malam',
          ],
          note: 'Waktunya sebentar banget dan nggak banyak foto, tapi rasanya tetep seneng bisa ketemu dan makan di angkringan walau cuma dari sore sampai malam.',
          media: [], // Karena belum ada file foto khusus di folder ini, UI bakal nampilin kartu catatan manis
        },
        {
          id: 'jogja-oct-2025',
          date: 'Oct 2025',
          title: 'Kulineran, Karaoke & Grill',
          highlights: [
            'Mostly kulineran and ngopi',
            'Karaokee!!!',
            'Grill di Takopokki',
            'Jalan-jalan ke JCM',
          ],
          note: 'energi full banget di trip ini! dari nyanyi lepas sampai kenyang grill bareng.',
          media: [
            { id: 'jg-oct-v1', type: 'video', src: '/photos/JOGJA/OKT 2025/IMG_6265.MP4' },
            { id: 'jg-oct-1', type: 'image', src: '/photos/JOGJA/OKT 2025/IMG_6277.JPEG' },
            { id: 'jg-oct-2', type: 'image', src: '/photos/JOGJA/OKT 2025/IMG_6293.JPEG' },
            { id: 'jg-oct-3', type: 'image', src: '/photos/JOGJA/OKT 2025/IMG_6321.JPEG' },
            { id: 'jg-oct-4', type: 'image', src: '/photos/JOGJA/OKT 2025/IMG_6355.JPEG' },
          ],
        },
        {
          id: 'jogja-feb-2026',
          date: 'Feb 2026',
          title: 'PS Date & Deep Talk',
          highlights: [
            'Mostly ngopi and kulineran',
            'PS date',
            'Deeptalk',
          ],
          note: 'Seru-seruan main It Takes Two ga sih? dilanjut deeptalk yang ga habis habis topiknya.',
          media: [
            { id: 'jg-feb-1', type: 'image', src: '/photos/JOGJA/FEB 2026/IMG_7601.JPEG' },
            { id: 'jg-feb-2', type: 'image', src: '/photos/JOGJA/FEB 2026/IMG_7625.JPEG' },
            { id: 'jg-feb-v1', type: 'video', src: '/photos/JOGJA/FEB 2026/IMG_7594.MP4' },
            { id: 'jg-feb-v2', type: 'video', src: '/photos/JOGJA/FEB 2026/VID1.MP4' },
          ],
        },
        {
          id: 'jogja-aug-2026',
          date: 'Aug 2026',
          title: 'Different Feeling, Same Comfort',
          highlights: [
            'The feeling is different, but the moment still same',
            'Deeptalk a lot',
            'Hang out and coffee is a must',
          ],
          note: 'situasinya emang lagi gak baik baik aja, tapi momen dan energi pas kita lagi barengan tetep sama banget.',
          media: [
            { id: 'jg-aug-1', type: 'image', src: '/photos/JOGJA/AUG 26/IMG_1326.JPEG' },
            { id: 'jg-aug-2', type: 'image', src: '/photos/JOGJA/AUG 26/IMG_1337.JPEG' },
            { id: 'jg-aug-3', type: 'image', src: '/photos/JOGJA/AUG 26/IMG_1396.JPEG' },
            { id: 'jg-aug-4', type: 'image', src: '/photos/JOGJA/AUG 26/IMG_1435.JPEG' },
            { id: 'jg-aug-5', type: 'image', src: '/photos/JOGJA/AUG 26/IMG_3241.JPEG' },
          ],
        },
      ],
    },
  ] as CityData[],

  quizzes: [
    {
      id: 1,
      question: 'Apa nama pantai yang kita datengin pas first meet?',
      options: [
        { text: 'Pantai Goa Cemara', reaction: 'Anjay bener euyyy!!!' },
        { text: 'Pantai Kuta Bali', reaction: 'Astaghfirullah, sama siapa kesana hayoh' },
      ],
    },
    {
      id: 2,
      question: 'Capa yang paling posesif?',
      options: [
        { text: 'Jopjop', reaction: 'Iyalaahk jelas kamuu' },
        { text: 'Aganeja', reaction: 'Jir masa gweh, tapi gapapa deh lanjoot!!' },
      ],
    },
  ],
  letter: {
    greeting: 'Hai jopaw,',
    paragraphs: [
      'Makasih ya masih mau berurusan lagi sama aku. Kemarin-kemarin jadi pelajaran berharga banget buat kita berdua.',
      'Nggak perlu terburu-buru buat kembaliin semuanya kaya dulu lagi, aku cuma pengen kita jalanin hari-hari ke depan dengan lebih sabar, lebih jujur, saling commit satu sama lain, dan tetap seru kayak dulu.',
    ],
    closing: 'Selamat datang kembali jopaa 🌸',
    stickyNotes: [
      { id: 1, color: 'yellow', text: 'Jangan begadang terus yaa!' },
      { id: 2, color: 'mint', text: 'Wajib explore jogjes sama gwehh ✨' },
    ],
  },
  ending: {
    question: 'Jadi, siap mulai hubungan lagi?',
    ticketTitle: 'OFFICIAL COMEBACK TICKET',
    ticketSubtitle: 'Berlaku selama lama nya yaa - No Refund & No Kabur-kaburan',
  },
};
