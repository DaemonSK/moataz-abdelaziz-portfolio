export type CreditRoleCategory =
  | 'Director of Photography'
  | 'Camera Operator'
  | '1st AC / Focus Puller';

export type ProductionCategory =
  | 'Feature Film'
  | 'Television Series'
  | 'Short Film'
  | 'Commercial Campaign'
  | 'Documentary & Live';

export interface ExternalLinkItem {
  label: string;
  url: string;
  note?: string;
}

export interface DPProject {
  id: string;
  title: string;
  originalTitle?: string;
  year: string;
  role: string;
  category: ProductionCategory;
  director?: string;
  author?: string;
  clientOrProduction?: string;
  location: string;
  statusNote?: string;
  summary: string;
  visualApproach?: string;
  laurels?: string[];
  frames: { src: string; caption: string }[];
  links: ExternalLinkItem[];
  password?: string;
}

export interface CameraCredit {
  id: string;
  title: string;
  year: string;
  role: string;
  roleCategory: CreditRoleCategory;
  category: ProductionCategory;
  director?: string;
  author?: string;
  productionOrNetwork?: string;
  location: string;
  statusNote?: string;
  isNetflixOriginal?: boolean;
  stillSrc?: string;
  posterSrc?: string;
  creditProofSrc?: string;
  creditProofCaption?: string;
  links: ExternalLinkItem[];
}

export interface CommercialItem {
  id: string;
  year: string;
  brandOrProject: string;
  clientOrAgency?: string;
  role: string;
  roleCategory: CreditRoleCategory;
  location: string;
  category: 'Commercial Campaign' | 'Documentary & Live';
  links?: ExternalLinkItem[];
}

export interface FilmographyRow {
  id: string;
  year: string;
  title: string;
  role: string;
  roleCategory: CreditRoleCategory;
  category: ProductionCategory;
  productionOrAgency: string;
  location: string;
  creditProofSrc?: string;
  links: ExternalLinkItem[];
  highlight?: string;
}

export const SITE_META = {
  siteUrl: 'https://moataz-abdelaziz-portfolio.azizcinema.workers.dev',
  portfolioPdfUrl: '/downloads/Moataz_Abdelaziz_Cinematography_Portfolio.pdf',
  atsResumePdfUrl: '/downloads/Moataz_Abdelaziz_Cinematographer_Resume_ATS.pdf',
  atsResumeDocxUrl: '/downloads/Moataz_Abdelaziz_Cinematographer_Resume_ATS.docx',
};

export const PROFILE = {
  name: 'Moataz Abdelaziz',
  shortName: 'Moataz',
  arabicCreditName: 'معتز عبد العزيز',
  headline: 'Cinematographer | Director of Photography | Camera Department Professional',
  location: 'Dubai, United Arab Emirates',
  availability: 'Available for US & International Opportunities',
  phone: '+971 54 449 7319',
  email: 'moataz.abdelaziz8@gmail.com',
  instagramHandle: '@moataz.aziz8',
  instagramUrl: 'https://www.instagram.com/moataz.aziz8',
  yearsExperience: '18+',
  bioParagraphs: [
    'Cinematographer and camera department professional based in Dubai with 18+ years of production experience across feature films, television drama, commercial advertising, live broadcast coverage, music videos, and digital content in the UAE, Saudi Arabia, and Egypt.',
    'Proven track record balancing creative visual leadership as Director of Photography with technical precision as Camera Operator and First Assistant Camera (1st AC / Focus Puller) on high-volume multi-camera sets and Netflix Original productions.',
    'Holds a Bachelor’s Degree in Filmmaking and Cinematography from the High Cinema Institute, Egyptian Academy of Arts (graduated May 2019), combining formal academic training in lighting and visual storytelling with nearly two decades of on-set execution.',
  ],
  education: {
    degree: "Bachelor's Degree in Filmmaking and Cinematography",
    institution: 'Egyptian Academy of Arts — High Cinema Institute (Department of Cinematography)',
    graduated: 'May 2019',
  },
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Upper-Intermediate (B2 — Professional Working Proficiency)' },
  ],
  competencies: [
    'Cinematography & Visual Storytelling',
    'Director of Photography (DoP)',
    'Camera Operation & Multi-Camera Setups',
    'First Assistant Camera (1st AC) & Focus Pulling',
    'Camera Department Workflows',
    'Commercial & Branded Content Production',
    'Lighting Design & Studio / Location Setup',
    'On-Set Technical Problem-Solving',
    'Camera & Lighting Equipment Ordering & Testing',
  ],
  cameraSystems: [
    { brand: 'ARRI', note: 'Digital Cinema Systems' },
    { brand: 'Panavision', note: 'Cinema Camera & Optical Workflows' },
    { brand: 'RED', note: 'Large Format & DSMC Workflows' },
    { brand: 'Sony', note: 'Cinema Line & Broadcast Systems' },
    { brand: 'Blackmagic Design', note: 'Cinema Production Systems' },
    { brand: 'DJI', note: 'Stabilized & Gimbal Systems' },
    { brand: 'Canon', note: 'Cinema EOS & Optical Systems' },
  ],
  aiPrevis: {
    summary:
      'AI-assisted cinematic concept development, pre-visualization mood boards, lighting references, and camera movement exploration ahead of principal photography.',
    videoTools: ['Google Veo 3.1', 'Seedance 2.5', 'Kling AI 3.0', 'Higgsfield AI'],
    imageTools: ['Google Nano Banana', 'Gemini'],
    researchTools: ['ChatGPT', 'Claude'],
  },
};

export const HERO_FRAMES = [
  {
    src: '/media/dp/boy-and-girl-02.webp',
    project: 'Boy and Girl — Mini-Drama',
    role: 'Director of Photography',
    year: '2021',
  },
  {
    src: '/media/camera/adventurous-five.webp',
    project: 'The Adventurous Five',
    role: 'Camera Operator',
    year: '2020',
  },
  {
    src: '/media/dp/boy-and-girl-06.webp',
    project: 'Boy and Girl — Mini-Drama',
    role: 'Director of Photography',
    year: '2021',
  },
  {
    src: '/media/dp/boy-and-girl-04.webp',
    project: 'Boy and Girl — Mini-Drama',
    role: 'Director of Photography',
    year: '2021',
  },
];

export const DP_FEATURED_PROJECTS: DPProject[] = [
  {
    id: 'boy-and-girl',
    title: 'Boy and Girl',
    originalTitle: 'مسلسل ولد وبنت',
    year: '2021',
    role: 'Director of Photography',
    category: 'Television Series',
    director: 'Shady Khalaf',
    author: 'Shady Khalaf',
    location: 'Cairo, Egypt',
    statusNote: 'Mini-Drama · Unreleased',
    summary:
      'Narrative mini-drama photographed entirely as Director of Photography, balancing intimate character close-ups with stylized tungsten and cyan practical interior lighting.',
    visualApproach:
      'Motivated practical lamps, warm-cool color contrast in domestic interiors, and shallow-depth-of-field framing tailored to two-hander dramatic tension.',
    frames: [
      { src: '/media/dp/boy-and-girl-02.webp', caption: 'Boy and Girl (2021) — Wide interior two-shot, warm tungsten & amber practical contrast' },
      { src: '/media/dp/boy-and-girl-06.webp', caption: 'Boy and Girl (2021) — Living room wide composition with practical lamp & portrait framing' },
      { src: '/media/dp/boy-and-girl-04.webp', caption: 'Boy and Girl (2021) — Depth corridor framing separating foreground & background characters' },
      { src: '/media/dp/boy-and-girl-08.webp', caption: 'Boy and Girl (2021) — Intimate evening interior close-up with magenta/amber fill' },
      { src: '/media/dp/boy-and-girl-10.webp', caption: 'Boy and Girl (2021) — Over-the-shoulder low-key dialogue lighting' },
      { src: '/media/dp/boy-and-girl-11.webp', caption: 'Boy and Girl (2021) — Daylight kitchen setup mixing cool window bounce & warm practicals' },
      { src: '/media/dp/boy-and-girl-12.webp', caption: 'Boy and Girl (2021) — Soft morning side-key bedroom framing' },
      { src: '/media/dp/boy-and-girl-01.webp', caption: 'Boy and Girl (2021) — Daylight architectural portrait' },
      { src: '/media/dp/boy-and-girl-03.webp', caption: 'Boy and Girl (2021) — Naturalistic window-lit medium close-up' },
      { src: '/media/dp/boy-and-girl-05.webp', caption: 'Boy and Girl (2021) — Night conversation framed against warm practicals' },
      { src: '/media/dp/boy-and-girl-07.webp', caption: 'Boy and Girl (2021) — High-key daytime ensemble frame' },
      { src: '/media/dp/boy-and-girl-09.webp', caption: 'Boy and Girl (2021) — Dual-tone cyan/warm kitchen portrait' },
    ],
    links: [
      {
        label: 'Watch Trailer (Google Drive)',
        url: 'https://drive.google.com/file/d/1V9pRx4gzqiNy_lmDscIJpprX7qy0DGNG/view?usp=sharing',
      },
    ],
  },
  {
    id: 'different-proportions',
    title: 'Different Proportions',
    originalTitle: "فيلم فرق أحجام (Far' Ahgam)",
    year: '2016',
    role: 'Director of Photography, Co-Director & Co-Producer',
    category: 'Short Film',
    location: 'Cairo, Egypt · Screened in Aberdeen, Scotland',
    laurels: [
      'RGU Film Festival — Best Short Movie Nominee (2017)',
      'Screened at Belmont Filmhouse, Aberdeen, Scotland',
      'AM Egypt Film Festival — Semi-Finalist (2017)',
    ],
    summary:
      'Independent short film serving as Director of Photography, Co-Director, and Co-Producer. Selected as a Best Short Movie nominee at the RGU Film Festival and premiered at Belmont Filmhouse in Aberdeen, Scotland.',
    visualApproach:
      'Tight psychological foreground/background layering and controlled low-light contrast to heighten claustrophobic tension.',
    frames: [
      {
        src: '/media/dp/different-proportions.webp',
        caption: 'Different Proportions (2016) — Official Festival Poster Frame with RGU & AM Egypt Laurels',
      },
    ],
    password: '1425',
    links: [
      { label: 'IMDb (tt9309532)', url: 'https://www.imdb.com/title/tt9309532/?ref_=ext_shr_wts' },
      { label: 'Full Short Film (Vimeo)', url: 'https://vimeo.com/197822854', note: 'Password: 1425' },
      {
        label: 'Festival Trailer',
        url: 'https://www.facebook.com/story.php?story_fbid=1317398495019280&id=452322214860250',
      },
      {
        label: 'Belmont Filmhouse Info',
        url: 'https://en.wikipedia.org/wiki/Belmont_Filmhouse,_Aberdeen',
      },
    ],
  },
];

export const DP_2026_SLATE: DPProject[] = [
  {
    id: 'family-frame-2026',
    title: 'Family Frame — Year of Family Documentary Series',
    year: '2026',
    role: 'Director of Photography',
    category: 'Documentary & Live',
    clientOrProduction: 'Creative Media Authority — Abu Dhabi',
    location: 'Abu Dhabi, United Arab Emirates',
    summary:
      'Short documentary episodes celebrating the UAE Year of Family, photographed as Director of Photography for Creative Media Authority.',
    frames: [],
    links: [],
  },
  {
    id: 'dct-abu-dhabi-2026',
    title: 'Department of Culture and Tourism — Commercial Campaign',
    year: '2026',
    role: 'Director of Photography',
    category: 'Commercial Campaign',
    clientOrProduction: 'Department of Culture and Tourism (Abu Dhabi)',
    location: 'Abu Dhabi, United Arab Emirates',
    summary:
      'Tourism and cultural brand campaign photographed on location in Abu Dhabi as Director of Photography.',
    frames: [],
    links: [],
  },
  {
    id: 'adfc-2026',
    title: 'Abu Dhabi Film Commission — Commercial Campaign',
    year: '2026',
    role: 'Director of Photography',
    category: 'Commercial Campaign',
    clientOrProduction: 'Abu Dhabi Film Commission',
    location: 'Abu Dhabi, United Arab Emirates',
    summary:
      'Official film commission commercial showcase directed on the visual and lighting front as Director of Photography.',
    frames: [],
    links: [],
  },
  {
    id: 'eid-etihad-live-2026',
    title: 'Eid Al Etihad 55th Celebration Special Coverage "LIVE"',
    year: '2026',
    role: 'Director of Photography',
    category: 'Documentary & Live',
    clientOrProduction: 'Dubai Media Inc. (Media Center)',
    location: 'Dubai, United Arab Emirates',
    summary:
      'Live multi-camera broadcast coverage for the 55th UAE National Day celebration at Dubai Media Inc. Media Center.',
    frames: [],
    links: [],
  },
  {
    id: 'eid-etihad-rominds-2026',
    title: 'Eid Al Etihad 55th Celebration Campaign',
    year: '2026',
    role: 'Director of Photography',
    category: 'Commercial Campaign',
    clientOrProduction: 'Rominds Productions',
    location: 'United Arab Emirates',
    summary:
      'National celebration commercial campaign produced with Rominds Productions, serving as Director of Photography.',
    frames: [],
    links: [],
  },
];

export const NETFLIX_CREDITS: CameraCredit[] = [
  {
    id: 'almahaytia',
    title: 'Almahaytia',
    year: '2025',
    role: 'Focus Puller (1st AC)',
    roleCategory: '1st AC / Focus Puller',
    category: 'Feature Film',
    productionOrNetwork: 'Netflix Original · Ideation Studios',
    location: 'Riyadh, Saudi Arabia',
    statusNote: 'Unreleased · Under NDA',
    isNetflixOriginal: true,
    links: [],
  },
  {
    id: 'love-is-blind-habibi-s2',
    title: 'Love Is Blind: Habibi — Season 2',
    year: '2025',
    role: 'Focus Puller (1st AC)',
    roleCategory: '1st AC / Focus Puller',
    category: 'Television Series',
    productionOrNetwork: 'Netflix Original · Unscripted Reality Series',
    location: 'Dubai, United Arab Emirates',
    statusNote: 'Unreleased · Under NDA',
    isNetflixOriginal: true,
    links: [],
  },
];

export const CAMERA_DEPT_CREDITS: CameraCredit[] = [
  {
    id: 'the-adventurous-five',
    title: 'The Adventurous Five',
    year: '2020',
    role: 'Camera Operator',
    roleCategory: 'Camera Operator',
    category: 'Television Series',
    director: 'Seif Youssef',
    author: 'Joseph Fawzy (based on novels by Mahmoud Salem)',
    location: 'Cairo, Egypt',
    statusNote: 'Period Adventure Series',
    stillSrc: '/media/camera/adventurous-five.webp',
    links: [{ label: 'Watch Trailer', url: 'https://www.youtube.com/watch?v=wXJV4mPm3bw' }],
  },
  {
    id: 'welad-tesaa',
    title: 'Welad Tesaa (Sisters)',
    year: '2017',
    role: 'Camera Operator / Second Unit Director of Photography',
    roleCategory: 'Camera Operator',
    category: 'Television Series',
    director: 'Ahmed Shafik',
    author: 'Fedaa El Shandwili',
    location: 'Cairo, Egypt',
    posterSrc: '/media/posters/welad-tesaa-poster.webp',
    creditProofSrc: '/media/credits/welad-tesaa-credit.webp',
    creditProofCaption: 'Broadcast Credit: Second Unit Cameraman — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [
      {
        label: 'Verified Credits (YouTube)',
        url: 'https://www.youtube.com/watch?v=x4RdER8zNto&t=34m13s',
      },
    ],
  },
  {
    id: 'derwila',
    title: 'Derwila',
    year: '2024',
    role: 'Focus Puller (Second Unit)',
    roleCategory: '1st AC / Focus Puller',
    category: 'Feature Film',
    director: 'Mowad Esmail',
    author: 'Mohamed Diasty',
    location: 'Cairo, Egypt',
    posterSrc: '/media/posters/derwila-poster.webp',
    creditProofSrc: '/media/credits/derwila-credit.webp',
    creditProofCaption: 'End Credits: Second Unit Focus Puller — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [{ label: 'Watch Trailer', url: 'https://www.youtube.com/watch?v=faw7MwvDHe0' }],
  },
  {
    id: 'sea-of-diamonds',
    title: 'Sea of Diamonds',
    year: '2023',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    category: 'Feature Film',
    director: 'Seif Youssef',
    author: 'Atef Abdullatif',
    location: 'Egypt',
    posterSrc: '/media/posters/sea-of-diamonds-poster.webp',
    links: [
      { label: 'Watch Trailer', url: 'https://www.youtube.com/watch?v=VbeaZNGlV-M' },
      { label: 'Behind the Scenes', url: 'https://www.facebook.com/watch/?v=525417882792484' },
    ],
  },
  {
    id: 'secret-file',
    title: 'Secret File (Malaf Serry)',
    year: '2022',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    category: 'Television Series',
    director: 'Hassan Ellbalasy',
    author: 'Mahmoud Haggag',
    productionOrNetwork: 'United Media Services / Shahid',
    location: 'Cairo, Egypt',
    posterSrc: '/media/posters/secret-file-poster.webp',
    creditProofSrc: '/media/credits/secret-file-credit.webp',
    creditProofCaption: 'Opening Title Credit: Focus Puller — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [
      {
        label: 'Watch Episodes (Shahid)',
        url: 'https://shahid.mbc.net/ar/series/%D9%85%D9%84%D9%81-%D8%B3%D8%B1%D9%8A-%D8%A7%D9%84%D9%85%D9%88%D8%B3%D9%85-1/season-935629-935630',
      },
    ],
  },
  {
    id: 'gamgoum-and-bimbim',
    title: 'Gamgoum & Bimbim',
    year: '2020',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    category: 'Television Series',
    director: 'Eslam Khairy',
    author: 'Moustafa Saqr, Mohamed Ezz Eldin, Karim Youssef, Ibrahim Khattab',
    productionOrNetwork: 'E-Producers / Shahid',
    location: 'Cairo, Egypt',
    posterSrc: '/media/posters/gamgoum-poster.webp',
    creditProofSrc: '/media/credits/gamgoum-credit.webp',
    creditProofCaption: 'Opening Title Credit: Focus Puller — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [
      {
        label: 'Watch Episodes (Shahid)',
        url: 'https://shahid.mbc.net/ar/series/%D8%AC%D9%85%D8%AC%D9%88%D9%85-%D9%88-%D8%A8%D9%85%D8%A8%D9%85:-%D8%A7%D9%84%D8%B4%D8%B1%D9%83%D8%A9-%D8%A7%D9%84%D8%A3%D9%84%D9%85%D8%A7%D9%86%D9%8A%D8%A9-%D9%84%D9%85%D9%83%D8%A7%D9%81%D8%AD%D8%A9-%D8%A7%D9%84%D8%AE%D9%88%D8%A7%D8%B1%D9%82-%D8%A7%D9%84%D9%85%D9%88%D8%B3%D9%85-1/season-415145-415147',
      },
    ],
  },
  {
    id: 'shash-x-kotn',
    title: 'Shash X Kotn',
    year: '2017',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    category: 'Television Series',
    director: 'Ismail Farouk',
    author: 'Tamer Faraj',
    location: 'Cairo, Egypt',
    posterSrc: '/media/posters/shash-x-kotn-poster.webp',
    creditProofSrc: '/media/credits/shash-x-kotn-credit.webp',
    creditProofCaption: 'Broadcast Credit: Focus Puller — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [
      { label: 'Watch Trailer', url: 'https://youtu.be/of6qnS27WJs?si=cu47HELLgzu_bAIv&t=74' },
    ],
  },
  {
    id: 'case-g',
    title: 'Case G (Al Hala Gem)',
    year: '2017',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    category: 'Television Series',
    director: 'Hussien Shawkat',
    author: 'Fayez Rashwan',
    location: 'Cairo, Egypt',
    posterSrc: '/media/posters/case-g-poster.webp',
    creditProofSrc: '/media/credits/case-g-credit.webp',
    creditProofCaption: 'Opening Title Credit: Focus Puller — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [
      {
        label: 'Initial Credits (YouTube)',
        url: 'https://www.youtube.com/watch?v=bsykNNSjKDA&t=1m31s',
      },
    ],
  },
  {
    id: 'younis-weld-fada',
    title: 'Younis Weld Fada',
    year: '2016',
    role: 'Camera Operator (Eps 8–30) & Focus Puller (Eps 1–7)',
    roleCategory: 'Camera Operator',
    category: 'Television Series',
    director: 'Ahmed Shafik',
    author: 'Abdelrahim Kamal',
    location: 'Egypt',
    posterSrc: '/media/posters/younis-weld-fada-poster.webp',
    creditProofSrc: '/media/credits/younis-camera-credit.webp',
    creditProofCaption: 'MBC Broadcast Credits: Camera Operator & Focus Puller — Moataz Abdelaziz',
    links: [
      {
        label: 'Initial Credits (YouTube)',
        url: 'https://www.youtube.com/watch?v=G4N7OpaatAE&t=2m57s',
      },
    ],
  },
  {
    id: 'youmiat-zouga-mafrousa',
    title: 'Youmiat Zouga Mafrousa Awy — Part 1',
    year: '2015',
    role: 'Camera Operator',
    roleCategory: 'Camera Operator',
    category: 'Television Series',
    director: 'Ahmed Nour',
    author: 'Amany Dergham',
    location: 'Cairo, Egypt',
    posterSrc: '/media/posters/youmiat-poster.webp',
    creditProofSrc: '/media/credits/youmiat-credit.webp',
    creditProofCaption: 'Opening Title Credit: Camera Operator — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [
      {
        label: 'Initial Credits (YouTube)',
        url: 'https://www.youtube.com/watch?v=4y0Zhmr9F_8&list=PLaCGDH6_Ev57WkFvfLJuxEPH0CcG-Hlwu&index=18&t=2m50s',
      },
    ],
  },
  {
    id: 'entering-the-forbidden',
    title: 'Entering the Forbidden',
    year: '2015',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    category: 'Television Series',
    director: 'Mohamed El Naggar',
    author: 'Mohamed El Basousi',
    location: 'Cairo, Egypt',
    posterSrc: '/media/posters/entering-forbidden-poster.webp',
    creditProofSrc: '/media/credits/entering-forbidden-credit.webp',
    creditProofCaption: 'Broadcast Credit: Focus Puller — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [
      {
        label: 'Initial Credits (YouTube)',
        url: 'https://www.youtube.com/watch?v=IU0xBETLz40&t=2m12s',
      },
    ],
  },
  {
    id: 'spectrum-colors',
    title: 'Spectrum Colors (Alwan El Teif)',
    year: '2015',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    category: 'Television Series',
    director: 'Abdelaziz Hashaad',
    author: 'Ahmed Sobhi',
    location: 'Cairo, Egypt',
    posterSrc: '/media/posters/spectrum-colors-poster.webp',
    creditProofSrc: '/media/credits/spectrum-colors-credit.webp',
    creditProofCaption: 'EMPC Broadcast Credit: Focus Puller — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [
      {
        label: 'Initial Credits (YouTube)',
        url: 'https://www.youtube.com/watch?v=nFNk-2V6xH8&t=2m34s',
      },
    ],
  },
  {
    id: 'an-upper-egyptian',
    title: 'An Upper Egyptian (Wahed Saeedy)',
    year: '2014',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    category: 'Feature Film',
    director: 'Ismail Farouk',
    author: 'Abdelwahed Elashry',
    location: 'Egypt',
    posterSrc: '/media/posters/upper-egyptian-poster.webp',
    creditProofSrc: '/media/credits/upper-egyptian-credit.webp',
    creditProofCaption: 'Theatrical Credit: Assistant Cameraman — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [
      { label: 'Watch Trailer', url: 'https://www.youtube.com/watch?v=Vd4MFAsbEO4' },
      { label: 'End Credits Clip', url: 'https://www.youtube.com/watch?v=Sy1GWnDkas0' },
    ],
  },
  {
    id: 'disengagement',
    title: 'Disengagement (Fad Eshtebak)',
    year: '2013',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    category: 'Television Series',
    director: 'Ahmed Nour',
    author: 'Hazem Metwali',
    location: 'Cairo, Egypt',
    posterSrc: '/media/posters/disengagement-poster.webp',
    creditProofSrc: '/media/credits/disengagement-credit.webp',
    creditProofCaption: 'Opening Title Credit: Focus Puller — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [{ label: 'Watch Trailer', url: 'https://www.youtube.com/watch?v=f8LiT3QpEoY' }],
  },
  {
    id: 'qalb-el-asad',
    title: 'Qalb El-Asad (Lion Heart)',
    year: '2013',
    role: 'Focus Puller (Second Unit)',
    roleCategory: '1st AC / Focus Puller',
    category: 'Feature Film',
    director: 'Kareem El Sobki',
    author: 'Hossam Moussa',
    location: 'Cairo, Egypt',
    posterSrc: '/media/posters/qalb-el-asad-poster.webp',
    creditProofSrc: '/media/credits/qalb-el-asad-credit.webp',
    creditProofCaption: 'Second Unit Focus Puller Crew Credit — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [],
  },
  {
    id: 'sister-therese',
    title: 'Sister Therese (Okht Terez)',
    year: '2012',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    category: 'Television Series',
    director: 'Hossam El Gohary',
    author: 'Belal Fadl',
    location: 'Cairo, Egypt',
    posterSrc: '/media/posters/sister-therese-poster.webp',
    creditProofSrc: '/media/credits/sister-therese-credit.webp',
    creditProofCaption: 'Broadcast Credit: Camera Focus — Moataz Abdelaziz (معتز عبد العزيز)',
    links: [
      {
        label: 'Credits Clip (YouTube)',
        url: 'https://youtu.be/HzHz39CSRvQ?si=k5jf1MaBpDcZGjlZ&t=2665',
      },
    ],
  },
];

export const COMMERCIAL_CAMPAIGNS: CommercialItem[] = [
  // 2026 UAE (DP)
  {
    id: 'c-2026-1',
    year: '2026',
    brandOrProject: 'Family Frame — Year of Family Short Documentary Episodes',
    clientOrAgency: 'Creative Media Authority — Abu Dhabi',
    role: 'Director of Photography',
    roleCategory: 'Director of Photography',
    location: 'Abu Dhabi, UAE',
    category: 'Documentary & Live',
  },
  {
    id: 'c-2026-2',
    year: '2026',
    brandOrProject: 'Department of Culture and Tourism — Commercial Campaign',
    clientOrAgency: 'Department of Culture and Tourism (Abu Dhabi)',
    role: 'Director of Photography',
    roleCategory: 'Director of Photography',
    location: 'Abu Dhabi, UAE',
    category: 'Commercial Campaign',
  },
  {
    id: 'c-2026-3',
    year: '2026',
    brandOrProject: 'Abu Dhabi Film Commission — Commercial Campaign',
    clientOrAgency: 'Abu Dhabi Film Commission',
    role: 'Director of Photography',
    roleCategory: 'Director of Photography',
    location: 'Abu Dhabi, UAE',
    category: 'Commercial Campaign',
  },
  {
    id: 'c-2026-4',
    year: '2026',
    brandOrProject: 'Eid Al Etihad 55th Celebration Special Coverage "LIVE"',
    clientOrAgency: 'Dubai Media Inc. (Media Center)',
    role: 'Director of Photography',
    roleCategory: 'Director of Photography',
    location: 'Dubai, UAE',
    category: 'Documentary & Live',
  },
  {
    id: 'c-2026-5',
    year: '2026',
    brandOrProject: 'Eid Al Etihad 55th Celebration Campaign',
    clientOrAgency: 'Rominds Productions',
    role: 'Director of Photography',
    roleCategory: 'Director of Photography',
    location: 'Dubai, UAE',
    category: 'Commercial Campaign',
  },

  // 2025 UAE (Focus Puller)
  {
    id: 'c-2025-1',
    year: '2025',
    brandOrProject: 'RTA — 20 Years Celebration',
    clientOrAgency: 'Agency: Social Eyez',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    location: 'Dubai, UAE',
    category: 'Commercial Campaign',
  },
  {
    id: 'c-2025-2',
    year: '2025',
    brandOrProject: 'TAMM Application — Abu Dhabi Government',
    clientOrAgency: 'Agency: Social Eyez',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    location: 'Abu Dhabi / Dubai, UAE',
    category: 'Commercial Campaign',
  },
  {
    id: 'c-2025-3',
    year: '2025',
    brandOrProject: 'du — Commercial Campaign',
    clientOrAgency: 'Agency: Social Eyez',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    location: 'Dubai, UAE',
    category: 'Commercial Campaign',
  },
  {
    id: 'c-2025-4',
    year: '2025',
    brandOrProject: 'Danube Properties',
    clientOrAgency: 'Agency: Pi Events and Production',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    location: 'Dubai, UAE',
    category: 'Commercial Campaign',
  },
  {
    id: 'c-2025-5',
    year: '2025',
    brandOrProject: 'Al Ansari Exchange',
    clientOrAgency: 'Agency: 9T Productions',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    location: 'Dubai, UAE',
    category: 'Commercial Campaign',
  },
  {
    id: 'c-2025-6',
    year: '2025',
    brandOrProject: 'Dubai Holding',
    clientOrAgency: 'Agency: M+C Saatchi Middle East',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    location: 'Dubai, UAE',
    category: 'Commercial Campaign',
  },
  {
    id: 'c-2025-7',
    year: '2025',
    brandOrProject: 'Pizza Hut',
    clientOrAgency: 'Agency: Liwa Content Driven',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    location: 'Dubai, UAE',
    category: 'Commercial Campaign',
  },
  {
    id: 'c-2025-8',
    year: '2025',
    brandOrProject: 'Centrepoint Stores',
    clientOrAgency: 'Agency: Feels Production',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    location: 'Dubai, UAE',
    category: 'Commercial Campaign',
  },
  {
    id: 'c-2025-9',
    year: '2025',
    brandOrProject: 'Ohana Developments',
    clientOrAgency: 'Agency: Adsshot',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    location: 'Dubai, UAE',
    category: 'Commercial Campaign',
  },
  {
    id: 'c-2025-10',
    year: '2025',
    brandOrProject: "McDonald's — Mac Crunch Campaign",
    clientOrAgency: "Agency: Let's Vibe Social",
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    location: 'Dubai, UAE',
    category: 'Commercial Campaign',
  },
  {
    id: 'c-2025-11',
    year: '2025',
    brandOrProject: 'Dubai Games',
    clientOrAgency: 'Agency: Social Eyez',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    location: 'Dubai, UAE',
    category: 'Commercial Campaign',
  },

  // 2024 UAE
  {
    id: 'c-2024-1',
    year: '2024',
    brandOrProject: 'Documenting Zero Government Bureaucracy Initiatives',
    clientOrAgency: 'ICP UAE (Federal Authority for Identity, Citizenship, Customs & Port Security)',
    role: 'Camera Operator',
    roleCategory: 'Camera Operator',
    location: 'United Arab Emirates',
    category: 'Documentary & Live',
  },
  {
    id: 'c-2024-2',
    year: '2024',
    brandOrProject: 'Sheikh Zayed Grand Mosque Library — Short Documentary',
    clientOrAgency: 'Cultural Documentary Production',
    role: 'Focus Puller',
    roleCategory: '1st AC / Focus Puller',
    location: 'Abu Dhabi, UAE',
    category: 'Documentary & Live',
  },

  // Regional / Egypt TV Commercials from V1 Portfolio
  {
    id: 'c-eg-1',
    year: 'Archive',
    brandOrProject: 'Bronchicum & Regional TV Commercials',
    clientOrAgency: 'Commercial TV Ads',
    role: 'Camera Operator & Focus Puller',
    roleCategory: 'Camera Operator',
    location: 'Cairo, Egypt',
    category: 'Commercial Campaign',
    links: [
      { label: 'Spot 1 (Facebook)', url: 'https://www.facebook.com/ahmad.emad.18/videos/3735263876693296' },
      { label: 'Spot 2 — Al Maadi (Facebook)', url: 'https://www.facebook.com/MagedSabry.mscs/videos/497638118765604' },
      { label: 'Spot 3 — Al Maadi (Facebook)', url: 'https://www.facebook.com/MagedSabry.mscs/videos/3222388074674912' },
    ],
  },
  {
    id: 'c-eg-2',
    year: 'Archive',
    brandOrProject: 'Marseilia Beach 5 Campaign',
    clientOrAgency: 'Commercial Campaign',
    role: 'Camera Operator & Focus Puller',
    roleCategory: 'Camera Operator',
    location: 'Egypt',
    category: 'Commercial Campaign',
    links: [
      { label: 'Campaign Reel 1', url: 'https://www.instagram.com/reel/Cr89kYEvDqL/' },
      { label: 'Campaign Post', url: 'https://www.instagram.com/p/CsMRARJPfz-/' },
      { label: 'Campaign Reel 2', url: 'https://www.instagram.com/reel/CrxYNJoPcfH/' },
    ],
  },
];

export const COMPLETE_FILMOGRAPHY: FilmographyRow[] = [
  // 2026 DP Commercial & Documentary
  ...DP_2026_SLATE.map((p) => ({
    id: `f-${p.id}`,
    year: p.year,
    title: p.title,
    role: p.role,
    roleCategory: 'Director of Photography' as CreditRoleCategory,
    category: p.category,
    productionOrAgency: p.clientOrProduction || 'UAE Production',
    location: p.location,
    links: p.links,
  })),
  // Netflix 2025
  ...NETFLIX_CREDITS.map((c) => ({
    id: `f-${c.id}`,
    year: c.year,
    title: c.title,
    role: c.role,
    roleCategory: c.roleCategory,
    category: c.category,
    productionOrAgency: c.productionOrNetwork || 'Netflix Original',
    location: c.location,
    links: c.links,
    highlight: 'Netflix Original',
  })),
  // 2025 Commercials
  ...COMMERCIAL_CAMPAIGNS.filter((c) => c.year === '2025').map((c) => ({
    id: `f-${c.id}`,
    year: c.year,
    title: c.brandOrProject,
    role: c.role,
    roleCategory: c.roleCategory,
    category: c.category,
    productionOrAgency: c.clientOrAgency || 'UAE Agency',
    location: c.location,
    links: c.links || [],
  })),
  // 2024 Commercial/Doc
  ...COMMERCIAL_CAMPAIGNS.filter((c) => c.year === '2024').map((c) => ({
    id: `f-${c.id}`,
    year: c.year,
    title: c.brandOrProject,
    role: c.role,
    roleCategory: c.roleCategory,
    category: c.category,
    productionOrAgency: c.clientOrAgency || 'UAE Production',
    location: c.location,
    links: c.links || [],
  })),
  // DP Boy and Girl (2021) & Different Proportions (2016)
  {
    id: 'f-boy-and-girl',
    year: '2021',
    title: 'Boy and Girl (Mini-Drama)',
    role: 'Director of Photography',
    roleCategory: 'Director of Photography' as CreditRoleCategory,
    category: 'Television Series' as ProductionCategory,
    productionOrAgency: 'Dir. Shady Khalaf',
    location: 'Cairo, Egypt',
    links: DP_FEATURED_PROJECTS[0].links,
    highlight: '12 Cinematography Frames',
  },
  {
    id: 'f-different-proportions',
    year: '2016',
    title: 'Different Proportions',
    role: 'Director of Photography, Co-Director & Co-Producer',
    roleCategory: 'Director of Photography' as CreditRoleCategory,
    category: 'Short Film' as ProductionCategory,
    productionOrAgency: 'RGU Film Festival Best Short Nominee',
    location: 'Egypt · Scotland',
    links: DP_FEATURED_PROJECTS[1].links,
    highlight: 'Festival Nominee',
  },
  // All Camera Dept Film & TV (2012-2024)
  ...CAMERA_DEPT_CREDITS.map((c) => ({
    id: `f-${c.id}`,
    year: c.year,
    title: c.title,
    role: c.role,
    roleCategory: c.roleCategory,
    category: c.category,
    productionOrAgency: c.director ? `Dir. ${c.director}` : c.productionOrNetwork || 'Feature / TV',
    location: c.location,
    creditProofSrc: c.creditProofSrc,
    links: c.links,
  })),
].sort((a, b) => Number(b.year) - Number(a.year));
