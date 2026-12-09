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

export const POCO_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '₹4,000 OFF',
    badgeType: 'BANK OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'POCO Coupon Code – Up to ₹4,000 Instant Bank Discount on POCO F & X Series',
    description: 'Get up to ₹4,000 instant discount on POCO F6, POCO X6 Pro, and POCO M6 series smartphones.',
    points: [
      'Valid on SBI, ICICI, and HDFC Bank credit & debit cards.',
      'Available on Flipkart and official POCO partner stores.',
      'Includes No Cost EMI options up to 9 months.',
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
    title: 'Extra ₹3,000 Exchange Bonus on POCO 5G Smartphones',
    description: 'Upgrade to a POCO 5G smartphone and get up to ₹3,000 extra bonus over your old phone exchange value.',
    points: [
      'Instant doorstep evaluation and pickup.',
      'Applicable on select POCO X and F series models.',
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
    title: 'Flat ₹500 OFF on POCO Pad & Audio Accessories',
    description: 'Save flat ₹500 on POCO Pad 5G and POCO Buds with this verified promo code.',
    points: [
      'Minimum cart value ₹5,000.',
      'Valid for both new and existing users.',
    ],
    code: 'POCO500',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
];
