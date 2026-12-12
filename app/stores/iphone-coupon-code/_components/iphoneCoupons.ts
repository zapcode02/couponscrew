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

export const IPHONE_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: 'FROM ₹2,99,900',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'iPhone Promo Code – iPhone Duo From ₹2,99,900',
    description: 'Buy the foldable iPhone Duo, starting at ₹2,99,900.',
    points: [
      'The iPhone Duo starts at ₹2,99,900.',
      'Has a foldable design and a larger display than other iPhone models.',
      'Available in Star White and Night Sky.',
      'EMI options start at ₹48,817 per month for 6 months, subject to terms.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-2',
    badge: 'FROM ₹1,64,900',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'iPhone Promo Code – iPhone 18 Pro From ₹1,64,900',
    description: 'Buy the iPhone 18 Pro, starting at ₹1,64,900.',
    points: [
      'The iPhone 18 Pro starts at ₹1,64,900.',
      'Has a 48MP Pro Fusion camera system.',
      'Available in Burgundy, Glacier, Silver, and Black.',
      'EMI options start at ₹26,316 per month for 6 months, subject to terms.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-3',
    badge: 'FROM ₹1,49,900',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'iPhone Discount Code – iPhone Air From ₹1,49,900',
    description: 'Buy the thin and lightweight iPhone Air, starting at ₹1,49,900.',
    points: [
      'The iPhone Air starts at ₹1,49,900.',
      'Has a thin, lightweight body.',
      'Available in Sky Blue, Light Gold, Cloud White, and Space Black.',
      'EMI options start at ₹23,817 per month for 6 months, subject to terms.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-4',
    badge: 'FROM ₹89,900',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'iPhone Discount Code – iPhone 16 From ₹89,900',
    description: 'Buy the iPhone 16, starting at ₹89,900.',
    points: [
      'The iPhone 16 starts at ₹89,900.',
      'Has a dual-camera system.',
      'Available in Ultramarine, Teal, Pink, White, and Black.',
      'EMI options start at ₹15,690 per month for 6 months, subject to terms.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
];
