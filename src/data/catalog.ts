export interface DeliveryLocation {
  id: string;
  area: string;
  city: string;
  fullAddress: string;
  etaMins: number;
  darkstoreName: string;
  avgSpeedMins: number;
  ordersToday: number;
  evRiders: number;
}

export interface CategoryItem {
  id: string;
  name: string;
  navLabel?: string;
  subtitle: string;
  image: string;
  bgTint: string;
  highlight?: boolean;
}

export interface Product {
  id: string;
  name: string;
  weight: string;
  price: number;
  mrp: number;
  discountBadge?: string;
  tagBadge?: string;
  etaMins: number;
  category: string;
  section: 'popular' | 'harvest' | 'flash' | 'value' | 'extra';
  image: string;
  subtitle?: string;
  claimedPercent?: number;
  stockLeft?: number;
  tags: string[];
}

export interface CuratedMoment {
  id: string;
  badge: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  image: string;
  filterCategory: string;
}

export const LOGO_IMG =
  'https://lh3.googleusercontent.com/aida/AEtjO1UxACP2FcAS6rt3SFJZhNU8AEBxtB5ZVSBhxsRqcYIONfDKOkjgpjYNPekz8QJ4KSvNHVxks2LG2MMdHr3VAc53urj61YRzWCT93Nfkixp9Y9ey_RNzEEyII-AY0_5a-PNrsTlWjFv1ZSZ94LBi5s3yQnu6zFffgFrmsi4frAJbutRD-ZNcDl3DmydUAfrfjYdD3CFU1NgxQUMEJT2yh0bRy33UvJMY3KG5_2yTveUKebCfS9pEYVkl2Gs';

export const PROFILE_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCDbG--rGkHjvrXs-chWeWnQwm2CziN1IutYN2eXq3JrGdzcwT-AFFvf6wkHxnTiDXXSfYQaLgwA3T6v0baqduBRqm7FnXn5EELflbXoW6ehSbe4liFH-Ei5URg4E3uqb0YZ3LwnPXlaT5BAGFa4rj0UGU04EDemVd4QW2jNo3FUGANqy01rFz8ZWpM1USGq_ysML56wpZrfoXRH_NuDhv-7v3UjU1bG5w0-yUx3X0oyROL2MeE2boKcA';

export const HERO_SHOWCASE_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDd_VeQ7c8Nzpb7LO-UuyCLYROzIYP9160Q0otJvbvIQT6Z6db7xx5_ThnIz6NRM0eMy0wYAUlsi6Bl9v4WCvmEujY6cb5W4AvZ-pVJkxuVJQvGUUz1NNKBhz5mNulDLXBIxSVGONZbhIHwFXnGXduvLjy3DeyQRuawboIFpV1YmI9rZxNWhWkgBo4EjRtucA6WIzucOGYe9B77Nyznbnd_miayr663YvTZDhWSCKRySwLo4n5VNebJHA';

export const BENTO_MUNCHIES_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDBR_X8MJRkgOXUPF3_RGNFeeperX9GS12-8ihj319IcexN6n9-dT9X8Gt9E1lFiBfvQwA7mb1j8IZ7uillrP6O_Gzs5t2PDpP7Zvaqh8DxbFQqDr47Pngzoz2nbMsZzY0O6OAti-VGx_L9aK_tIcj2QgM8ffn-RWqPcfwka7UyKoJGXs1gh37dEJy3Kc0Q0pB8EaoaD2SG-ffubBJHAztcWai906R0I6LcWNAKtX06BAWTbC-opxmuBA';

export const BENTO_PRODUCE_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCvCniCjuMwVid_1BaHY8qt1sXPgiNmTIQG-b3ytTtInSBSwR5lThCcYOVxCdYfomNcn-TMs5x4ec3_16Jk9FQEDe1GODmpvmyWXbwuD29x_JR2iBAR0-DEiGSPAca0zCLwAd4H-9Zc0vUX9uAfqWde5i-iDgyYaPZaOrH8qcvy-ILHFI8agNC8A8tJiNYUsd6ieYaZehsbH5chLoWcsch3Br-95PG1xWpdxtE3bxXQDMNCm6vq5usxvQ';

export const DELIVERY_LOCATIONS: DeliveryLocation[] = [
  {
    id: 'indiranagar',
    area: 'Indiranagar, 100ft Rd',
    city: 'Bengaluru',
    fullAddress: '12th Main, HAL 2nd Stage, Indiranagar',
    etaMins: 11,
    darkstoreName: 'Indiranagar Darkstore #4',
    avgSpeedMins: 10.4,
    ordersToday: 1420,
    evRiders: 42,
  },
  {
    id: 'koramangala',
    area: 'Koramangala 4th Block',
    city: 'Bengaluru',
    fullAddress: '80 Feet Road, Near Sony Signal, Koramangala',
    etaMins: 9,
    darkstoreName: 'Koramangala Darkstore #2',
    avgSpeedMins: 9.2,
    ordersToday: 1890,
    evRiders: 51,
  },
  {
    id: 'powai',
    area: 'Hiranandani, Powai',
    city: 'Mumbai',
    fullAddress: 'Central Ave, Hiranandani Gardens, Powai',
    etaMins: 12,
    darkstoreName: 'Powai Lake Hub #11',
    avgSpeedMins: 11.1,
    ordersToday: 1185,
    evRiders: 36,
  },
  {
    id: 'dlf5',
    area: 'DLF Phase 5, Golf Course',
    city: 'Gurugram',
    fullAddress: 'The Crest, DLF Phase 5, Sector 54',
    etaMins: 10,
    darkstoreName: 'Gurugram Rapid Hub #18',
    avgSpeedMins: 9.8,
    ordersToday: 1640,
    evRiders: 44,
  },
];

export const NAV_AISLES = [
  { id: 'fruits-veggies', label: 'Fruits & Veggies' },
  { id: 'dairy-bread', label: 'Dairy & Bread' },
  { id: 'munchies', label: 'Munchies' },
  { id: 'cold-drinks', label: 'Cold Drinks' },
  { id: 'instant-food', label: 'Instant Food' },
  { id: 'sweet-cravings', label: 'Bakery' },
  { id: 'personal-care', label: 'Personal Care' },
  { id: 'home-cleaning', label: 'Cleaning' },
];

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'fruits-veggies',
    name: 'Fruits & Veggies',
    subtitle: '180+ fresh picks',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCJwXCtGuswl1K9fHQ8T48DlHtdAwsVZX4bXRSzfToB29zlCwKrWqmLiA2dJziJq-JFaL7VPIeDoRehsqr7MZ4JW8OJ90FFOo7HHa5QiWwK0SKUtwaZ3ZFZR94gnlT9rT4F7F4on6HY9M2zGMC5dL_mey6_7vLFdiMWs5OzPxs5H1DY-Icw5PyKATqpiGI8P3we9ORPewtXXC_hv_f-ba_I9yIssRhFh2v1vWrONl2RaAv78UCWE_3KLw',
    bgTint: 'bg-secondary-fixed/20',
    highlight: true,
  },
  {
    id: 'dairy-bread',
    name: 'Dairy, Bread & Eggs',
    subtitle: 'Farm fresh daily',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuABTVVbi7Sj4M67NbJf0E1Gip_JUb6ktxgqx_ew8uJPrRPXSgB40SK4xc2gZsTEW5HRhQ68huYACBhpUtRiGQXY-8qzpKGtfKs3lMCI3vDAkloiabxdOeuxdsbS3zdDKl6haLTeQfI-XL23VdYGzwpVD8viiVrRZE0FFobSGNIcRw9nblengcVtW1hlcYteVzY2w4i1Eqvx-tPR5vci4X05wYlzJVg_wqkCsYiBKEErQWvxFjwCK47GLQ',
    bgTint: 'bg-primary-fixed/30',
  },
  {
    id: 'munchies',
    name: 'Munchies & Chips',
    subtitle: 'Crisps & nuts',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCFpYyYDKltXppFEW6x5782cJz-6Pq8zJfgOSUXNbK8FYjeRRVgVWHVjd4JavvnDd7h3hkBIXbd-UANKXAUrECHfPrWU_MyoQBU4I9xzqrNhMAO-lV9N43TERm4mL0s1ojFb92XregN_-G4Ur4orU2CTb0ITQN58inlUqdZRyQJe2qWVnBzzsvhg6FqrNGMgz47Q-wrtSibyk1dAAEaqOdBWB7ylE_hsmZpYweQqVPe3BlZzcp9Rofnvg',
    bgTint: 'bg-tertiary-fixed/30',
  },
  {
    id: 'cold-drinks',
    name: 'Cold Drinks & Juices',
    subtitle: 'Chilled in transit',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuClauQZ5PHGjit0osK7myVs3VEz5hjgpUD6pCpPZ8TXOHglGV7BLYPwRQfprPFf8jVFTtQsHjvcwUwMPrreTnw4Xf4xZF0QQ_O4tmriLn0p662WHr3FTilcqj5vcZGFeK2gbSyvwveecBY-xSvKGffez1pJ52F91TVs6QxskA8m_KHkw3sin4HHB6XeN56IZC0gEtoV0O3v2VuJSXPZYGZbZzcYfN3VtaskmKwkr3yo7N5tA-JIe_79Og',
    bgTint: 'bg-secondary-fixed/20',
  },
  {
    id: 'tea-coffee',
    name: 'Tea, Coffee & Health',
    subtitle: 'Single origin',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDePG9-rnxh46qFIDYN5e_Vrk5_-mzxzrLqcLfD_tEYMgeYQ1gRkjZ3RcSEbAWwqqehva6HgKSDwHE8lYG16rvZA_XI9NzQQ5kDfeJZOx5Hlv2ssiI9tRzjjH7SlsUezNGd-RoxRInsmkgLd-bXGolXDBgHHvNoaqUgRsGHlsSieOhxEWTSpKaJFPpr6nH5T-RC6n6rG0zzs6uRsxMqH-BWPUqtdaXdx4qBDKmbFfpcWx5qwKfEdStuFg',
    bgTint: 'bg-primary-fixed/20',
  },
  {
    id: 'instant-food',
    name: 'Instant & Ready-to-Eat',
    subtitle: 'Batter, ramen, soup',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBUlDctPda2GPGwY930EcocdOdSk7ukyrmGzkMus26li36xHRM7HqpIofiFoB-_pl_jqxthuO_4VUPNx_0lLyVGKSuvFGU2ksquhCrfC7rtEiqTqScCiJJGOzUum_oFhAO4OAbnaqazSHzjNDK9zRnc_gLRJBDpMgxYrVSNwobjkca_5T9h-j7PpOdjdkn1YB5aLQUYYbc4pQSvYmMnqhnGgROIiq-n0bCDiPHoTMptlbOkQeaaeYj_pQ',
    bgTint: 'bg-surface-container-high',
  },
  {
    id: 'sweet-cravings',
    name: 'Sweet Cravings',
    subtitle: 'Gelatos & bakes',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDea5mXmvlgssfEUsJcYeQhs5lRf4768eKppxTrAYTBc6-L2G4VuQzabUr0Hjf0I38BNB0XloQyAhw61afUnKbwl7CfqDhLeKS7C8x4Va9cqamDS9KGXlDSDz-VVYDuwuneDaV8XUzUj5Pzo5Mxuo3ZC3MJWWfrauv3vJ1APyJXwkdOdvElQTh16QGcBS3R1GJj5RIDxuLcxhfSKwvuC6RomRocsYUnoEy3AG66C1Z_CQe7LxX6deK8Lw',
    bgTint: 'bg-primary-fixed-dim/30',
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    subtitle: 'Skin, hair & bath',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQoFBECdzOMAxUMJIKTcziYoJoILm4s6h4VnWI-F9oRzlO0V2oaq-gBfMNxg7YGxDBshCjcFdowr40bU0OmlyDkR-nV9L40ufReMDpS5D47XgNCyUtywO_r5nkuBGsQv5mI-oAC9LLCdfvDr-_tRQ7JAGlVtJySRiR3oMeAfuYIiJ6Nf8W6Q8yFoUzyuFRRIVYpTffG3UEn8vJ8KH-91H7gfVV9oPL-wQeH_5i1gLrzjPEGGxqD5gfBQ',
    bgTint: 'bg-tertiary-fixed/20',
  },
  {
    id: 'home-cleaning',
    name: 'Home & Cleaning',
    subtitle: 'Eco detergents',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBsAKXQKlZvqnS-mYtz9mmQOI2JbjydJB_VpFt5H5-8k7IgypgXOc_WZTqfw9nzuRM-B2lhhqI7ZnAAQb417VgaVobEUsnFwLJYqCTK1iBoW17m9pNnMVYtUiY5yDz2-3iLczoKGRMLp2OKZA_XG6aEeFmTErtD2PkURSjMWsJaqLb0tdOyJ1Kjn00Q8R5ZHsVdvD0tu2Txtq8YR3EPDjqaEMX5cx0nOaZUKG0w-Cxgck7Cv1CBqufj4A',
    bgTint: 'bg-surface-container-high',
  },
  {
    id: 'baby-care',
    name: 'Baby Care',
    subtitle: 'Wipes & nutrition',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBm6D_ekVmAOzscgLNzhRG_GaU_v5CH7SAMRl80jiZsnpYsv7TOH6BSF8PlDoOp8lUHkTF14qWw4eahRrP66-4aa1607BrK34K5T2Zd9imB0KUwKJ5PhroLZbXgEvIqa4sSfnBEHQIdTOKJPzlHAgW8i9KDHqemArZrXiqam-chaN6qxeBmZlDMGXUiXax___b6QSaEj4fe9yYwTgVrEIiUe0Tf2vSiqFJiSJCJcZqePzde44lJ-zuvUw',
    bgTint: 'bg-primary-fixed/20',
  },
  {
    id: 'pet-supplies',
    name: 'Pet Supplies',
    subtitle: 'Kibble & treats',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDH3S-t3AuvkrmrfuvCoS_neCPOOO9vqLz2ObIT4-OB6MBfBNcaT9GhWlXzS6flL-znpkNjXRnbq74kzuextaBnKOOnuKGkUVx3B0hgsJI0SN5qnXHYGkyHpEr7bYs45sk5YzaRS6tj2q6S3DEmmE2HRL5hMlCcFE5abAWLfJVwWX6hfKDOjAkCXS8xhFYpoxKejoWuQ0S0rkIM92M7i0-ZAXivyIksXEXhpn0HvoREfroXaFA949PdAw',
    bgTint: 'bg-secondary-fixed/20',
  },
  {
    id: 'late-night',
    name: 'Late Night & Party',
    subtitle: 'Open till 4 AM',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD3-SiuizueH8g9CR73LbiwAYmtFrExd1c6CVfktOr38BaEv0VbjVFqbqvE_duN6z3-g9KvJZ26RMbk-7W995OoJvuJvckvT0CRPlUdlOe8aafMxocplnjQ8D98V6mMK1hffR3C4YvwZTLhNr4-kO6BMyrKS3PgedLKm-fJdFU1IKFSna0A8dZUEhEMQgRWiJ-aDUhpgIB2J1C38vY0lKKzSAI1I5BirgD4ebElm0Kpe1CeDHh_URAZfw',
    bgTint: 'bg-surface-container-highest',
    highlight: true,
  },
];

export const CURATED_MOMENTS: CuratedMoment[] = [
  {
    id: 'late-night',
    badge: '11 PM – 4 AM',
    badgeColor: 'bg-primary text-on-primary',
    title: 'Late Night Cravings',
    subtitle: 'Ice creams, ramen & sodas',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuASz5cxgnVZKv9jOPjYKnDAi1Rf5FefQLnKf3D1kXpS6XtPPOvvaRZcZz9LnQGfbC8FQD_ahln9iwGu8gou_dbBw2v-LHv676z4W86Y44e-b26xyhG9rxSJR1g8p4dShY20ezNnwXzzgmQRyMZdzUX2_qbVeeWKhAEzVMDR9Omt2Y_fvSobK489hholWObo48O_ogZsRSL4io7U-aIpobuXWS6jfjOSGd9FsCKW2Sxer6AD-ocqLiLcwg',
    filterCategory: 'late-night',
  },
  {
    id: 'south-breakfast',
    badge: 'MORNING RUSH',
    badgeColor: 'bg-secondary text-on-secondary',
    title: 'Sunday South Breakfast',
    subtitle: 'ID batter, filter coffee & ghee',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDp1VLc_aCcwcah7BKrVY2jKq6BFQRqr9FcNNTUytckDm3iA6qr32vwRCpf3zWPXzbNh_ogdBtV251qkg43644EUaiRdunZdr5te6kMbqHMpTp1xaL6_sEkNSRoqmIHyQtKdSaLqWBxL5S8pWpd2MHj3ZLZXsBWdeFd1N1g9W26pBZh1gM3rxD0dx-7HDDtg5OiAGAia_A5Vrc1Sey6YdFAuMKMhKYfWlCDkMyiTmud3rlpYhl48N2H3A',
    filterCategory: 'instant-food',
  },
  {
    id: 'wfh-boost',
    badge: 'WFH BOOST',
    badgeColor: 'bg-tertiary text-on-tertiary',
    title: 'Desk Fuel & Protein',
    subtitle: 'Bars, nuts & nootropics',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDU9b3SwCPUHlb__5aMgufjMdSVo5GED3AVwsC9XWLgT2WdSuIjs3P5pobaXYQpSynOtVELxy3csT2b2dzQVJ7fOYRret0RfY0dD-vS7imWs-sKKzLRICRIqouVYOAmHCdqGKCkj5r59kWrvYVXa_76j-yAZFDZ3mXQpr-4a0BPTss5HOuD9YiavWjdPvBaMDpXBZrXG5EwchXsRVOdR4DsDNHSvw8kcv-oO0xoOKaYqRsBm4mWGNfO0Q',
    filterCategory: 'tea-coffee',
  },
  {
    id: 'house-party',
    badge: 'PARTY FIX',
    badgeColor: 'bg-primary-container text-on-primary',
    title: 'Spontaneous House Party',
    subtitle: 'Ice cubes, mixers & dips',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDjKNB-7UHNKkprIdUAPA4kffpTXqY-sDs_pI4fnrcmw8runPhmHLL7mo288N1c8kqN108gZIncePqYTdOxV1VxP_aWftcoPAxeht16trDf3Z0tUSljRMtkVA5MJVgYTNVto4qQKXu0oiWQ3d9hoBuDuVO3ecWHLGfQ2B91YZiifk8s5Nf3GUs_RWa32bMTWavXrG8782vK6lHWqH-OgkAl6nbWUvQFTJKC8SBeyX6RaY8-UrdW1792kg',
    filterCategory: 'munchies',
  },
  {
    id: 'dinner-pinch',
    badge: '15 MIN COOK',
    badgeColor: 'bg-secondary text-on-secondary',
    title: 'Dinner in a Pinch',
    subtitle: 'Peeled garlic, paneer & sauces',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBdoqUETE2LdbgEPCit9_Ql8MFtJBETpLTbgvoN3ftTZlPeQi2Z8mk_v6Pc2TJKSLXxqwRfTjWWJHc_qpYDkyd-cPPWL1XPsoBp_0hlaRfCU70hWtx0QkPlUgVOETyzq3AvwP-BrciYr56n_cfy_ATQwUkH1ZWdsh2Bhq5vOL9QoM3wIcMWjO6DE-HiACMByf28rVfoDgXZbk6hRErtyF9Hq5nu_FoMKOl8w9J7BaKF5RrBcQ-MzZVylQ',
    filterCategory: 'dairy-bread',
  },
];

export const PRODUCTS: Product[] = [
  // POPULAR NEAR YOU (6 items)
  {
    id: 'sku-1',
    name: 'Nandini Pure Farm Curd',
    weight: '500 g',
    price: 28,
    mrp: 32,
    discountBadge: '12% OFF',
    etaMins: 9,
    category: 'dairy-bread',
    section: 'popular',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAtpp_ZIufMl-LAZtXVy4ymiDvgw15TUwvEJh5WUbMQnLgmOiWW3gRJbXox6n3mJia-E8BpfSPw3qcMRrlRc1vCPvyFmEN84jSeZyG1HqS0KDIjadPvbML1SO5p8lcacv_DTExfFZTBi8DQBlIXylIK3mHQBltBnbDW5UAHuhuSpUzOFqpqPXz87jJ4i1KSYDYBDWl-al3bIaDDY5onkvZ7b2A90xwSin3GWw2Oz5bbd4TO0l05Ez3W2Q',
    tags: ['curd', 'dairy', 'milk', 'chilled', 'dahi'],
  },
  {
    id: 'sku-2',
    name: 'Ratnagiri Alphonso Mangoes',
    weight: '6 pcs Box (GI Tag)',
    price: 649,
    mrp: 850,
    discountBadge: '24% OFF',
    etaMins: 10,
    category: 'fruits-veggies',
    section: 'popular',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBbX8-974W9t482YwNy5wC5_sO4_9OiFfPJ5756sjfDtr-UBPklTljMYB_osDGY0oeMF9eLdfjiXqCkPL6zjLVmcm0THSt-_txa7DNqvHMHcHcblad39SJliqUBTjbdI3JM_oFu6LFfIiWzp1dwjkiEL9X2NPevmMH0qhNu3SsNiEbKmTzRV1McwepYmAN3X1TMqLsvfQDM5GhgbWMa9qHUvtpo2lIChFMDbW7cradx9QPTUVr-CAe0Jg',
    tags: ['mango', 'alphonso', 'fruits', 'fresh', 'seasonal'],
  },
  {
    id: 'sku-3',
    name: 'Country Delight Pure Cow Milk',
    weight: '1 Litre Pouch',
    price: 72,
    mrp: 75,
    tagBadge: 'PURE',
    etaMins: 11,
    category: 'dairy-bread',
    section: 'popular',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCoWqH0BEap3tAqOH-UoVPXnWgLbuqI0tUr3YydN5DwKS2xZoBNmIqiSmtOW-cubwL8Lkwy94gjh_Ks0RoyFYoqN8zHNk1ojQPJkPwZiv-Fn0h-RuUYAGey_6l5liKl6bKvRWDbDf45H0m5DGfM83tEwDc9CeAByVjBjLXWE5aI0AcsFtiwd9VdnWnw-ys7UnAFuKANHuzcGg0-kYs5nq3Y_sSAVjaP2oX9c-xzeih948Vrvi4TzpgTqg',
    tags: ['milk', 'chilled milk', 'dairy', 'cow milk'],
  },
  {
    id: 'sku-4',
    name: 'Epigamia Greek Yogurt Blueberry',
    weight: '120 g • High Protein',
    price: 55,
    mrp: 60,
    discountBadge: '8% OFF',
    etaMins: 8,
    category: 'dairy-bread',
    section: 'popular',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBuFRijL4aZtc9BAs0BIn2yzySQJ60Hram48tJ5WrvYv0UAoSNJFMiTYPDU0VM6_nO52YQJ5fgcDpMq1Z8D5pHn47IYhL0d7SITlKu1eK0cX3NzRoEbrZUEztZtkg_HinsW7bTjGiHvWBLM5M5SXpNcVRo5GW3jzfk0URxCPeoe8sPwF34XKrONh8NElcxTrmbmjZNdk0s90LFtv3y5dzfJrTwjCMl71ZmXrACrcXUkT2tj1nRPhDTk4g',
    tags: ['yogurt', 'greek yogurt', 'protein', 'chilled', 'dairy'],
  },
  {
    id: 'sku-5',
    name: 'Sleepy Owl Cold Brew Hazelnut',
    weight: '200 ml • Chilled',
    price: 110,
    mrp: 130,
    discountBadge: '15% OFF',
    etaMins: 11,
    category: 'cold-drinks',
    section: 'popular',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDCvsB2H58lvWDI4EfFpNpR22qNoG-zZUYo1UkAym7WSqU_MKAOK3bhpCuywRZ38ok-gmTIaIeb3EZWnfr6mVsjYgIMAf69m-JLUZXjX1DtNTa8S9A6z4M7VXX5RqZc167E0StzQQfvJPekwjuuQi63-ICyP1DvA479lnGsRRTA_ocWRXs4f4Grp6JImJRQmFSNifcoHEoPSymwHToz-3hh0Un1zARVI2Yr-JZmJEMi4-HLVaSEXj_Yhw',
    tags: ['cold brew', 'coffee', 'chilled', 'beverages', 'hazelnut'],
  },
  {
    id: 'sku-6',
    name: 'Dark Choc Peanut Butter',
    weight: '350 g • Zero Sugar',
    price: 299,
    mrp: 350,
    discountBadge: '14% OFF',
    etaMins: 12,
    category: 'tea-coffee',
    section: 'popular',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCJaspVFTMua1X_H_YAOIYjA4gx32YYtys2UEz1ic4P5i2X3pSU4CT5RZOzTOEMNsIPT75K3eGGuBcBZX1vezPCM-G8q-UjFwx_TUdMJI75w11wSzaJ9LGUd9T58_sRUqJ77z9L0wBjyEUe5aflVwX_AL5Vr8iR26NCfORcEjNNbIE0UaI_3QeATfdv4vPo5jvYp529fzb7E0e2OBMWLefNYDsH8SWkUh36DGHe_dTze-4nCDt5fqK33g',
    tags: ['peanut butter', 'protein', 'breakfast', 'whole truth', 'spread'],
  },

  // FRESH KARNATAKA HARVEST (5 items)
  {
    id: 'fc-1',
    name: 'Organic Tender Coconut',
    weight: 'Pre-cut straw included',
    subtitle: 'Tender & Sweet',
    price: 58,
    mrp: 68,
    etaMins: 10,
    category: 'fruits-veggies',
    section: 'harvest',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBDZImlH9VeCdM9x1ex7qzvOPSHIC0pSNkhKppeppxXLmPDB9g-LsQvGBVgsxR8tZMrvrAcWwHVHtV8LUsDSd4_uyK8XDNeGWEqHRKkUguWHVu3vvnv-sQaIL6D8kTcEbFiKuOPPlY0mkCDY14XRdyjjFrjOldEVLuLMGswnwfK3Nb7kLAhfRHOzQU7SqTgg5xc3rldWFrz_euHHXFShzoGujyMBzgKpDM3j9HwerjWTqXT1njUTOD_Ww',
    tags: ['coconut', 'tender coconut', 'organic', 'fresh', 'drinks'],
  },
  {
    id: 'fc-2',
    name: 'Hydroponic Baby Spinach',
    weight: '200 g punnet',
    subtitle: 'Residue-Free',
    price: 45,
    mrp: 55,
    etaMins: 9,
    category: 'fruits-veggies',
    section: 'harvest',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB65ZcitqHpowgyzFkZ1hzKa4y0pQD58VTD_piDQf3ybCp9Z-uvmi0nxdI0teeOkKZVfeH3YCdY4UvkmpdKTQrzDNHL8kmMYfATvfyw7HGNVIw1GlriOjT-AiQoSG6qWaqmaC-kkIyH7pfEzS2FYY8GbJgUGhl4r7J41X7gIh7T2UXQA-EgJKM4DpJ9JOWaK201suIHKz2yhDCk4X3z4mQpwEzLz1L3WtuzGHUZUPcaZgT3p4OoQfN2rw',
    tags: ['spinach', 'greens', 'hydroponic', 'veggies', 'salad'],
  },
  {
    id: 'fc-3',
    name: 'Royal Gala Apples',
    weight: '4 pcs box',
    subtitle: 'Crisp & Juicy',
    price: 149,
    mrp: 180,
    etaMins: 10,
    category: 'fruits-veggies',
    section: 'harvest',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCRfTkdH--m7oxL6snG9PvZ7FiMICEGtZiiVPCEKCzXLwJJf32JKC-HHi-u0JBM8sKkzwRoUZbaBh_lYy3JgamLokoZNUd5_gL87KznzOBflX-2zZQw1rpJUNJUxKpceK7O3j8ilj3QyfYc145eLXPH3F8gOz9z0pJJSNUiuOCWRStWX9PIFq_u-x4dKzU1YuzjMuCcAvqaz5Ax69IiE3AXD6Hsb-0Nbn6hRaYwf2nUK68xh70-AbTXmg',
    tags: ['apples', 'fruits', 'royal gala', 'fresh'],
  },
  {
    id: 'fc-4',
    name: 'Farm Malai Paneer',
    weight: '200 g vacuum pack',
    subtitle: '100% Buffalo Milk',
    price: 89,
    mrp: 105,
    etaMins: 10,
    category: 'dairy-bread',
    section: 'harvest',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAYVIC1WhoYlMTywKgTiAGsHHXZKW4EjEiaQU1bVyCg7uwjwxLmXsluGMnZRXs-zI4SleG5H9DRuLH7uBocF10JoWSw_Q1H5eYBOXwxpfBAyelLAOc3_oEqqhALFlJE9omA_O1O0R6OeCbwMw5MYoD7bXr5YT_bKbG6RAYHqCnEW6eN1yE0EL8eXDe3ynBg3tBlS6jGRD1XOfrj_3-tmcTTSxhBExP1TsUGMiKNlY068HZ434mNqWlRFg',
    tags: ['paneer', 'dairy', 'protein', 'dinner', 'malai'],
  },
  {
    id: 'fc-5',
    name: 'Raw Sugarcane Juice',
    weight: '300 ml chilled bottle',
    subtitle: 'With Ginger & Lemon',
    price: 49,
    mrp: 60,
    etaMins: 11,
    category: 'cold-drinks',
    section: 'harvest',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBIeq47JrHPyZzZ5kRN-joKn1CCjdL_-IgU8Vt6XKZsZHaxF9MImOOqPmq_ZSbaOqLzms2FZ_MxVL2kZnosQ7uN5llL2glMVmjzmIua5YxclgsnGW7zhXWuwComIDxeXW2Qw51KL8fsYnWACkq2oYu2S3WOtW9Qck2FvrC4oZLjxkbK5A5cRSZWSL7N-tG-tOkjryLpY8sdiYYZHFzfKKWD27fM7b1kacdJwfYF2IXZnfd6h5xcLKqO2g',
    tags: ['sugarcane', 'juice', 'cold drinks', 'chilled'],
  },

  // FLASH DROPS (4 items)
  {
    id: 'fd-1',
    name: 'Ferrero Moments Box (16 pcs)',
    weight: '16 pcs • Gift Pack',
    price: 199,
    mrp: 399,
    discountBadge: '50% OFF',
    etaMins: 10,
    category: 'sweet-cravings',
    section: 'flash',
    stockLeft: 4,
    claimedPercent: 88,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCEGPXfpiAeTV7xBL16FS3yCCfGK910ViH2m8JJ9Qo1bZxSNtSvwCJeLo_nnDtO7Rl0g23AXT9ig1RBbpLjGc6McaJpvwhKMXACKFGysgLlPU6lH_mUNt3eh_MP2fTk-IHLueSXjYYdJO_oVqXtD6CP65kL6vuwIMB2RlRJ-eR08_yr5mw0Z80MbL0Ojs_WeF3LBPFPUnYJL6DBNbvqb_23HqGozkKOD1p3p6lqH_exXv0o7Z7xDL07tA',
    tags: ['chocolate', 'ferrero', 'sweet', 'gift', 'desserts'],
  },
  {
    id: 'fd-2',
    name: 'Blue Tokai Cold Brew (Pack of 4)',
    weight: '4 x 250 ml cans',
    price: 299,
    mrp: 540,
    discountBadge: '45% OFF',
    etaMins: 10,
    category: 'cold-drinks',
    section: 'flash',
    stockLeft: 6,
    claimedPercent: 76,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCFlPiXsnEhGMA0MlRRQBQTx6TvsXNwwQ3L2rM5BWHUnybVNyU99cJyV2IrHPjqtwCijvGL0XUXMgJrPLkTA1LPQqHyzghV92qEW3OU5svFbJNRI7N6ppxmHdI_bq4lgkagkOI0vSdL6XkxQHh5pCyaYTzMBCpxnz9U00p2qzeUJgDRIZuhrKHJu3UvxPFO7vlzJ6JwvU_XLqW6xRaJIs4Yn7Si9EhQeZzVAmZUYTYIOk_tw4ODbx829A',
    tags: ['coffee', 'cold brew', 'blue tokai', 'chilled', 'drinks'],
  },
  {
    id: 'fd-3',
    name: 'Real Thai Coconut Milk (400ml)',
    weight: '400 ml tin',
    price: 125,
    mrp: 210,
    discountBadge: '40% OFF',
    etaMins: 11,
    category: 'instant-food',
    section: 'flash',
    stockLeft: 9,
    claimedPercent: 64,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBgDYht7Jb_ihLPp-AAR2vXtO2ubNOb8S9z0QuEXl93S7OYzC88upF_7_cibVP3GVAlMSINOY5VV0GNVgfiWXgS7NHfK1lWFU1bgFshl9tqJvdGTuaYWP9CWiUuMItHpSz8C6JJJ8bb3mKRO3oaT0hxBlvxVslXBonQ7c9gLQDovXSGH_nFa8h2oX6fTYjeXDKVr-5EBQi9npKi3bFPm63WsM64iWvaI0hUMyGB-EBgGZsX_SPxHUcc7Q',
    tags: ['coconut milk', 'thai', 'curry', 'pantry', 'cooking'],
  },
  {
    id: 'fd-4',
    name: 'Lindt Excellence 85% Cocoa',
    weight: '100 g bar',
    price: 180,
    mrp: 280,
    discountBadge: '35% OFF',
    etaMins: 9,
    category: 'sweet-cravings',
    section: 'flash',
    stockLeft: 3,
    claimedPercent: 91,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDX_9lltrs-u6CdfD4S7vHZDTZWNzf9_V84plwK4ase5Cqchb-a4MDtahQ8FO9_ay5wYxe9LYsdWO7TN8YdzPrkvUvokmf5369GGf_ITmXB4qiOeFu0WWd0yPMhydaY2xogZvPMoH-yN2ueful1pYBXpq5fO8tjX-LC7BzV-Knw28ZkDZDGIL3JrJw2iFTrVtfFTztCH2L8knKNgwG8XVMH_iMdjC5AnVCF9mCVenQMNrGHXR7gZusp1A',
    tags: ['chocolate', 'dark chocolate', 'lindt', 'sweet', 'late night'],
  },

  // EVERYDAY VALUE UNDER ₹199 (6 items)
  {
    id: 'v-1',
    name: 'Maggi 2-Minute Masala Noodles',
    weight: '70 g pack',
    subtitle: '₹14 Only',
    price: 14,
    mrp: 15,
    etaMins: 8,
    category: 'instant-food',
    section: 'value',
    image: '/images/maggi.png',
    tags: ['maggi', 'noodles', 'instant', 'late night', 'snacks'],
  },
  {
    id: 'v-2',
    name: 'Britannia Marie Gold',
    weight: '250 g family pack',
    subtitle: '₹35 Only',
    price: 35,
    mrp: 40,
    etaMins: 9,
    category: 'munchies',
    section: 'value',
    image: '/images/marie-gold.png',
    tags: ['biscuits', 'marie', 'tea', 'snacks', 'munchies'],
  },
  {
    id: 'v-3',
    name: 'Dettol Original Soap',
    weight: '3 x 75 g bars',
    subtitle: '₹99 Pack of 3',
    price: 99,
    mrp: 120,
    etaMins: 10,
    category: 'personal-care',
    section: 'value',
    image: '/images/dettol-soap.png',
    tags: ['soap', 'personal care', 'bath', 'hygiene'],
  },
  {
    id: 'v-4',
    name: "Haldiram's Bhujia Sev",
    weight: '200 g pouch',
    subtitle: '₹48 Only',
    price: 48,
    mrp: 55,
    etaMins: 9,
    category: 'munchies',
    section: 'value',
    image: '/images/haldiram-bhujia.png',
    tags: ['bhujia', 'namkeen', 'haldiram', 'snacks', 'munchies'],
  },
  {
    id: 'v-5',
    name: 'Britannia Toastea Premium Rusk',
    weight: '200 g pack',
    subtitle: '₹50 Only',
    price: 50,
    mrp: 55,
    etaMins: 10,
    category: 'sweet-cravings',
    section: 'value',
    image: '/images/britannia-rusk.png',
    tags: ['rusk', 'bakery', 'tea', 'breakfast', 'britannia'],
  },
  {
    id: 'v-6',
    name: 'Happilo California Almonds',
    weight: '100 g roasted',
    subtitle: '₹169 Only',
    price: 169,
    mrp: 215,
    etaMins: 11,
    category: 'munchies',
    section: 'value',
    image: '/images/happilo-almonds.png',
    tags: ['almonds', 'nuts', 'healthy', 'protein', 'dry fruits'],
  },

  // COMPLEMENTARY AISLE PICKS (so all 12 categories & trending tags have rich coverage)
  {
    id: 'ex-1',
    name: 'Hass Avocado (Imported)',
    weight: '2 pcs • Ready to Eat',
    price: 189,
    mrp: 240,
    discountBadge: '21% OFF',
    etaMins: 10,
    category: 'fruits-veggies',
    section: 'extra',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCvCniCjuMwVid_1BaHY8qt1sXPgiNmTIQG-b3ytTtInSBSwR5lThCcYOVxCdYfomNcn-TMs5x4ec3_16Jk9FQEDe1GODmpvmyWXbwuD29x_JR2iBAR0-DEiGSPAca0zCLwAd4H-9Zc0vUX9uAfqWde5i-iDgyYaPZaOrH8qcvy-ILHFI8agNC8A8tJiNYUsd6ieYaZehsbH5chLoWcsch3Br-95PG1xWpdxtE3bxXQDMNCm6vq5usxvQ',
    tags: ['avocado', 'fruits', 'fresh', 'healthy', 'salad'],
  },
  {
    id: 'ex-2',
    name: 'Artisanal Sourdough & Country Eggs',
    weight: '400 g + 6 eggs',
    price: 215,
    mrp: 250,
    discountBadge: '14% OFF',
    etaMins: 11,
    category: 'dairy-bread',
    section: 'extra',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuABTVVbi7Sj4M67NbJf0E1Gip_JUb6ktxgqx_ew8uJPrRPXSgB40SK4xc2gZsTEW5HRhQ68huYACBhpUtRiGQXY-8qzpKGtfKs3lMCI3vDAkloiabxdOeuxdsbS3zdDKl6haLTeQfI-XL23VdYGzwpVD8viiVrRZE0FFobSGNIcRw9nblengcVtW1hlcYteVzY2w4i1Eqvx-tPR5vci4X05wYlzJVg_wqkCsYiBKEErQWvxFjwCK47GLQ',
    tags: ['sourdough', 'bread', 'eggs', 'bakery', 'breakfast'],
  },
  {
    id: 'ex-3',
    name: 'Belgian Dark Chocolate Gelato Tub',
    weight: '500 ml • Artisanal',
    price: 320,
    mrp: 390,
    discountBadge: '18% OFF',
    etaMins: 9,
    category: 'sweet-cravings',
    section: 'extra',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDea5mXmvlgssfEUsJcYeQhs5lRf4768eKppxTrAYTBc6-L2G4VuQzabUr0Hjf0I38BNB0XloQyAhw61afUnKbwl7CfqDhLeKS7C8x4Va9cqamDS9KGXlDSDz-VVYDuwuneDaV8XUzUj5Pzo5Mxuo3ZC3MJWWfrauv3vJ1APyJXwkdOdvElQTh16QGcBS3R1GJj5RIDxuLcxhfSKwvuC6RomRocsYUnoEy3AG66C1Z_CQe7LxX6deK8Lw',
    tags: ['gelato', 'ice cream', 'chocolate', 'sweet', 'late night', 'gelatofree'],
  },
  {
    id: 'ex-4',
    name: 'Chikmagalur Single-Origin Roast',
    weight: '250 g ground beans',
    price: 279,
    mrp: 325,
    discountBadge: '14% OFF',
    etaMins: 11,
    category: 'tea-coffee',
    section: 'extra',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDePG9-rnxh46qFIDYN5e_Vrk5_-mzxzrLqcLfD_tEYMgeYQ1gRkjZ3RcSEbAWwqqehva6HgKSDwHE8lYG16rvZA_XI9NzQQ5kDfeJZOx5Hlv2ssiI9tRzjjH7SlsUezNGd-RoxRInsmkgLd-bXGolXDBgHHvNoaqUgRsGHlsSieOhxEWTSpKaJFPpr6nH5T-RC6n6rG0zzs6uRsxMqH-BWPUqtdaXdx4qBDKmbFfpcWx5qwKfEdStuFg',
    tags: ['coffee', 'filter coffee', 'chikmagalur', 'tea'],
  },
  {
    id: 'ex-5',
    name: 'Eco Citrus Plant Surface Spray',
    weight: '500 ml bottle',
    price: 159,
    mrp: 199,
    discountBadge: '20% OFF',
    etaMins: 12,
    category: 'home-cleaning',
    section: 'extra',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBsAKXQKlZvqnS-mYtz9mmQOI2JbjydJB_VpFt5H5-8k7IgypgXOc_WZTqfw9nzuRM-B2lhhqI7ZnAAQb417VgaVobEUsnFwLJYqCTK1iBoW17m9pNnMVYtUiY5yDz2-3iLczoKGRMLp2OKZA_XG6aEeFmTErtD2PkURSjMWsJaqLb0tdOyJ1Kjn00Q8R5ZHsVdvD0tu2Txtq8YR3EPDjqaEMX5cx0nOaZUKG0w-Cxgck7Cv1CBqufj4A',
    tags: ['cleaning', 'spray', 'detergent', 'home'],
  },
  {
    id: 'ex-6',
    name: 'Crystal Party Ice Cubes & Salsa Pack',
    weight: '2 kg + 300 g dip',
    price: 175,
    mrp: 220,
    discountBadge: '20% OFF',
    etaMins: 10,
    category: 'late-night',
    section: 'extra',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD3-SiuizueH8g9CR73LbiwAYmtFrExd1c6CVfktOr38BaEv0VbjVFqbqvE_duN6z3-g9KvJZ26RMbk-7W995OoJvuJvckvT0CRPlUdlOe8aafMxocplnjQ8D98V6mMK1hffR3C4YvwZTLhNr4-kO6BMyrKS3PgedLKm-fJdFU1IKFSna0A8dZUEhEMQgRWiJ-aDUhpgIB2J1C38vY0lKKzSAI1I5BirgD4ebElm0Kpe1CeDHh_URAZfw',
    tags: ['ice', 'party', 'salsa', 'late night', 'soda'],
  },
  {
    id: 'ex-7',
    name: 'Vitamin C Botanical Glow Serum',
    weight: '30 ml dropper',
    price: 399,
    mrp: 549,
    discountBadge: '27% OFF',
    etaMins: 11,
    category: 'personal-care',
    section: 'extra',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQoFBECdzOMAxUMJIKTcziYoJoILm4s6h4VnWI-F9oRzlO0V2oaq-gBfMNxg7YGxDBshCjcFdowr40bU0OmlyDkR-nV9L40ufReMDpS5D47XgNCyUtywO_r5nkuBGsQv5mI-oAC9LLCdfvDr-_tRQ7JAGlVtJySRiR3oMeAfuYIiJ6Nf8W6Q8yFoUzyuFRRIVYpTffG3UEn8vJ8KH-91H7gfVV9oPL-wQeH_5i1gLrzjPEGGxqD5gfBQ',
    tags: ['serum', 'skincare', 'vitamin c', 'personal care'],
  },
  {
    id: 'ex-8',
    name: 'Biodegradable Organic Baby Wipes',
    weight: '72 wipes + Fruit Puree',
    price: 149,
    mrp: 185,
    discountBadge: '19% OFF',
    etaMins: 10,
    category: 'baby-care',
    section: 'extra',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBm6D_ekVmAOzscgLNzhRG_GaU_v5CH7SAMRl80jiZsnpYsv7TOH6BSF8PlDoOp8lUHkTF14qWw4eahRrP66-4aa1607BrK34K5T2Zd9imB0KUwKJ5PhroLZbXgEvIqa4sSfnBEHQIdTOKJPzlHAgW8i9KDHqemArZrXiqam-chaN6qxeBmZlDMGXUiXax___b6QSaEj4fe9yYwTgVrEIiUe0Tf2vSiqFJiSJCJcZqePzde44lJ-zuvUw',
    tags: ['baby', 'wipes', 'baby care', 'organic'],
  },
  {
    id: 'ex-9',
    name: 'Grain-Free Puppy Kibble & Dental Chews',
    weight: '1.2 kg pouch',
    price: 449,
    mrp: 520,
    discountBadge: '14% OFF',
    etaMins: 12,
    category: 'pet-supplies',
    section: 'extra',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDH3S-t3AuvkrmrfuvCoS_neCPOOO9vqLz2ObIT4-OB6MBfBNcaT9GhWlXzS6flL-znpkNjXRnbq74kzuextaBnKOOnuKGkUVx3B0hgsJI0SN5qnXHYGkyHpEr7bYs45sk5YzaRS6tj2q6S3DEmmE2HRL5hMlCcFE5abAWLfJVwWX6hfKDOjAkCXS8xhFYpoxKejoWuQ0S0rkIM92M7i0-ZAXivyIksXEXhpn0HvoREfroXaFA949PdAw',
    tags: ['dog', 'cat', 'pet', 'kibble', 'treats'],
  },
];
