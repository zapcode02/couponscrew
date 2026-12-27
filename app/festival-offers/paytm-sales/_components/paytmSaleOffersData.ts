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

export const PAYTMSALE_OFFERS_DATA: Offer[] = [
  {
    id: 'pt-paytm-1',
    title: 'Paytm Mall Sale — Up to 70% OFF + Cashback on All Orders',
    description: 'Paytm Mall runs promotional sale events with up to 70% off and extra Paytm cashback on electronics, fashion, home and grocery products.',
    discountValue: '70%',
    badgeType: 'UP TO',
    scopeText: 'Paytm Sale',
    category: 'Electronics & Fashion',
    isVerified: true,
    brandName: 'Paytm',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/paytm-logo_qnmrst.webp',
    dealUrl: 'https://paytmmall.com',
    storeSlug: 'paytm-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Up to 70% off on Paytm Mall products', 'Extra Paytm cashback on every order', 'Stack with bank card offers for maximum savings', 'Free delivery on eligible orders'],
  },
  {
    id: 'pt-amazon-1',
    title: 'Amazon Paytm Pay Deals — Up to 60% OFF + Paytm Cashback',
    description: 'Amazon India accepts Paytm as a payment method and runs exclusive cashback offers for Paytm users on top of the regular sale discounts.',
    discountValue: '60%',
    badgeType: 'UP TO',
    scopeText: 'Paytm Cashback',
    category: 'All Categories',
    isVerified: true,
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in',
    storeSlug: 'amazon-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Extra Paytm cashback when paying via Paytm UPI', 'Up to 60% off on sale items', 'Stack cashback with existing sale prices', 'Free delivery on eligible orders'],
  },
  {
    id: 'pt-flipkart-1',
    title: 'Flipkart Paytm Cashback Offers — Up to 65% OFF',
    description: 'Flipkart offers Paytm cashback deals on select products when you pay via Paytm UPI or Paytm wallet during sale events.',
    discountValue: '65%',
    badgeType: 'UP TO',
    scopeText: 'Paytm UPI Deals',
    category: 'Mobiles & Fashion',
    isVerified: true,
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com',
    storeSlug: 'flipkart-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Extra cashback when paying with Paytm UPI', 'Up to 65% off on mobiles and fashion', 'Free delivery above ₹499', 'No-cost EMI available on select products'],
  },
  {
    id: 'pt-swiggy-1',
    title: 'Swiggy Paytm Cashback — Up to 50% OFF on Food Orders',
    description: 'Swiggy offers special Paytm cashback on food delivery orders when you pay via Paytm UPI or Paytm wallet.',
    discountValue: '50%',
    badgeType: 'UP TO',
    scopeText: 'Paytm Food Deals',
    category: 'Food & Dining',
    isVerified: true,
    brandName: 'Swiggy',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787537869/swiggy-logo_n32rt9.webp',
    dealUrl: 'https://www.swiggy.com',
    storeSlug: 'swiggy-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Extra cashback when paying via Paytm on Swiggy', 'Up to 50% off with Swiggy discount codes', 'Free delivery on first order for new users', 'Stack with Swiggy One membership savings'],
  },
  {
    id: 'pt-zomato-1',
    title: 'Zomato Paytm Offers — Up to 40% OFF on Restaurant Orders',
    description: 'Zomato runs Paytm cashback promotions on restaurant food orders when paid via Paytm UPI during special Paytm sale periods.',
    discountValue: '40%',
    badgeType: 'UP TO',
    scopeText: 'Paytm Cashback',
    category: 'Food & Dining',
    isVerified: true,
    brandName: 'Zomato',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787277415/zomato-logo_hldimf.webp',
    dealUrl: 'https://www.zomato.com',
    storeSlug: 'zomato-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Extra cashback with Paytm UPI on Zomato', 'Up to 40% off on restaurant orders', 'Extra discount with Zomato Gold membership', 'Valid at thousands of restaurants across India'],
  },
];
