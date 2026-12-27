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

export const INDEPENDENCEDAY_OFFERS_DATA: Offer[] = [
  {
    id: 'id-amazon-1',
    title: 'Amazon Independence Day Sale — Up to 75% OFF on Electronics, Fashion & More',
    description: 'Amazon India runs a dedicated Independence Day sale every August 15 with up to 75% off on mobiles, electronics, fashion, home products and more. Extra bank card discounts available.',
    discountValue: '75%',
    badgeType: 'UP TO',
    scopeText: 'Independence Sale',
    category: 'Electronics & Fashion',
    isVerified: true,
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in',
    storeSlug: 'amazon-coupon-code',
    validTill: '15 Aug 2026',
    points: ['Up to 75% off on mobiles, electronics and fashion', 'Extra 10% instant discount with select bank cards', 'Free delivery on eligible orders above ₹499', 'Lightning Deals on Independence Day go live at midnight'],
  },
  {
    id: 'id-flipkart-1',
    title: 'Flipkart Independence Day Sale — Up to 70% OFF',
    description: 'Flipkart runs a major Independence Day sale with up to 70% off on mobiles, laptops, TVs, fashion and home products with exchange offers and no-cost EMI.',
    discountValue: '70%',
    badgeType: 'UP TO',
    scopeText: 'Freedom Sale',
    category: 'Mobiles & Electronics',
    isVerified: true,
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com',
    storeSlug: 'flipkart-coupon-code',
    validTill: '15 Aug 2026',
    points: ['Up to 70% off on mobiles and electronics', 'No-cost EMI on select products', 'Extra 10% cashback with Flipkart Axis Bank card', 'Exchange offers on old devices'],
  },
  {
    id: 'id-myntra-1',
    title: 'Myntra Independence Day Fashion Sale — Up to 65% OFF',
    description: 'Myntra features Independence Day special fashion deals with up to 65% off on clothing, footwear and accessories including tricolour-themed collections.',
    discountValue: '65%',
    badgeType: 'UP TO',
    scopeText: 'Independence Fashion',
    category: 'Fashion',
    isVerified: true,
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com',
    storeSlug: 'myntra-coupon-code',
    validTill: '15 Aug 2026',
    points: ['Up to 65% off on fashion and accessories', 'Special Independence Day tricolour collection', 'Extra discount with Myntra Insider status', 'Free delivery on orders above ₹799'],
  },
  {
    id: 'id-puma-1',
    title: 'Puma Independence Day Sale — Up to 50% OFF on Footwear & Sportswear',
    description: 'Puma runs Independence Day discounts on sports shoes, casual footwear and sportswear with up to 50% off across its full catalogue.',
    discountValue: '50%',
    badgeType: 'UP TO',
    scopeText: 'Independence Sports',
    category: 'Sports & Footwear',
    isVerified: true,
    brandName: 'Puma',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/puma-logo_m1h9yp.webp',
    dealUrl: 'https://in.puma.com',
    storeSlug: 'puma-coupon-code',
    validTill: '15 Aug 2026',
    points: ['Up to 50% off on sports and casual footwear', 'Extra discount with verified CouponsCrew codes', 'Free delivery on orders above ₹999', 'Easy 30-day return policy'],
  },
  {
    id: 'id-nykaa-1',
    title: 'Nykaa Independence Day Beauty Sale — Up to 55% OFF on Skincare & Beauty',
    description: 'Nykaa runs an Independence Day beauty sale with up to 55% off on skincare, haircare, makeup and wellness products from top Indian and international brands.',
    discountValue: '55%',
    badgeType: 'UP TO',
    scopeText: 'Independence Beauty',
    category: 'Beauty & Skincare',
    isVerified: true,
    brandName: 'Nykaa',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp',
    dealUrl: 'https://www.nykaa.com',
    storeSlug: 'nykaa-coupon-code',
    validTill: '15 Aug 2026',
    points: ['Up to 55% off on skincare and beauty products', 'Free samples with every order', 'Extra 15% off with verified promo codes', 'Free delivery on orders above ₹499'],
  },
];
