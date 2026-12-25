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

export const VALENTINESDAY_OFFERS_DATA: Offer[] = [
  {
    id: 'vd-amazon-1',
    title: "Amazon Valentine's Day Sale — Up to 70% OFF on Gifts & Jewellery",
    description: "Amazon India runs a dedicated Valentine's Day sale with discounts on jewellery, perfumes, watches, chocolates, flowers and personalised gifts.",
    discountValue: '70%',
    badgeType: 'UP TO',
    scopeText: "Valentine's Sale",
    category: 'Gifts & Jewellery',
    isVerified: true,
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in',
    storeSlug: 'amazon-coupon-code',
    validTill: '14 Feb 2026',
    points: ["Up to 70% off on Valentine's gifts", 'Special deals on jewellery, perfumes and chocolates', 'Extra bank discount on select cards', 'Same-day delivery available in select cities'],
  },
  {
    id: 'vd-flipkart-1',
    title: "Flipkart Valentine's Day Offers — Up to 65% OFF on Fashion & Gifting",
    description: "Flipkart features Valentine's Week deals on fashion, accessories, jewellery, electronics and couple gifting sets with up to 65% off.",
    discountValue: '65%',
    badgeType: 'UP TO',
    scopeText: "Valentine's Week",
    category: 'Fashion & Gifts',
    isVerified: true,
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com',
    storeSlug: 'flipkart-coupon-code',
    validTill: '14 Feb 2026',
    points: ["Valentine's Week sale from Feb 7 to Feb 14", 'Up to 65% off on fashion and accessories', 'Special couple gifting bundles', 'Extra 10% instant discount with HDFC cards'],
  },
  {
    id: 'vd-myntra-1',
    title: "Myntra Valentine's Day Sale — Up to 60% OFF on Date Night Fashion",
    description: "Myntra curates a Valentine's Day fashion edit with discounts on dresses, perfumes, jewellery, handbags and couple outfit sets.",
    discountValue: '60%',
    badgeType: 'UP TO',
    scopeText: 'Date Night Fashion',
    category: 'Fashion',
    isVerified: true,
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com',
    storeSlug: 'myntra-coupon-code',
    validTill: '14 Feb 2026',
    points: ['Curated date night fashion collection', 'Up to 60% off on dresses and ethnic wear', 'Extra discount with Myntra Insider status', 'Free delivery on orders above ₹799'],
  },
  {
    id: 'vd-nykaa-1',
    title: "Nykaa Valentine's Beauty Sale — Up to 50% OFF on Perfumes & Beauty",
    description: "Nykaa runs a Valentine's Day beauty sale with deep discounts on perfumes, skincare gift sets, makeup and luxury beauty products.",
    discountValue: '50%',
    badgeType: 'UP TO',
    scopeText: "Valentine's Beauty",
    category: 'Beauty & Perfumes',
    isVerified: true,
    brandName: 'Nykaa',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp',
    dealUrl: 'https://www.nykaa.com',
    storeSlug: 'nykaa-coupon-code',
    validTill: '14 Feb 2026',
    points: ['Up to 50% off on perfumes and gift sets', 'Special Valentine couples gift bundles', 'Free samples with every order', 'Extra 15% off with Nykaa Pink Friday code'],
  },
  {
    id: 'vd-fnp-1',
    title: "FNP Valentine's Day Gifts — Up to 40% OFF on Flowers & Gift Hampers",
    description: "Ferns N Petals runs Valentine's Day flower and gift hamper deals with discounts on red roses, chocolates, teddy bears and personalised gift boxes.",
    discountValue: '40%',
    badgeType: 'UP TO',
    scopeText: 'Flower & Gift Deals',
    category: 'Gifts & Flowers',
    isVerified: true,
    brandName: 'FNP',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/fnp-logo_z9pqnm.webp',
    dealUrl: 'https://www.fnp.com',
    storeSlug: 'fnp-coupon-code',
    validTill: '14 Feb 2026',
    points: ["Valentine's Week flower and gift deals", 'Up to 40% off on flower bouquets and hampers', 'Same-day and midnight delivery available', 'Personalised gift options at no extra charge'],
  },
];
