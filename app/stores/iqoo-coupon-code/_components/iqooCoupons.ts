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

export const IQOO_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '₹4,000 OFF',
    badgeType: 'BANK OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'iQOO Coupon Code – Up to ₹4,000 Instant Bank Discount on iQOO Neo & Z Series',
    description: 'Save up to ₹4,000 on iQOO 13, iQOO Neo 9 Pro, and iQOO Z9s Pro 5G smartphones.',
    points: [
      'Valid on ICICI, HDFC, and SBI credit cards.',
      'Applicable on iQOO e-Store and Amazon India.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-2',
    badge: 'UP TO ₹3,000',
    badgeType: 'EXCHANGE',
    badgeColor: 'bg-[#FF5722]',
    color: '#FF5722',
    type: 'DEAL',
    title: 'Extra ₹3,000 Exchange Bonus on iQOO Flagship 5G Phones',
    description: 'Upgrade to an iQOO 5G gaming smartphone and get up to ₹3,000 extra over your old phone value.',
    points: [
      'Instant doorstep pickup and inspection.',
      'Combine with No Cost EMI up to 9 months.',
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
    title: 'Flat ₹500 OFF on iQOO TWS 1e & Gaming Accessories',
    description: 'Apply this iQOO promo code to save ₹500 on iQOO TWS earbuds and cooling accessories.',
    points: [
      'Valid for all users on iQOO India e-Store.',
      'Free express shipping included.',
    ],
    code: 'IQOO500',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
];
