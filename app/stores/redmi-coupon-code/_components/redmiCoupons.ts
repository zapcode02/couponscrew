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

export const REDMI_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '₹3,000 OFF',
    badgeType: 'BANK OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Redmi Coupon Code – Up to ₹3,000 Instant Discount on Redmi Note Series',
    description: 'Save up to ₹3,000 on Redmi Note 14 Pro, Redmi Note 14 Pro+, and Redmi 14C with bank offers.',
    points: [
      'Valid on HDFC, ICICI, and Axis Bank credit cards.',
      'Can be combined with exchange bonus on old smartphones.',
      'Free express shipping on all smartphone orders.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-2',
    badge: 'UP TO 35% OFF',
    badgeType: 'AUDIO',
    badgeColor: 'bg-[#FF5722]',
    color: '#FF5722',
    type: 'DEAL',
    title: 'Up to 35% OFF on Redmi Buds, Power Banks & Smartwatches',
    description: 'Grab verified deals on Redmi Buds 5, Redmi Watch, and fast-charging power banks.',
    points: [
      'Includes 1-year official manufacturer warranty.',
      'Extra ₹200 off on prepaid UPI payments.',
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
    title: 'Flat ₹500 OFF on Redmi Tablets & Accessories',
    description: 'Apply this Redmi promo code to save ₹500 on Redmi Pad SE and official covers.',
    points: [
      'Applicable on orders above ₹8,999.',
      'Valid for all users on Mi.com.',
    ],
    code: 'REDMI500',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
];
