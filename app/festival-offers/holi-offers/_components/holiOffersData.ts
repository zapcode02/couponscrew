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

export const HOLI_OFFERS_DATA: Offer[] = [
  {
    id: 'ho-amazon-1',
    title: 'Amazon Holi Sale — Up to 60% OFF on Fashion, Home & Beauty',
    description: 'Amazon India runs a dedicated Holi sale with discounts on fashion, home decor, beauty, personal care and Holi supplies including colours and accessories.',
    discountValue: '60%',
    badgeType: 'UP TO',
    scopeText: 'Holi Sale',
    category: 'Fashion & Beauty',
    isVerified: true,
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in',
    storeSlug: 'amazon-coupon-code',
    validTill: '10 Mar 2026',
    points: ['Up to 60% off on fashion, beauty and home', 'Holi colour and accessories deals', 'Extra bank card discounts available', 'Free delivery on orders above ₹499'],
  },
  {
    id: 'ho-flipkart-1',
    title: 'Flipkart Holi Deals — Up to 65% OFF on Fashion & Electronics',
    description: 'Flipkart features Holi special discounts on fashion, electronics and home products with extra bank card offers stacked on top.',
    discountValue: '65%',
    badgeType: 'UP TO',
    scopeText: 'Holi Deals',
    category: 'Fashion & Electronics',
    isVerified: true,
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com',
    storeSlug: 'flipkart-coupon-code',
    validTill: '10 Mar 2026',
    points: ['Up to 65% off on fashion and electronics', 'Extra 10% instant discount with HDFC Bank card', 'Free delivery above ₹499', 'Exchange offers on old electronics'],
  },
  {
    id: 'ho-myntra-1',
    title: 'Myntra Holi Sale — Up to 55% OFF on Ethnic & Casual Wear',
    description: 'Myntra runs a Holi special fashion sale with discounts on casual wear, ethnic kurtas, white clothes and festive accessories perfect for Holi.',
    discountValue: '55%',
    badgeType: 'UP TO',
    scopeText: 'Holi Fashion',
    category: 'Fashion',
    isVerified: true,
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com',
    storeSlug: 'myntra-coupon-code',
    validTill: '10 Mar 2026',
    points: ['Up to 55% off on festive and casual wear', 'Special Holi white clothes collection', 'Extra discount with Myntra Insider status', 'Free delivery on orders above ₹799'],
  },
  {
    id: 'ho-nykaa-1',
    title: 'Nykaa Holi Beauty Sale — Up to 50% OFF on Skincare & Haircare',
    description: 'Nykaa offers Holi-season discounts on skin protection, haircare and beauty products to help you prepare for and recover from the festival of colours.',
    discountValue: '50%',
    badgeType: 'UP TO',
    scopeText: 'Holi Beauty',
    category: 'Beauty & Skincare',
    isVerified: true,
    brandName: 'Nykaa',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp',
    dealUrl: 'https://www.nykaa.com',
    storeSlug: 'nykaa-coupon-code',
    validTill: '10 Mar 2026',
    points: ['Up to 50% off on skin and hair protection products', 'Special Holi skincare prep and recovery kits', 'Free samples with every order', 'Extra 15% off with verified promo codes'],
  },
  {
    id: 'ho-puma-1',
    title: 'Puma Holi Offers — Up to 40% OFF on Sports & Casual Wear',
    description: 'Puma offers Holi discounts on sports shoes, casual footwear and sportswear — perfect for an active Holi celebration.',
    discountValue: '40%',
    badgeType: 'UP TO',
    scopeText: 'Holi Sports',
    category: 'Sports & Footwear',
    isVerified: true,
    brandName: 'Puma',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/puma-logo_m1h9yp.webp',
    dealUrl: 'https://in.puma.com',
    storeSlug: 'puma-coupon-code',
    validTill: '10 Mar 2026',
    points: ['Up to 40% off on sports and casual footwear', 'Extra discount with verified CouponsCrew codes', 'Free delivery on orders above ₹999', 'Easy 30-day return policy'],
  },
];
