export interface Coupon {
  id: string; badge: string; badgeType: string; badgeColor: string; color: string;
  type: string; title: string; description: string; points: string[];
  code: string; verified: string; userType: string; validTill: string;
}

export const NOTHING_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '25% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'COUPON',
    title: 'Nothing Coupon Code: Flat 25% Off CMF Phone 1',
    description: 'Pick up the CMF by Nothing Phone 1 for 25% less during this limited-time sale.',
    points: [
      'Take a flat 25% off the 6GB RAM, 128GB storage model.',
      'Get strong performance and a stylish design at a lower price.',
      'The offer applies to eligible purchases for a short time.',
      'Order before the promotion runs out.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-2',
    badge: '14% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'COUPON',
    title: 'Nothing Coupon Code: 14% Off CMF Buds Pro 2',
    description: 'Cut the price of CMF by Nothing Buds Pro 2, which feature Active Noise Cancellation.',
    points: [
      'Receive a flat 14% off the Buds Pro 2.',
      'Block out distractions with up to 50dB Active Noise Cancellation.',
      'Use them for music, gaming sessions, and calls.',
      'The discount is available for a limited time.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-3',
    badge: '8% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'COUPON',
    title: 'Nothing Discount Code: 8% Off CMF Watch Pro',
    description: 'Save 8% on the CMF by Nothing Watch Pro and stack more savings with select cards.',
    points: [
      'Take a flat 8% off the Watch Pro.',
      'Add an extra 10% bank discount using eligible cards.',
      'Keep an eye on your health, workouts, and daily activity.',
      'The smartwatch offer ends soon.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-4',
    badge: '32% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'COUPON',
    title: 'Nothing Discount Code: 32% Off Multiport Charger',
    description: 'The CMF by Nothing Multiport Mobile Charger is available at 32% off.',
    points: [
      'Get a flat 32% discount on the charger.',
      'Earn an extra 5% cashback on eligible purchases.',
      'Power up several devices at once with ease.',
      'Buy while stock lasts.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-5',
    badge: '23% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'COUPON',
    title: 'Nothing Promo Code: 23% Off Smart Watch Pro',
    description: 'Take 23% off the CMF by Nothing Smart Watch Pro.',
    points: [
      'Pay a flat 23% less for the watch.',
      'Receive promotional extras with eligible orders.',
      'Follow workouts, notifications, and health data.',
      'The offer is valid for a limited period.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-6',
    badge: 'EXTRA 20% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'COUPON',
    title: 'Nothing Promo Code: Extra 20% Off Storewide',
    description: 'Get an added 20% off eligible Nothing products.',
    points: [
      'Save another 20% on selected purchases.',
      'The discount works on qualifying items throughout the store.',
      'This promotion runs for a limited time.',
      'Check which products are eligible before you check out.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-7',
    badge: '$20 OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'COUPON',
    title: 'Nothing Coupon Code: $20 Off Any Order',
    description: 'Knock $20 off the total of an eligible Nothing order.',
    points: [
      'Deduct $20 from qualifying orders.',
      'Lower the final cost of your purchase.',
      'The savings are available for a short time.',
      'The coupon applies to eligible products only.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-8',
    badge: '$100 OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'COUPON',
    title: 'Nothing Coupon Code: Save $100 on Orders',
    description: 'Take $100 off selected Nothing purchases.',
    points: [
      'Get an instant $100 discount on eligible orders.',
      'A good fit for premium phones and accessories.',
      'The savings opportunity is limited in time.',
      'Valid on qualifying purchases.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-9',
    badge: 'EXTRA 30% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'COUPON',
    title: 'Nothing Discount Code: Extra 30% Off Purchase',
    description: 'Unlock an additional 30% off on selected Nothing products.',
    points: [
      'Save another 30% on eligible items.',
      'Find savings in selected product categories.',
      'The offer lasts for a limited period.',
      'Shop before the promotion expires.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-10',
    badge: '5% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'COUPON',
    title: 'Nothing Discount Code: 5% Off Your Purchase',
    description: 'Take an extra 5% off qualifying orders.',
    points: [
      'Get 5% off instantly on eligible purchases.',
      'A simple way to reduce your order total.',
      'The discount is valid for a limited time.',
      'Applies to selected products.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-11',
    badge: '25% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'COUPON',
    title: 'Nothing Promo Code: 25% Off Your Purchase',
    description: 'Save 25% on selected Nothing products.',
    points: [
      'Receive a flat 25% off qualifying purchases.',
      'Check out phones and accessories at lower prices.',
      'The promotion is available for a limited time.',
      'Eligible products only.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-12',
    badge: 'UP TO 25% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'COUPON',
    title: 'Nothing Promo Code: Up to 25% Off Storewide',
    description: 'Enjoy savings of up to 25% across selected Nothing products.',
    points: [
      'Take up to 25% off eligible items.',
      'Browse popular devices and accessories.',
      'Promotional pricing is available for a short period.',
      'The offer runs while supplies last.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-13',
    badge: '25% OFF',
    badgeType: 'OFFER',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'DEAL',
    title: 'Nothing Offers: Save 25% on Any Purchase',
    description: 'Get 25% off selected Nothing orders.',
    points: [
      'Save 25% on qualifying purchases.',
      'Look for good prices on phones, earbuds, and accessories.',
      'The offer is open for a limited time.',
      'Valid on selected products only.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-14',
    badge: '20% OFF',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'DEAL',
    title: 'Nothing Deals: Save 20% on All Items',
    description: 'Take 20% off eligible Nothing products.',
    points: [
      'Save 20% on selected items across the lineup.',
      'Shop phones, wearables, and accessories.',
      'The storewide promotion is limited in time.',
      'The discount covers eligible purchases.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-15',
    badge: 'EXTRA 20% OFF',
    badgeType: 'OFFER',
    badgeColor: 'bg-[#1A1A2E]',
    color: '#1A1A2E',
    type: 'DEAL',
    title: 'Nothing Offers: Extra 20% Off Purchase',
    description: 'Get an additional 20% off selected Nothing products.',
    points: [
      'Enjoy an extra 20% off qualifying orders.',
      'Pay less for your favorite Nothing devices.',
      'The promotion is available for a limited time.',
      'Valid on eligible products only.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  }
];
