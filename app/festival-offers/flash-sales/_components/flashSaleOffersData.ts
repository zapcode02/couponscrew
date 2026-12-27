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

export const FLASHSALE_OFFERS_DATA: Offer[] = [
  {
    id: 'fs-amazon-1',
    title: 'Amazon Flash Sale — Up to 80% OFF on Electronics, Fashion & More',
    description: 'Amazon India runs limited-time flash sales with up to 80% off on mobiles, electronics, fashion and home products. Deals go live at midnight and sell out fast.',
    discountValue: '80%',
    badgeType: 'UP TO',
    scopeText: 'Flash Sale',
    category: 'Electronics',
    isVerified: true,
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in',
    storeSlug: 'amazon-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Flash deals go live at midnight', 'Up to 80% off on mobiles and electronics', 'Limited stock — deals sell out quickly', 'Extra bank discounts stack with flash prices'],
  },
  {
    id: 'fs-flipkart-1',
    title: 'Flipkart Flash Sale — Up to 75% OFF on Mobiles & Fashion',
    description: 'Flipkart flash sales offer steep discounts on smartphones, tablets, fashion and home goods for a limited time window — typically 2 to 24 hours.',
    discountValue: '75%',
    badgeType: 'UP TO',
    scopeText: 'Limited Time',
    category: 'Mobiles & Fashion',
    isVerified: true,
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com',
    storeSlug: 'flipkart-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Flash sale prices for 2 to 24 hours only', 'Up to 75% off on mobiles and tablets', 'Extra 10% cashback with Flipkart Axis Bank card', 'Set a price alert to be notified when deals go live'],
  },
  {
    id: 'fs-myntra-1',
    title: 'Myntra Flash Sale — Up to 70% OFF on Fashion & Accessories',
    description: 'Myntra runs End of Reason Sale flash events and limited-time brand flash sales with up to 70% off on clothing, footwear and accessories.',
    discountValue: '70%',
    badgeType: 'UP TO',
    scopeText: 'Fashion Flash',
    category: 'Fashion',
    isVerified: true,
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com',
    storeSlug: 'myntra-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Up to 70% off on top fashion brands', 'Extra discount for Myntra Insider members', 'Flash sale prices last for 24 to 48 hours', 'Free delivery on orders above ₹799'],
  },
  {
    id: 'fs-meesho-1',
    title: 'Meesho Flash Sale — Up to 65% OFF on Budget Fashion & Home',
    description: 'Meesho runs frequent flash sales on budget fashion, ethnic wear, home decor and lifestyle products with discounts that last just a few hours.',
    discountValue: '65%',
    badgeType: 'UP TO',
    scopeText: 'Budget Flash Sale',
    category: 'Fashion & Home',
    isVerified: true,
    brandName: 'Meesho',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/meesho-logo_x9qrtw.webp',
    dealUrl: 'https://www.meesho.com',
    storeSlug: 'meesho-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Frequent flash sales throughout the year', 'Up to 65% off on ethnic wear and home decor', 'Free delivery on most orders', 'Extra cashback for new users'],
  },
  {
    id: 'fs-nykaa-1',
    title: 'Nykaa Flash Sale — Up to 60% OFF on Beauty & Skincare',
    description: 'Nykaa Pink Friday flash sales and brand-day flash events offer steep discounts on beauty, skincare, makeup and personal care products for limited hours.',
    discountValue: '60%',
    badgeType: 'UP TO',
    scopeText: 'Beauty Flash',
    category: 'Beauty & Skincare',
    isVerified: true,
    brandName: 'Nykaa',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp',
    dealUrl: 'https://www.nykaa.com',
    storeSlug: 'nykaa-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Flash sale on luxury and mass-market beauty brands', 'Up to 60% off on skincare and makeup', 'Free gifts with select brand flash purchases', 'Extra 15% off with Nykaa Pink Friday promo code'],
  },
];
