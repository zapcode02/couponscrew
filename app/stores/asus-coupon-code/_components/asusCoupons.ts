export interface Coupon {
  id: string; badge: string; badgeType: string; badgeColor: string; color: string;
  type: string; title: string; description: string; points: string[];
  code: string; verified: string; userType: string; validTill: string;
}

export const ASUS_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '20% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'ASUS Coupon Code: Save 20% on TUF Gaming A16',
    description: 'The ASUS TUF Gaming A16 is priced about 20% lower for a limited time.',
    points: [
      'Pay ₹1,24,990 instead of ₹1,55,990.',
      'Get an AMD Ryzen 7 processor paired with an RTX 4050 graphics card.',
      'Play on a 16-inch 144Hz WUXGA display with a 512GB PCIe Gen4 SSD.',
      'A well-rounded pick for gaming, streaming, and multitasking.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-2',
    badge: '6% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'ASUS Coupon Code: Save 6% on ROG Phone 8 Pro',
    description: 'Take a little off the price of the ASUS ROG Phone 8 Pro.',
    points: [
      'Buy it for ₹94,999, down from ₹1,00,999.',
      'Keep roughly 6% of the original price.',
      'Run demanding games on a Snapdragon 8 Gen 3 with 16GB RAM and 512GB storage.',
      'Play longer thanks to the large 5500mAh battery.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-3',
    badge: '5% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'ASUS Discount Code: Save 5% on ROG Phone 8 Pro Edition',
    description: 'The top-tier ROG Phone 8 Pro Edition is available for a bit less.',
    points: [
      'Pay ₹1,19,999 instead of ₹1,25,999.',
      'Save about 5% on the premium version.',
      'Get a Snapdragon 8 Gen 3 chip, 24GB RAM, and 1TB of storage.',
      'Made for players who want maximum gaming power.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-4',
    badge: '11% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'ASUS Discount Code: Save 11% on ROG Phone 5',
    description: 'Pick up the ASUS ROG Phone 5 at a lower price.',
    points: [
      'Order it for ₹49,999 rather than ₹55,999.',
      'Save around 11% on this gaming phone.',
      'Rely on a Snapdragon 888 processor and a 6000mAh battery.',
      'Well suited to long gaming sessions and media.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-5',
    badge: '14% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'ASUS Promo Code: Save 14% on ROG Zephyrus Duo (2026)',
    description: 'Bring more screen space to your gaming setup with a cut in price on the ROG Zephyrus Duo.',
    points: [
      'Get the 2026 model for ₹5,69,990 instead of ₹6,59,990.',
      'Take roughly 14% off this high-end gaming laptop.',
      'Run it on an Intel Core Ultra 9 and an RTX 5070 Ti Laptop GPU.',
      'Built with creators and serious gamers in mind.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-6',
    badge: '18% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'ASUS Promo Code: Save 18% on ROG Zephyrus G16 (2026)',
    description: 'Play at a higher level with a price drop on the 2026 ROG Zephyrus G16.',
    points: [
      'Buy it for ₹4,89,990, compared with ₹5,93,990.',
      'Save about 18% on this flagship laptop.',
      'Power comes from an Intel Core Ultra 9 and RTX 5070 Ti graphics.',
      'Strong performance for games and creative projects.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-7',
    badge: '15% OFF',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'ASUS Voucher Code: Save 15% on ROG Zephyrus G16 (2026)',
    description: 'Another ROG Zephyrus G16 configuration is available at a reduced price.',
    points: [
      'Pay ₹4,29,990 instead of ₹5,03,990.',
      'Save around 15% on this premium model.',
      'Choose an Intel Core Ultra 9 processor with an RTX 5070 Ti GPU.',
      "An ASUS eStore offer that won't last forever."
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-8',
    badge: '10% OFF',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'ASUS Voucher Code: Save 10% on ROG Zephyrus G14',
    description: 'The compact ROG Zephyrus G14 gaming laptop is now cheaper.',
    points: [
      'Get it for ₹1,99,990 rather than ₹2,21,990.',
      'Save about 10% on this premium machine.',
      'Work with an AMD Ryzen 9 processor and an RTX 5060 Laptop GPU.',
      'Useful for gaming, video editing, and AI-powered tasks.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-9',
    badge: '9% OFF',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'ASUS Deals: Save 9% on ROG Zephyrus G16 GU605',
    description: 'Enjoy special pricing on the ROG Zephyrus G16 GU605.',
    points: [
      'Pay ₹3,59,990, reduced from ₹3,95,990.',
      'Save approximately 9% on this high-end laptop.',
      'Play and create with an Intel Core Ultra 9 and an RTX 5080 Laptop GPU.',
      'Engineered for demanding games and professional creative work.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-10',
    badge: 'FLAT 10% OFF',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'ASUS Deals: Flat 10% Off Storewide',
    description: 'Get an instant discount across eligible ASUS products.',
    points: [
      'Receive a flat 10% off selected ASUS orders.',
      'The discount is applied automatically to eligible purchases.',
      'Browse laptops, accessories, and more.',
      'The promotion is available for a limited time.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-11',
    badge: 'FLAT 10% OFF',
    badgeType: 'OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'ASUS Offers: Flat 10% Off Any Order',
    description: 'Lower the cost of your next ASUS purchase with an instant discount.',
    points: [
      'Take a flat 10% off eligible ASUS products.',
      'No extra steps are needed for qualifying orders.',
      'Applies to selected items for a limited period.',
      'A chance to save on ASUS devices.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-12',
    badge: '5% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'ASUS Promo Code: Save 5% on Your Order',
    description: 'Use the current ASUS promo code to trim your total a little more.',
    points: [
      'Apply the ASUS coupon code to get 5% off.',
      'Works on eligible laptops, accessories, and other items.',
      'Enter the promo code at checkout.',
      'Coupon available for a limited time.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-13',
    badge: 'UP TO 20% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'ASUS Promo Code: Up to 20% Off Sitewide',
    description: 'The newest ASUS coupon can bring your total down by up to 20%.',
    points: [
      'Use the ASUS promo code for savings of up to 20%.',
      'Covers computers, accessories, and other eligible products.',
      'Add the code at checkout to see the discount.',
      'The offer is open for a limited period.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-14',
    badge: '10% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'ASUS Coupon Code: Save 10% on Your Purchase',
    description: 'Pick up extra savings with the current ASUS coupon.',
    points: [
      'Enter the ASUS promo code to take 10% off your order.',
      'Valid on selected ASUS products.',
      'Apply the coupon at checkout to claim your discount.',
      'Offered for a limited time only.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  }
];
