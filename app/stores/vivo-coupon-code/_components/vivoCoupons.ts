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

export const VIVO_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '₹6,000 OFF',
    badgeType: 'BANK OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vivo Coupon Code – Up to ₹6,000 Instant Bank Discount on Vivo X & V Series',
    description: 'Get up to ₹6,000 instant cashback on Vivo X200, Vivo V40 Pro, and T3 series smartphones.',
    points: [
      'Valid on HDFC, SBI, and ICICI Bank credit cards & EMI.',
      'Applicable on Vivo India e-Store and partner marketplaces.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-2',
    badge: 'UP TO ₹5,000',
    badgeType: 'EXCHANGE',
    badgeColor: 'bg-[#FF5722]',
    color: '#FF5722',
    type: 'DEAL',
    title: 'Extra ₹5,000 Exchange Bonus on Vivo 5G Smartphones',
    description: 'Trade in your old smartphone and get up to ₹5,000 extra exchange bonus on Vivo V and X series.',
    points: [
      'Instant doorstep pickup and evaluation.',
      'Stackable with No Cost EMI up to 12 months.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-3',
    badge: '10% OFF',
    badgeType: 'ACCESSORIES',
    badgeColor: 'bg-[#22C55E]',
    color: '#22C55E',
    type: 'COUPON CODE',
    title: 'Flat 10% OFF on Vivo TWS Earbuds & FlashCharge Adapters',
    description: 'Apply this Vivo promo code to save 10% on Vivo TWS 3e, chargers, and official cases.',
    points: [
      'Valid for all users on Vivo India e-Store.',
      'Free standard shipping across India.',
    ],
    code: 'VIVO10',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
];
