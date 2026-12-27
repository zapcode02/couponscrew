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

export const RAKSHABANDHAN_OFFERS_DATA: Offer[] = [
  {
    id: 'rb-amazon-1',
    title: 'Amazon Raksha Bandhan Sale — Up to 70% OFF on Gifts, Electronics & Fashion',
    description: 'Amazon India runs a dedicated Raksha Bandhan sale with up to 70% off on gifts, personalised products, fashion, electronics and rakhis. Special gift delivery options available.',
    discountValue: '70%',
    badgeType: 'UP TO',
    scopeText: 'Raksha Bandhan Sale',
    category: 'Gifts & Electronics',
    isVerified: true,
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in',
    storeSlug: 'amazon-coupon-code',
    validTill: '28 Aug 2026',
    points: ['Up to 70% off on gifts, electronics and fashion', 'Same-day and next-day gift delivery available', 'Special Rakhi gifting store with curated products', 'Extra bank card discounts available'],
  },
  {
    id: 'rb-flipkart-1',
    title: 'Flipkart Raksha Bandhan Sale — Up to 65% OFF on Gadgets & Fashion',
    description: 'Flipkart features Raksha Bandhan special deals on wearables, gadgets, fashion and gift hampers with extra cashback for Flipkart Plus members.',
    discountValue: '65%',
    badgeType: 'UP TO',
    scopeText: 'RakhiDeals',
    category: 'Gadgets & Fashion',
    isVerified: true,
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com',
    storeSlug: 'flipkart-coupon-code',
    validTill: '28 Aug 2026',
    points: ['Up to 65% off on gadgets and fashion gifts', 'Extra 10% cashback with Flipkart Axis Bank card', 'Free gift wrapping on select products', 'No-cost EMI on wearables and electronics'],
  },
  {
    id: 'rb-myntra-1',
    title: 'Myntra Raksha Bandhan Fashion Sale — Up to 60% OFF',
    description: 'Myntra runs a Raksha Bandhan special fashion sale with discounts on ethnic wear, casual clothing, accessories and gift sets for brothers and sisters.',
    discountValue: '60%',
    badgeType: 'UP TO',
    scopeText: 'Rakhi Fashion',
    category: 'Fashion & Ethnic Wear',
    isVerified: true,
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com',
    storeSlug: 'myntra-coupon-code',
    validTill: '28 Aug 2026',
    points: ['Up to 60% off on ethnic and casual wear', 'Special Raksha Bandhan gift sets and combos', 'Extra discount with Myntra Insider status', 'Free delivery on orders above ₹799'],
  },
  {
    id: 'rb-nykaa-1',
    title: 'Nykaa Raksha Bandhan Beauty Gift Sale — Up to 50% OFF',
    description: 'Nykaa offers Raksha Bandhan beauty gift sets, perfume combos and skincare hampers at up to 50% off — perfect gifts for sisters and brothers.',
    discountValue: '50%',
    badgeType: 'UP TO',
    scopeText: 'Rakhi Gifts',
    category: 'Beauty & Gifts',
    isVerified: true,
    brandName: 'Nykaa',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp',
    dealUrl: 'https://www.nykaa.com',
    storeSlug: 'nykaa-coupon-code',
    validTill: '28 Aug 2026',
    points: ['Up to 50% off on beauty gift sets and hampers', 'Special Raksha Bandhan gifting collection', 'Free samples with every order', 'Extra 15% off with verified promo codes'],
  },
  {
    id: 'rb-puma-1',
    title: 'Puma Raksha Bandhan Sale — Up to 45% OFF on Footwear & Sportswear',
    description: 'Puma offers Raksha Bandhan gifting discounts on sports shoes, casual footwear and sportswear — ideal gifts for brothers who love sports.',
    discountValue: '45%',
    badgeType: 'UP TO',
    scopeText: 'Rakhi Sports Gifts',
    category: 'Sports & Footwear',
    isVerified: true,
    brandName: 'Puma',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/puma-logo_m1h9yp.webp',
    dealUrl: 'https://in.puma.com',
    storeSlug: 'puma-coupon-code',
    validTill: '28 Aug 2026',
    points: ['Up to 45% off on sports and casual footwear', 'Great gifting option for brothers who love sports', 'Extra discount with verified CouponsCrew codes', 'Free delivery on orders above ₹999'],
  },
];
