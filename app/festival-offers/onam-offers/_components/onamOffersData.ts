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

export const ONAM_OFFERS_DATA: Offer[] = [
  {
    id: 'on-amazon-1',
    title: 'Amazon Onam Sale — Up to 70% OFF on Electronics, Fashion & Home',
    description: 'Amazon India runs a dedicated Onam sale with up to 70% off on mobiles, electronics, gold jewellery, traditional sarees, home products and more. Amazon features a special Onam storefront every year.',
    discountValue: '70%',
    badgeType: 'UP TO',
    scopeText: 'Onam Sale',
    category: 'Electronics & Fashion',
    isVerified: true,
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in',
    storeSlug: 'amazon-coupon-code',
    validTill: '26 Aug 2026',
    points: ['Up to 70% off on electronics, fashion and home', 'Special Onam storefront with curated Kerala products', 'Extra bank card discounts stack on Onam sale prices', 'Free delivery on eligible orders above ₹499'],
  },
  {
    id: 'on-flipkart-1',
    title: 'Flipkart Onam Sale — Up to 65% OFF on Mobiles, TVs & Fashion',
    description: 'Flipkart features Onam special deals on mobiles, smart TVs, home appliances and fashion with extra bank card cashback and exchange offers.',
    discountValue: '65%',
    badgeType: 'UP TO',
    scopeText: 'Onam Deals',
    category: 'Mobiles & Home Appliances',
    isVerified: true,
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com',
    storeSlug: 'flipkart-coupon-code',
    validTill: '26 Aug 2026',
    points: ['Up to 65% off on mobiles, TVs and home appliances', 'Extra 10% instant discount with HDFC Bank card', 'No-cost EMI on select products', 'Exchange offers on old electronics'],
  },
  {
    id: 'on-myntra-1',
    title: 'Myntra Onam Sale — Up to 60% OFF on Traditional & Ethnic Wear',
    description: 'Myntra runs an Onam special fashion sale with discounts on traditional Kerala sarees, kasavu sets, ethnic wear and festive accessories for the harvest festival.',
    discountValue: '60%',
    badgeType: 'UP TO',
    scopeText: 'Onam Fashion',
    category: 'Ethnic & Traditional Wear',
    isVerified: true,
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com',
    storeSlug: 'myntra-coupon-code',
    validTill: '26 Aug 2026',
    points: ['Up to 60% off on ethnic and traditional wear', 'Special Onam kasavu and Kerala saree collection', 'Extra discount with Myntra Insider status', 'Free delivery on orders above ₹799'],
  },
  {
    id: 'on-nykaa-1',
    title: 'Nykaa Onam Beauty Sale — Up to 50% OFF on Skincare & Beauty',
    description: 'Nykaa offers Onam season discounts on skincare, haircare and beauty products to help you prepare for the most beautiful festival of South India.',
    discountValue: '50%',
    badgeType: 'UP TO',
    scopeText: 'Onam Beauty',
    category: 'Beauty & Skincare',
    isVerified: true,
    brandName: 'Nykaa',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp',
    dealUrl: 'https://www.nykaa.com',
    storeSlug: 'nykaa-coupon-code',
    validTill: '26 Aug 2026',
    points: ['Up to 50% off on skincare and beauty products', 'Special Onam festive beauty kits', 'Free samples with every order', 'Extra 15% off with verified promo codes'],
  },
  {
    id: 'on-puma-1',
    title: 'Puma Onam Offers — Up to 45% OFF on Sports & Casual Wear',
    description: 'Puma runs Onam season discounts on sports shoes, casual footwear and sportswear with up to 45% off across its Kerala and pan-India collections.',
    discountValue: '45%',
    badgeType: 'UP TO',
    scopeText: 'Onam Sports',
    category: 'Sports & Footwear',
    isVerified: true,
    brandName: 'Puma',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/puma-logo_m1h9yp.webp',
    dealUrl: 'https://in.puma.com',
    storeSlug: 'puma-coupon-code',
    validTill: '26 Aug 2026',
    points: ['Up to 45% off on sports and casual footwear', 'Extra discount with verified CouponsCrew codes', 'Free delivery on orders above ₹999', 'Easy 30-day return policy'],
  },
];
