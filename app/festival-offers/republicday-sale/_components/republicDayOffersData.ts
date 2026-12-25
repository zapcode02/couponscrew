export interface Offer {
  id: string;
  brandName: string;
  brandLogo: string;
  dealUrl: string;
  storeSlug?: string;
  category: string;
  badgeType: string;
  discountValue: string;
  scopeText: string;
  title: string;
  description: string;
  points: string[];
  isVerified: boolean;
  usedCount: string;
  validTill: string;
  isExpiringSoon: boolean;
  code?: string;
  userType?: string;
}

export const REPUBLICDAY_OFFERS_DATA: Offer[] = [
  {
    id: 'rd-amazon-1',
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in/',
    storeSlug: 'amazon-coupon-code',
    category: 'ELECTRONICS',
    badgeType: 'UP TO',
    discountValue: '70%',
    scopeText: 'REPUBLIC DAY SALE',
    title: 'Amazon Republic Day Sale — Up to 70% Off on Electronics & More',
    description: 'Celebrate India\'s Republic Day with Amazon\'s mega sale — up to 70% off on electronics, mobiles, fashion and home products.',
    points: [
      'Valid on a wide range of categories including electronics, fashion and home.',
      'Extra bank cashback available on select debit and credit cards.',
      'Free delivery on eligible orders.'
    ],
    isVerified: true,
    usedCount: '14.2k',
    validTill: '31 Jan 2026',
    isExpiringSoon: false,
    code: 'REPUBLIC70',
    userType: 'All Users'
  },
  {
    id: 'rd-flipkart-1',
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com/',
    storeSlug: 'flipkart-coupon-code',
    category: 'ELECTRONICS',
    badgeType: 'UP TO',
    discountValue: '75%',
    scopeText: 'REPUBLIC DAY DEALS',
    title: 'Flipkart Republic Day Sale — Up to 75% Off on Mobiles & Fashion',
    description: 'India\'s biggest online sale returns — Flipkart\'s Republic Day sale offers up to 75% off on mobiles, laptops, fashion and home.',
    points: [
      'Largest discounts of the year on mobiles, laptops, TVs and appliances.',
      'Extra 10% cashback with Flipkart Axis Bank card.',
      'Free shipping on orders above ₹499.'
    ],
    isVerified: true,
    usedCount: '18.5k',
    validTill: '31 Jan 2026',
    isExpiringSoon: false,
    code: 'FLIPRD75',
    userType: 'All Users'
  },
  {
    id: 'rd-myntra-1',
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com/',
    storeSlug: 'myntra-coupon-code',
    category: 'FASHION',
    badgeType: 'UP TO',
    discountValue: '65%',
    scopeText: 'FASHION SALE',
    title: 'Myntra Republic Day Sale — Up to 65% Off on Top Fashion Brands',
    description: 'Shop the Myntra Republic Day sale for up to 65% off on clothing, footwear and accessories from 500+ top brands.',
    points: [
      'Valid on 500+ fashion brands including H&M, Puma, Nike and more.',
      'App-exclusive early access for Myntra Insider members.',
      'Flat 10% extra off with select bank cards.'
    ],
    isVerified: true,
    usedCount: '11.3k',
    validTill: '31 Jan 2026',
    isExpiringSoon: false,
    code: 'MYNTRARD',
    userType: 'All Users'
  },
  {
    id: 'rd-nykaa-1',
    brandName: 'Nykaa',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp',
    dealUrl: 'https://www.nykaa.com/',
    storeSlug: 'nykaa-coupon-code',
    category: 'BEAUTY',
    badgeType: 'UP TO',
    discountValue: '55%',
    scopeText: 'BEAUTY & SKINCARE',
    title: 'Nykaa Republic Day Sale — Up to 55% Off on Beauty & Skincare',
    description: 'Celebrate Republic Day with Nykaa\'s biggest beauty sale — up to 55% off on makeup, skincare, haircare and fragrances.',
    points: [
      'Discounts across skincare, makeup, haircare and luxury fragrances.',
      'Extra cashback on Nykaa app orders.',
      'Free shipping on orders above ₹999.'
    ],
    isVerified: true,
    usedCount: '7.6k',
    validTill: '31 Jan 2026',
    isExpiringSoon: false,
    code: 'NYKRD55',
    userType: 'All Users'
  },
  {
    id: 'rd-puma-1',
    brandName: 'Puma',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/puma-logo_m1h9yp.webp',
    dealUrl: 'https://in.puma.com/',
    storeSlug: 'puma-coupon-code',
    category: 'SPORTS',
    badgeType: 'UP TO',
    discountValue: '50%',
    scopeText: 'SPORTSWEAR',
    title: 'Puma Republic Day Sale — Up to 50% Off on Sportswear & Footwear',
    description: 'Get up to 50% off on Puma sportswear, running shoes and lifestyle footwear this Republic Day.',
    points: [
      'Valid on selected Puma footwear and apparel collections.',
      'Additional 10% off for Puma app users.',
      'Free delivery on orders above ₹999.'
    ],
    isVerified: true,
    usedCount: '5.1k',
    validTill: '31 Jan 2026',
    isExpiringSoon: false,
    code: 'PUMARD50',
    userType: 'All Users'
  },
]
