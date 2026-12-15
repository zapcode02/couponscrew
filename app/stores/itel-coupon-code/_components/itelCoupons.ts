export interface Coupon {
  id: string; badge: string; badgeType: string; badgeColor: string; color: string;
  type: string; title: string; description: string; points: string[];
  code: string; verified: string; userType: string; validTill: string;
}

export const ITEL_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: 'FROM ₹14,999',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Itel Coupon Code: City 300 Starting at ₹14,999',
    description: 'Pick up the Itel City 300 smartphone from ₹14,999 for a short time.',
    points: [
      'Start at just ₹14,999 for the City 300.',
      'Scroll smoothly on a 120Hz display backed by a 5G octa-core processor.',
      'View videos and apps on an immersive punch-hole screen.',
      'Handles games, streaming, and multitasking without fuss.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-2',
    badge: 'FROM ₹7,999',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Itel Coupon Code: Zeno 100 Lite Starting at ₹7,999',
    description: 'Get a budget-friendly phone with the Itel Zeno 100 Lite.',
    points: [
      'Pay ₹7,999 for the Zeno 100 Lite.',
      'Look at a 6.6-inch 90Hz screen with 64GB of storage.',
      'Count on a 5,000mAh battery and Military Grade Protection.',
      'Control compatible devices using the built-in infrared feature.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-3',
    badge: 'FROM ₹5,899',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Itel Discount Code: Zeno 20 Max Starting at ₹5,899',
    description: 'The Itel Zeno 20 Max smartphone is available at a low price.',
    points: [
      'Order the Zeno 20 Max for only ₹5,899.',
      'Use a 6.6-inch display and 64GB of storage.',
      'Rely on Military Grade Protection and IP54 durability.',
      'Keep going all day with a 5,000mAh battery.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-4',
    badge: '₹9,999',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Itel Discount Code: Blink Pro Smartwatch for ₹9,999',
    description: 'Move up to a more capable wrist companion with the Itel Blink Pro.',
    points: [
      'The Blink Pro costs ₹9,999.',
      'Check the time and notifications on a 1.5-inch AMOLED display with Bluetooth calling.',
      'Share connectivity through 4G eSIM support.',
      'Track workouts and wear it throughout the day.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-5',
    badge: 'FROM ₹1,299',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Itel Promo Code: Buds Ace ANC Starting at ₹1,299',
    description: 'Block out distractions with Itel Buds Ace ANC earbuds.',
    points: [
      'Buy a pair for ₹1,299.',
      'Cut background noise with 25dB Active Noise Cancellation.',
      'Listen for up to 50 hours in total with the case.',
      'Make clearer calls using AI Environmental Noise Cancellation.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-6',
    badge: 'FROM ₹819',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Itel Promo Code: Roar 54 Pro Starting at ₹819',
    description: 'The Itel Roar 54 Pro wireless earbuds come at a wallet-friendly price.',
    points: [
      'Pay only ₹819 for a pair.',
      'Get as many as 35 hours of total playback.',
      'Charge fast, with 10 minutes giving up to 5 hours of listening.',
      'Switch between two devices through dual pairing.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-7',
    badge: 'FROM ₹13,914',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Itel Deals: 9.5 Kg Washing Machine Starting at ₹13,914',
    description: 'Make laundry day easier with the Itel 9.5 Kg Washing Machine.',
    points: [
      'Get the washing machine for ₹13,914.',
      'Clean clothes with a high-flow waterfall washing system.',
      'Depend on a heavy-duty motor for steady performance.',
      'Wash with 410W of power and spin with 160W.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  }
];
