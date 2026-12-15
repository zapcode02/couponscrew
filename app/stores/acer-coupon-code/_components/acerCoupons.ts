export interface Coupon {
  id: string; badge: string; badgeType: string; badgeColor: string; color: string;
  type: string; title: string; description: string; points: string[];
  code: string; verified: string; userType: string; validTill: string;
}


export const ACER_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '42% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Acer Coupon Code: Save 42% on Nitro 5 Gaming Laptop',
    description: 'Level up your gaming rig with a limited-time price cut on the Acer Nitro 5.',
    points: [
      'Pay ₹1,64,990 instead of ₹2,83,990.',
      'Run games on an Intel Core i7-14650HX and NVIDIA GeForce RTX 5050 8GB graphics.',
      'Handle demanding games and heavy multitasking with ease.',
      'Grab a deal on the latest Nitro series for a short time.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-2',
    badge: '48% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Acer Coupon Code: Save 48% on Predator Trolley Bag',
    description: 'The Acer Predator 25-inch Check-in Trolley Bag is nearly half off.',
    points: [
      'Get it for ₹13,999, reduced from ₹26,999.',
      'Roll smoothly on 360° spinner wheels and lock up with the TSA-approved lock.',
      'Pack for business trips and holidays alike.',
      'Order while promotional stock is available.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-3',
    badge: '45% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Acer Discount Code: Save 45% on Iconia Tab iM10-22',
    description: 'The new Acer Iconia Tab iM10-22 is available at 45% off.',
    points: [
      'Pay ₹21,999 instead of ₹39,999.',
      'View content on a 10.36-inch 2K IPS display with quad speakers.',
      'Get 8GB of RAM for smooth everyday use.',
      'A fit for streaming, studying, and getting work done.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-4',
    badge: '77% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Acer Discount Code: Save 77% on Wireless Mouse',
    description: 'Pick up the Acer Wireless Mouse for much less than its regular price.',
    points: [
      'Pay just ₹348, compared with ₹1,499.',
      'Take advantage of a 77% savings.',
      'Use a lightweight mouse at home or in the office.',
      'Order during this brief accessories sale.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-5',
    badge: '38% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Acer Promo Code: Save 38% on Aspire Pro Laptop',
    description: 'Boost your productivity with a reduced price on the Acer Aspire Pro.',
    points: [
      'Buy it for ₹74,999 instead of ₹1,19,999.',
      'Work faster with an Intel Core Ultra 5 125H processor.',
      'Windows 11 Home and Microsoft Office come included.',
      'A fit for working professionals and students.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-6',
    badge: '42% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Acer Promo Code: Save 42% on MultiLink 11-in-1 USB-C Hub',
    description: "Add more ports to your laptop for less with Acer's MultiLink USB-C Hub.",
    points: [
      'Pay ₹1,449, down from ₹2,499.',
      'Connect 4K HDMI, VGA, Ethernet, and USB devices, with 100W PD charging.',
      "Expand your laptop's connections through a single compact hub.",
      'Handy for the office, travel, and home workspaces.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-7',
    badge: '39% OFF',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Acer Voucher Code: Save 39% on Aspire Pro Laptop',
    description: 'Another Aspire Pro configuration is discounted for a limited time.',
    points: [
      'Purchase it for ₹69,999 rather than ₹1,14,999.',
      'Get an Intel Core Ultra 5 125H processor.',
      'Windows 11 Home and Microsoft Office are part of the package.',
      'A solid choice for business users and day-to-day tasks.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-8',
    badge: '46% OFF',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Acer Voucher Code: Save 46% on Swift Neo Laptop',
    description: 'The Acer Swift Neo delivers premium performance at a lower price.',
    points: [
      'Pay ₹79,999 instead of ₹1,46,999.',
      'Choose an Intel Core Ultra 5 processor with 16GB of RAM.',
      'Get Windows 11 Home and Microsoft Office with it.',
      'Carry a lightweight laptop to the office or on trips.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-9',
    badge: '41% OFF',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Acer Deals: Save 41% on Nitro 5 Pro Gaming Laptop',
    description: 'Boost your gaming setup with a reduced price on the Acer Nitro 5 Pro.',
    points: [
      'Get it for ₹1,54,990 rather than ₹2,61,990.',
      'Count on an Intel Core i7-14650HX and RTX 4050 6GB graphics.',
      'Play smoothly and take on demanding creative work.',
      "Don't wait long, as the gaming laptop deal is time-limited."
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-10',
    badge: 'UP TO 75% OFF',
    badgeType: 'OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Acer Offers: Up to 75% Off Accessories',
    description: 'Reduce the cost of Acer accessories with markdowns of up to 75%.',
    points: [
      'Save as much as 75% on selected accessories.',
      'Browse everyday tech essentials at lower prices.',
      'Savings apply to eligible products for a limited time.',
      'Upgrade your setup without overspending.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-11',
    badge: 'UP TO 75% OFF',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Acer Deals: Backpacks Up to 75% Off',
    description: 'Carry your gear for less with up to 75% off selected Acer backpacks.',
    points: [
      'Take up to 75% off chosen models.',
      'Pick from stylish designs that work well for travel.',
      'Use them for laptops, the office, and daily errands.',
      'Shop within the limited sale window.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-12',
    badge: 'UP TO 50% OFF',
    badgeType: 'OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Acer Offers: Backpacks Up to 50% Off',
    description: 'Save even more on selected Acer backpacks with this separate offer.',
    points: [
      'Get up to 50% off chosen models.',
      'Look for durable bags for school, work, and trips.',
      'Stock is limited, so availability may vary.',
      'This backpack promotion runs for a limited period.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-13',
    badge: 'UP TO 46% OFF',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Acer Deals: Up to 46% Off Monitors',
    description: 'Give your desk a fresh display with Acer monitor discounts.',
    points: [
      'Save up to 46% on selected monitors.',
      'Receive an extra ₹750 off eligible models.',
      'Choose screens for gaming, office tasks, and entertainment.',
      'Buy before the offer ends.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-14',
    badge: 'UP TO 27% OFF',
    badgeType: 'OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Acer Offers: Up to 27% Off OLED Laptops',
    description: 'See richer, more vivid visuals on Acer OLED laptops for less.',
    points: [
      'Take up to 27% off chosen OLED models.',
      'Pair stunning displays with premium performance.',
      'The offer applies only to eligible Acer laptops.',
      'Shop during this limited-time promotion.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-15',
    badge: 'UP TO 24% OFF',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Acer Deals: Up to 24% Off Gaming Monitors',
    description: 'Save on Acer gaming monitors with exclusive markdowns.',
    points: [
      'Get up to 24% off selected gaming displays.',
      'Enjoy smooth gameplay on high-performance screens.',
      'Good for both casual and competitive players.',
      'The offer is valid for a limited time.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  }
];