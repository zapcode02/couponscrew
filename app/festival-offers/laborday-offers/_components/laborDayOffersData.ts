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

export const LABORDAY_OFFERS_DATA: Offer[] = [
  {
    id: 'ld-amazon-1',
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in/',
    storeSlug: 'amazon-coupon-code',
    category: 'ELECTRONICS',
    badgeType: 'UP TO',
    discountValue: '70%',
    scopeText: 'ELECTRONICS & MORE',
    title: 'Amazon Labor Day Sale — Up to 70% Off on Top Brands',
    description: 'Shop Amazon\'s Labor Day sale and save up to 70% on electronics, fashion, home essentials, and more from top brands.',
    points: [
      'Valid on a wide range of categories including electronics, fashion and home.',
      'No minimum order value on select items.',
      'Extra bank cashback available on select debit and credit cards.'
    ],
    isVerified: true,
    usedCount: '12.3k',
    validTill: '30 Sep 2026',
    isExpiringSoon: false,
    code: 'LABORDAY70',
    userType: 'All Users'
  },
  {
    id: 'ld-flipkart-1',
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com/',
    storeSlug: 'flipkart-coupon-code',
    category: 'FASHION',
    badgeType: 'UP TO',
    discountValue: '80%',
    scopeText: 'FASHION & LIFESTYLE',
    title: 'Flipkart Labor Day Deals — Up to 80% Off on Fashion & Lifestyle',
    description: 'Grab the best Labor Day offers on Flipkart with up to 80% off on fashion, lifestyle, and home categories.',
    points: [
      'Discounts across fashion, footwear, home decor and accessories.',
      'Extra 10% cashback with Flipkart Axis Bank card.',
      'Free shipping on orders above ₹499.'
    ],
    isVerified: true,
    usedCount: '9.7k',
    validTill: '30 Sep 2026',
    isExpiringSoon: false,
    code: 'FLIPLD80',
    userType: 'All Users'
  },
  {
    id: 'ld-myntra-1',
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com/',
    storeSlug: 'myntra-coupon-code',
    category: 'FASHION',
    badgeType: 'UP TO',
    discountValue: '75%',
    scopeText: 'FASHION',
    title: 'Myntra Labor Day Sale — Up to 75% Off on Top Fashion Brands',
    description: 'Shop the Myntra Labor Day sale for up to 75% off on clothing, footwear and accessories from leading fashion brands.',
    points: [
      'Valid on 500+ fashion brands including H&M, Puma, Nike and more.',
      'App-exclusive early access for Myntra Insider members.',
      'Flat 10% extra off with select bank cards.'
    ],
    isVerified: true,
    usedCount: '8.1k',
    validTill: '30 Sep 2026',
    isExpiringSoon: false,
    code: 'MYNTRALD',
    userType: 'All Users'
  },
  {
    id: 'ld-puma-1',
    brandName: 'Puma',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/puma-logo_m1h9yp.webp',
    dealUrl: 'https://in.puma.com/',
    storeSlug: 'puma-coupon-code',
    category: 'SPORTS',
    badgeType: 'UP TO',
    discountValue: '50%',
    scopeText: 'SPORTSWEAR',
    title: 'Puma Labor Day Offers — Up to 50% Off on Sportswear & Footwear',
    description: 'Celebrate Labor Day with up to 50% off on Puma sportswear, footwear and accessories — shop online and in-store.',
    points: [
      'Valid on selected Puma footwear and apparel collections.',
      'Additional 10% off for Puma app users.',
      'Free delivery on orders above ₹999.'
    ],
    isVerified: true,
    usedCount: '4.2k',
    validTill: '30 Sep 2026',
    isExpiringSoon: false,
    code: 'PUMADAY50',
    userType: 'All Users'
  },
  {
    id: 'ld-adidas-1',
    brandName: 'Adidas',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/adidas-logo_hqwenj.webp',
    dealUrl: 'https://www.adidas.co.in/',
    storeSlug: 'adidas-coupon-code',
    category: 'SPORTS',
    badgeType: 'UP TO',
    discountValue: '40%',
    scopeText: 'SPORTSWEAR',
    title: 'Adidas Labor Day Sale — Up to 40% Off on Shoes & Apparel',
    description: 'Get up to 40% off on Adidas shoes, apparel and accessories this Labor Day — limited period offer valid on select styles.',
    points: [
      'Valid on selected Adidas running, training and lifestyle shoes.',
      'Extra 15% off for adiClub members.',
      'Standard free shipping available on all orders.'
    ],
    isVerified: true,
    usedCount: '3.5k',
    validTill: '30 Sep 2026',
    isExpiringSoon: false,
    code: 'ADIDAY40',
    userType: 'All Users'
  },
]
