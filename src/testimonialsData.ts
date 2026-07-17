export interface Testimonial {
  id: number;
  name: string;
  username: string;
  avatarColor: string;
  stars: number;
  date: string;
  service: string;
  review: string;
  productName: string;
  badgeText: string;
  category: string;
}

const FIRST_NAMES = [
  'Ahmad', 'Muhammad', 'Rizky', 'Fauzan', 'Aditya', 'Dimas', 'Bagus', 'Budi', 'Hendra', 'Gading',
  'Kevin', 'Farhan', 'Reyhan', 'Alvin', 'Satria', 'Yudha', 'Danu', 'Akbar', 'Rafli', 'Dwi',
  'Bayu', 'Agung', 'Rio', 'Aris', 'Gilang', 'Fajar', 'Ilham', 'Tegar', 'Wahyu', 'Rian',
  'Bagas', 'Zaki', 'Fadhil', 'Haikal', 'Irfan', 'Zul', 'Roni', 'Dani', 'Arif', 'Eko',
  'Siti', 'Amanda', 'Tasya', 'Bella', 'Selly', 'Putri', 'Nabilla', 'Zahra', 'Aulia', 'Kayla',
  'Nanda', 'Dian', 'Sari', 'Indah', 'Fitri', 'Rini', 'Mega', 'Santi', 'Anisa', 'Laras',
  'Devan', 'Arya', 'Farel', 'Geraldi', 'Naufal', 'Rafi', 'Reza', 'Rian', 'Fatur', 'Hafizh'
];

const LAST_NAMES = [
  'Pratama', 'Saputra', 'Hidayat', 'Kurniawan', 'Wibowo', 'Nugroho', 'Santoso', 'Subagyo', 'Mahendra', 'Sanjaya',
  'Wijaya', 'Setiawan', 'Raharjo', 'Budiman', 'Ramadhan', 'Laksana', 'Gunawan', 'Siregar', 'Lubis', 'Nasution',
  'Ginting', 'Tarigan', 'Sitorus', 'Manurung', 'Pangaribuan', 'Pohan', 'Hasibuan', 'Simanjuntak', 'Tanjung', 'Harahap',
  'Pasaribu', 'Sinaga', 'Nainggolan', 'Sihombing', 'Siahaan', 'Manalu', 'Samosir', 'Purba', 'Gultom', 'Aminah',
  'Lestari', 'Wulandari', 'Utami', 'Rahayu', 'Sari', 'Kartika', 'Dewi', 'Putri', 'Kusuma', 'Aulia'
];

const AVATAR_GRADIENTS = [
  'from-blue-500 to-indigo-600',
  'from-cyan-500 to-blue-500',
  'from-pink-500 to-rose-500',
  'from-indigo-500 to-purple-600',
  'from-emerald-500 to-teal-600',
  'from-amber-500 to-orange-600',
  'from-violet-500 to-purple-700',
  'from-fuchsia-500 to-pink-600',
  'from-sky-400 to-blue-600'
];

const SERVICES_LIST = [
  'Joki CDID (Koin Kilat)',
  'Robux Instant (Via Login)',
  'GP DDS (Instant)',
  'Joki DDS (Koin Sim)',
  'Gamepass CDID (Kilat)'
];

const REVIEW_TEMPLATES: Record<string, string[]> = {
  'Joki CDID (Koin Kilat)': [
    'Joki koin CDID di Sientong selalu cepet. Akun aman, koin bertambah banyak dan bisa beli mobil impian. Makasih admin!',
    'Gila koin CDID saya langsung naik ratusan juta semalam, prosesnya bener-bener kilat.',
    'Udah order 3 kali joki CDID disini, pengerjaan rapih, amanah, dan terpercaya.',
    'Jokinya aman bgt, admin fast respon. Gak nyesel beli disini. Sukses terus toko entong!',
    'Top markotop! Koin CDID bertambah dlm waktu singkat. Gak usah ragu beli disini guys.',
    'Puas banget! Joki aman 100%, koin CDID langsung melimpah ruah, bisa gacha sepuasnya.',
    'Fast respond, joki cdid paling sat set dah, semalem lgsg dpt 500jt koin. Mantul!',
    'Sumpah ga bohong ini terpecaya bgt, koin langsung dikerjain ga nyampe 3 jam selesai.',
    'Amanah sekali tokonya, joki CDID aman tanpa kena ban, proses kilat abis.'
  ],
  'Robux Instant (Via Login)': [
    'Beli Robux instant disini aman banget, 2FA dimatikan langsung diproses cepat. Robux aman terbukti legal.',
    'Robux instant termurah se-Indonesia, proses kilat cuma 5 menit langsung masuk akun.',
    'Selalu puas belanja robux disini, no minus, terjamin legalitasnya.',
    'Langganan beli robux disini buat mabar roblox. Proses gampang, ramah, dan cepat masuk.',
    'Robux masuk bersih sesuai orderan, aman anti revoked. Mantap toko entong!',
    'Awalnya ragu, tapi pas dicoba robux instantnya beneran instan masuk! Bintang 5 pokoknya.',
    'Robux paling murah, pengiriman super duper cepet ga sampe semenit malahan setelah dichat.',
    'Nangis bgt nemu toko rbx semurah dan secepat ini, legal lagi bukan robux hasil carding.',
    'Recommended banget belanja robux disini, amanah, cepat, dan adminnya ganteng ramah.'
  ],
  'GP DDS (Instant)': [
    'Gamepassnya murah banget daripada beli pake robux biasa. Langsung dikasih link dan diproses instan.',
    'Proses kilat bgt beli gamepass DDS disini, adminnya ramah dan fast response.',
    'Beli gamepass DDS lgsg aktif dlm beberapa menit. Sangat memuaskan jasanya.',
    'Gak usah pusing bikin gamepass, beli disini langsung beres dibantu admin sampai tuntas.',
    'Sangat instan! Pembayaran dds lgsg diproses ga pake lama. Thank you seller.',
    'DDS gamepass idaman murah meriah pas di kantong anak sekolah.'
  ],
  'Joki DDS (Koin Sim)': [
    'Joki DDS koin sim beres tepat waktu. Koin melimpah tinggal beli truk dan mobil baru.',
    'DDS koin joki disini beneran kilat, semalem langsung kelar dapet 5M koin sim.',
    'Aman bgt tanpa nabrak login akun orang lain, recomended joki dds.',
    'Paling murah se-Roblox Indonesia buat joki DDS, admin juga sabar ngajarin cara loginnya.',
    'Koin naik drastis, amanah terpercaya 1000%!'
  ],
  'Gamepass CDID (Kilat)': [
    'Rekomended seller! Gamepass CDID langsung aktif, harga bersahabat buat kantong pelajar.',
    'Gamepass CDID paling murah se-tanah air, dapet diskon melimpah juga.',
    'Beli gamepass cdid disini cepet bgt, lgsg dikirim kodenya mantap admin.',
    'Beneran kilat gak pake drama, lgsg aktif gamepassnya di game. Makasih!'
  ]
};

const FEATURED_TESTIMONIALS_RAW = [
  {
    name: 'ince',
    username: '@ince_gaming',
    avatarColor: 'from-blue-500 to-indigo-600',
    stars: 5,
    service: 'Advance Paint Pass',
    review: 'Baru masuk langsung di kirim gokil super cepat',
    productName: 'Advance Paint Pass',
    badgeText: 'kilat',
    category: 'paint'
  },
  {
    name: 'amanda',
    username: '@amanda_rbx',
    avatarColor: 'from-cyan-500 to-blue-500',
    stars: 5,
    service: 'Dragspec Pass',
    review: '',
    productName: 'Dragspec Pass',
    badgeText: 'kilat',
    category: 'drag'
  },
  {
    name: 'uwu',
    username: '@uwu_gaming',
    avatarColor: 'from-pink-500 to-rose-500',
    stars: 4,
    service: 'Dragspec Pass',
    review: '',
    productName: 'Dragspec Pass',
    badgeText: 'kilat',
    category: 'drag'
  },
  {
    name: 'Alpha',
    username: '@alpha_player',
    avatarColor: 'from-indigo-500 to-purple-600',
    stars: 5,
    service: '100 Juta Cash',
    review: '',
    productName: '100 Juta Cash',
    badgeText: 'kilat',
    category: 'cash'
  }
];

// Helper to format beautiful, natural dates in Indonesian as relative time
function getFormattedTestimonialDate(index: number, baseDate: Date): string {
  let dayOffset = 0;
  if (index < 2) {
    dayOffset = 0; // Hari ini
  } else if (index < 5) {
    dayOffset = 1; // Kemarin
  } else {
    // Distribute remaining testimonials over 2 to 30 days
    dayOffset = Math.min(30, 2 + Math.floor((index - 5) / 4));
  }

  if (dayOffset === 0) {
    return 'Hari ini';
  } else if (dayOffset === 1) {
    return 'Kemarin';
  } else {
    return `${dayOffset} hari yang lalu`;
  }
}

export function generateTestimonials(): Testimonial[] {
  const testimonials: Testimonial[] = [];
  const baseDate = new Date();

  // 1. Add Featured Testimonials first
  FEATURED_TESTIMONIALS_RAW.forEach((item, idx) => {
    testimonials.push({
      id: idx + 1,
      name: item.name,
      username: item.username,
      avatarColor: item.avatarColor,
      stars: item.stars,
      date: getFormattedTestimonialDate(idx, baseDate),
      service: item.service,
      review: item.review,
      productName: item.productName,
      badgeText: item.badgeText,
      category: item.category
    });
  });

  // 2. Add remaining generated testimonials
  const countNeeded = 210;
  for (let i = testimonials.length; i < countNeeded; i++) {
    const id = i + 1;
    const selectIdx = i - FEATURED_TESTIMONIALS_RAW.length;
    
    // Deterministic selection
    const firstName = FIRST_NAMES[selectIdx % FIRST_NAMES.length];
    const lastName = LAST_NAMES[(selectIdx * 3) % LAST_NAMES.length];
    const fullName = `${firstName} ${lastName}`;
    
    const lowercaseUser = `${firstName.toLowerCase()}_${lastName.toLowerCase().substring(0, Math.min(3, lastName.length))}${selectIdx % 99}`;
    const username = `@${lowercaseUser}`;
    
    const avatarColor = AVATAR_GRADIENTS[(selectIdx * 7) % AVATAR_GRADIENTS.length];
    const service = SERVICES_LIST[(selectIdx * 13) % SERVICES_LIST.length];
    
    const templates = REVIEW_TEMPLATES[service] || REVIEW_TEMPLATES['Robux Instant (Via Login)'];
    const reviewBase = templates[selectIdx % templates.length];
    
    const endings = [
      ' Mantap djiwa! 👍🔥',
      ' Recommended seller bgt!',
      ' Fast respond and secure, thank you admin.',
      ' Bakalan langganan disini terus pokoknya. 🎉',
      ' Respon admin ramah bgt, top markotop.',
      ' Gak nyesel beli disini, murah meriah.',
      ' Sukses selalu Toko Entong, lapak terpercaya!',
      ' Senang bgt belanja disini, pengerjaan cepet.',
      ' Bintang 5 gak cukup buat menilai pelayanannya!',
      ' Aman, murah, cepat. Tiga kata buat toko ini!'
    ];
    // Randomize review so some are empty to match screenshot perfectly!
    const hasReview = (selectIdx % 3) === 0;
    const review = hasReview ? `${reviewBase}${endings[selectIdx % endings.length]}` : '';
    
    // Determine category & product name dynamically
    let productName = 'Robux Instant';
    let category = 'robux';
    if (service.includes('CDID')) {
      productName = 'CDID Gamepass';
      category = 'paint';
    } else if (service.includes('DDS')) {
      productName = 'DDS Gamepass';
      category = 'drag';
    } else if (service.includes('Koin')) {
      productName = '100 Juta Cash';
      category = 'cash';
    }
    
    testimonials.push({
      id,
      name: fullName,
      username,
      avatarColor,
      stars: (selectIdx % 10 === 0) ? 4 : 5,
      date: getFormattedTestimonialDate(i, baseDate),
      service,
      review,
      productName,
      badgeText: 'kilat',
      category
    });
  }

  return testimonials;
}
