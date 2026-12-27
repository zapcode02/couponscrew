export interface Offer {
  id: string;
  title: string;
  description: string;
  discountValue: string;
  badgeType?: string;
  scopeText: string;
  category: string;
  isVerified: boolean;
  brandName: string;
  brandLogo: string;
  dealUrl: string;
  storeSlug?: string;
  validTill: string;
  points?: string[];
}

export const AMAZONPRIMEDAY_OFFERS_DATA: Offer[] = [
  {
    id: 'apd-amazon-1',
    title: 'Amazon Prime Day Sale — Up to 70% OFF on Electronics, Fashion & More',
    description: 'Amazon Prime Day is one of the biggest shopping events of the year — exclusive to Prime members with up to 70% off on mobiles, electronics, fashion and home products.',
    discountValue: '70%',
    badgeType: 'UP TO',
    scopeText: 'Prime Day',
    category: 'Electronics',
    isVerified: true,
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in',
    storeSlug: 'amazon-coupon-code',
    validTill: '20 Jul 2026',
    points: ['Exclusive deals for Amazon Prime members', 'Up to 70% off on mobiles, electronics and fashion', 'Extra bank card discounts stack on Prime Day prices', '48-hour sale event with new deals every hour'],
  },
  {
    id: 'apd-flipkart-1',
    title: 'Flipkart Big Sale (Prime Day Week) — Up to 60% OFF',
    description: 'Flipkart runs a competing sale during Amazon Prime Day week with up to 60% off on mobiles, fashion and home goods.',
    discountValue: '60%',
    badgeType: 'UP TO',
    scopeText: 'Big Sale',
    category: 'Mobiles & Fashion',
    isVerified: true,
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com',
    storeSlug: 'flipkart-coupon-code',
    validTill: '20 Jul 2026',
    points: ['Competing sale during Prime Day week', 'Up to 60% off on mobiles and tablets', 'Extra 10% cashback with Flipkart Axis Bank card', 'Free delivery on orders above ₹499'],
  },
  {
    id: 'apd-myntra-1',
    title: 'Myntra End of Reason Sale (Prime Day Season) — Up to 55% OFF',
    description: 'Myntra often runs EORS during Amazon Prime Day season with up to 55% off on clothing, footwear and accessories from top brands.',
    discountValue: '55%',
    badgeType: 'UP TO',
    scopeText: 'EORS Deals',
    category: 'Fashion',
    isVerified: true,
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com',
    storeSlug: 'myntra-coupon-code',
    validTill: '20 Jul 2026',
    points: ['Up to 55% off on fashion and accessories', 'Extra discount with Myntra Insider status', 'Free delivery on orders above ₹799', '10,000+ brand sale in one place'],
  },
  {
    id: 'apd-boat-1',
    title: 'boAt Prime Day Deals — Up to 50% OFF on Audio & Wearables',
    description: 'boAt runs special Prime Day discounts on earphones, headphones, smartwatches and speakers — exclusively on Amazon.',
    discountValue: '50%',
    badgeType: 'UP TO',
    scopeText: 'Prime Day Audio',
    category: 'Electronics & Audio',
    isVerified: true,
    brandName: 'boAt',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/boat-logo_pqrmst.webp',
    dealUrl: 'https://www.amazon.in',
    storeSlug: 'boat-coupon-code',
    validTill: '20 Jul 2026',
    points: ['Up to 50% off on boAt earphones and headphones', 'Prime Day exclusive deals not available year-round', 'Extra bank card discount on top of sale price', 'Official boAt store deals on Amazon'],
  },
  {
    id: 'apd-puma-1',
    title: 'Puma Prime Day Sale — Up to 45% OFF on Footwear & Sportswear',
    description: 'Puma runs Amazon Prime Day exclusive deals on sports shoes, casual footwear and sportswear with up to 45% off.',
    discountValue: '45%',
    badgeType: 'UP TO',
    scopeText: 'Prime Day Sports',
    category: 'Sports & Footwear',
    isVerified: true,
    brandName: 'Puma',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/puma-logo_m1h9yp.webp',
    dealUrl: 'https://www.amazon.in',
    storeSlug: 'puma-coupon-code',
    validTill: '20 Jul 2026',
    points: ['Up to 45% off on Puma footwear and sportswear', 'Prime Day exclusive deals on Amazon', 'Extra bank card discount available', 'Free delivery for Prime members'],
  },
];
