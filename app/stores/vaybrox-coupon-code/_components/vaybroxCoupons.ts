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

export const VAYBROX_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '10% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'SITEWIDE',
    title: 'Vaybrox Coupon Code – Save 10% on Refurbished Phones & Electronics',
    description: 'Use coupon code SAVE10 at checkout to get a flat 10% off on your Vaybrox order.',
    points: [
      'Save 10% on refurbished phones and electronics.',
      'Valid for all users on eligible products.',
      'Apply the code at checkout before payment.',
      'Great way to save on quality refurbished devices.'
    ],
    code: 'SAVE10',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  }
];
