export interface Coupon {
  id: string; badge: string; badgeType: string; badgeColor: string; color: string;
  type: string; title: string; description: string; points: string[];
  code: string; verified: string; userType: string; validTill: string;
}

export const TECNO_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: 'UP TO 35% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Tecno Coupon Code: Up to 35% Off Mobile Phones',
    description: 'Pick up a Tecno smartphone for less with markdowns of up to 35% for a limited time.',
    points: [
      'Save as much as 35% on selected Tecno phones.',
      'Browse popular models such as the Phantom V Flip 2, POP 9, and Camon 30 5G.',
      'Get strong features at prices that stay easy on your budget.',
      'The discount applies only to eligible smartphones while the offer lasts.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-2',
    badge: 'UP TO 30% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Tecno Coupon Code: Up to 30% Off Smartphones',
    description: "Refresh your phone with savings of up to 30% across Tecno's lineup.",
    points: [
      'Take up to 30% off chosen Tecno devices.',
      'Look at models like the Spark Go 3 and Pova 6 Neo 5G, among others.',
      'Pick from storage options including 64GB and 128GB.',
      'Order within the limited offer period.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-3',
    badge: 'UP TO 35% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Tecno Discount Code: Up to 35% Off Pova & Spark Series',
    description: 'Selected Tecno Pova and Spark Series phones carry discounts of up to 35%.',
    points: [
      'Save up to 35% on chosen models in both series.',
      'Claim the deal without entering any coupon code.',
      'Shop the newest phones at reduced prices.',
      'Savings last for a short time on eligible models.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-4',
    badge: 'EXTRA 10% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: "Tecno Discount Code: Extra 10% Bank Discount",
    description: "Add a bank card discount on top of Tecno's smartphone prices.",
    points: [
      'Receive an extra 10% instant discount on qualifying purchases.',
      'Use cards from AU Bank, Federal Bank, IDFC First Bank, RBL Bank, or YES Bank.',
      'Your order must be at least ₹15,000.',
      'The bank discount is capped at ₹10,000.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-5',
    badge: '47% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Tecno Promo Code: Flat 47% Off POP X 5G',
    description: 'The Tecno POP X 5G is available at a deeply reduced price.',
    points: [
      'Pay ₹16,999 for the 6GB+128GB version.',
      'Take advantage of a flat 47% discount for a short period.',
      'Skip the coupon code, because the discount is already applied.',
      'Buy while this promotional price is still live.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-6',
    badge: 'UP TO 25% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Tecno Promo Code: Up to 25% Off Smartphones',
    description: 'Save as much as 25% on selected Tecno smartphones today.',
    points: [
      'Receive up to 25% off eligible phones.',
      'Check out well-liked Pova and Spark Series models.',
      'Upgrade your phone without paying full price.',
      'Act soon, as the promotion is time-limited.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-7',
    badge: 'UP TO 10% OFF',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Tecno Voucher Code: Up to 10% Extra Bank Discount',
    description: 'Eligible bank cards can unlock an additional instant discount on Tecno phones.',
    points: [
      'Get up to an extra 10% off instantly.',
      'The offer works on qualifying credit card transactions.',
      'Pair the bank savings with existing smartphone discounts.',
      'Applies to selected Tecno smartphone purchases.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-8',
    badge: 'GREAT PRICES',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: "Tecno Deals: Pova & Spark Series at Great Prices",
    description: "Explore discounts across Tecno's top-selling Pova and Spark Series phones.",
    points: [
      'Find reduced prices on models in both lineups.',
      'See offers on a range of storage sizes and colors.',
      'Choose a phone that suits work, gaming, and entertainment.',
      'Offers are available for a limited time only.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  }
];
