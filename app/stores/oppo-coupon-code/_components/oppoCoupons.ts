export interface Coupon {
  id: string;
  badge: string;
  badgeType: string;
  badgeColor: string;
  color: string;
  type: string;
  title: string;
  description: string;
  points: string[];
  code: string;
  verified: string;
  userType: string;
  validTill: string;
}

export const OPPO_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '₹5,000 OFF',
    badgeType: 'BANK OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'OPPO Coupon Code – Up to ₹5,000 Instant Discount on OPPO Reno & Find Series',
    description: 'Save up to ₹5,000 on OPPO Reno 12 Pro, OPPO F27 Pro+, and Find X series with bank offers.',
    points: [
      'Valid on SBI, HDFC, ICICI, and Kotak Bank cards.',
      'Includes No Cost EMI options up to 9 months.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-2',
    badge: 'UP TO 30% OFF',
    badgeType: 'AUDIO',
    badgeColor: 'bg-[#FF5722]',
    color: '#FF5722',
    type: 'DEAL',
    title: 'Up to 30% OFF on OPPO Enco Buds, Air3 Pro & Pad Air',
    description: 'Grab verified discounts on OPPO Enco wireless earbuds and OPPO tablets.',
    points: [
      '1-year official OPPO India warranty included.',
      'Extra ₹200 off on prepaid UPI orders.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-3',
    badge: '₹500 OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#22C55E]',
    color: '#22C55E',
    type: 'COUPON CODE',
    title: 'Flat ₹500 OFF on OPPO Store Accessories & Chargers',
    description: 'Use this OPPO promo code to save ₹500 on SUPERVOOC chargers, cables, and cases.',
    points: [
      'Minimum order value ₹1,999.',
      'Valid on OPPO India official online store.',
    ],
    code: 'OPPO500',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
];
