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

export const BACKTOSCHOOL_OFFERS_DATA: Offer[] = [
  {
    id: 'bts-amazon-1',
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in/',
    storeSlug: 'amazon-coupon-code',
    category: 'ELECTRONICS',
    badgeType: 'UP TO',
    discountValue: '70%',
    scopeText: 'BACK TO SCHOOL',
    title: 'Amazon Back to School Sale — Up to 70% Off on School Essentials',
    description: 'Get up to 70% off on school supplies, laptops, stationery, bags, and more during Amazon\'s Back to School sale.',
    points: [
      'Valid on a wide range of school and college essentials.',
      'Extra bank cashback available on select debit and credit cards.',
      'Free delivery on orders above ₹499.'
    ],
    isVerified: true,
    usedCount: '11.2k',
    validTill: '31 Aug 2026',
    isExpiringSoon: false,
    code: 'BTS70',
    userType: 'All Users'
  },
  {
    id: 'bts-flipkart-1',
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com/',
    storeSlug: 'flipkart-coupon-code',
    category: 'LAPTOPS & BAGS',
    badgeType: 'UP TO',
    discountValue: '65%',
    scopeText: 'SCHOOL ESSENTIALS',
    title: 'Flipkart Back to School Deals — Up to 65% Off on Bags, Books & More',
    description: 'Shop Flipkart\'s Back to School sale for up to 65% off on school bags, books, stationery, laptops and accessories.',
    points: [
      'Valid on school bags, stationery, books and laptops.',
      'Extra 10% cashback with Flipkart Axis Bank card.',
      'Free shipping on orders above ₹499.'
    ],
    isVerified: true,
    usedCount: '8.4k',
    validTill: '31 Aug 2026',
    isExpiringSoon: false,
    code: 'FLIPBTS65',
    userType: 'All Users'
  },
  {
    id: 'bts-myntra-1',
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com/',
    storeSlug: 'myntra-coupon-code',
    category: 'FASHION',
    badgeType: 'UP TO',
    discountValue: '60%',
    scopeText: 'SCHOOL FASHION',
    title: 'Myntra Back to School Fashion Sale — Up to 60% Off on Uniforms & Casuals',
    description: 'Shop the Myntra Back to School sale for up to 60% off on school uniforms, casual wear, footwear and accessories.',
    points: [
      'Valid on 500+ fashion brands including H&M, Puma, Nike and more.',
      'App-exclusive early access for Myntra Insider members.',
      'Flat 10% extra off with select bank cards.'
    ],
    isVerified: true,
    usedCount: '7.6k',
    validTill: '31 Aug 2026',
    isExpiringSoon: false,
    code: 'MYNTRABTS',
    userType: 'All Users'
  },
  {
    id: 'bts-puma-1',
    brandName: 'Puma',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/puma-logo_m1h9yp.webp',
    dealUrl: 'https://in.puma.com/',
    storeSlug: 'puma-coupon-code',
    category: 'SPORTS',
    badgeType: 'UP TO',
    discountValue: '50%',
    scopeText: 'FOOTWEAR & BAGS',
    title: 'Puma Back to School Offers — Up to 50% Off on Shoes & Backpacks',
    description: 'Get up to 50% off on Puma school shoes, sports footwear and backpacks — perfect for the new school year.',
    points: [
      'Valid on selected Puma footwear and backpack collections.',
      'Additional 10% off for Puma app users.',
      'Free delivery on orders above ₹999.'
    ],
    isVerified: true,
    usedCount: '4.1k',
    validTill: '31 Aug 2026',
    isExpiringSoon: false,
    code: 'PUMABTS50',
    userType: 'All Users'
  },
  {
    id: 'bts-adidas-1',
    brandName: 'Adidas',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/adidas-logo_hqwenj.webp',
    dealUrl: 'https://www.adidas.co.in/',
    storeSlug: 'adidas-coupon-code',
    category: 'SPORTS',
    badgeType: 'UP TO',
    discountValue: '40%',
    scopeText: 'SCHOOL SHOES',
    title: 'Adidas Back to School Sale — Up to 40% Off on School Shoes & Bags',
    description: 'Get up to 40% off on Adidas school shoes, bags and casual footwear — built for all-day comfort during school hours.',
    points: [
      'Valid on selected Adidas footwear and bags.',
      'Extra 15% off for adiClub members.',
      'Standard free shipping available on all orders.'
    ],
    isVerified: true,
    usedCount: '3.3k',
    validTill: '31 Aug 2026',
    isExpiringSoon: false,
    code: 'ADIBTS40',
    userType: 'All Users'
  },
]
