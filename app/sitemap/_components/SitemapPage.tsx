'use client';

import React from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  Home,
  Store,
  Package,
  Tag,
  FileText,
  Info,
  Grid3x3,
  type LucideIcon,
} from 'lucide-react';
import Navbar from '../../../src/components/Navbar';
import Footer from '../../../src/components/Footer';

interface SiteLink {
  label: string;
  href: string;
}

interface SiteSection {
  title: string;
  icon: LucideIcon;
  links: SiteLink[];
}

const MAIN_PAGES: SiteLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Stores', href: '/stores' },
  { label: 'Products', href: '/products' },
  { label: 'Festival Offers', href: '/festival-offers' },
  { label: 'Deals', href: '/deals' },
  { label: 'Deals of the Day', href: '/deals-of-the-day' },
  { label: 'Offers', href: '/offers' },
  { label: 'Blog', href: '/blog' },
];

const STORES: SiteLink[] = [
  { label: 'Amazon', href: '/stores/amazon-coupon-code' },
  { label: 'Pepperfry', href: '/stores/pepperfry-coupon-code' },
  { label: 'Myntra', href: '/stores/myntra-coupon-code' },
  { label: 'Flipkart', href: '/stores/flipkart-coupon-code' },
  { label: 'Dominos', href: '/stores/dominos-coupon-code' },
  { label: 'redBus', href: '/stores/red-bus-coupon-code' },
  { label: 'JioMart', href: '/stores/jiomart-coupon-code' },
  { label: 'Puma', href: '/stores/puma-coupon-code' },
  { label: 'Lenskart', href: '/stores/lenskart-coupon-code' },
  { label: 'Hostinger', href: '/stores/hostinger-coupon-code' },
  { label: 'Nykaa', href: '/stores/nykaa-coupon-code' },
  { label: 'Ajio', href: '/stores/ajio-coupon-code' },
  { label: 'MuscleBlaze', href: '/stores/muscleblaze-coupon-code' },
  { label: 'IndiGo', href: '/stores/indigo-coupon-code' },
  { label: 'Rapido', href: '/stores/rapido-coupon-code' },
  { label: 'BookMyShow', href: '/stores/bookmyshow-coupon-code' },
  { label: 'Ola', href: '/stores/ola-coupon-code' },
  { label: 'PW', href: '/stores/pw-coupon-code' },
  { label: 'Zepto', href: '/stores/zepto-coupon-code' },
  { label: 'Blinkit', href: '/stores/blinkit-coupon-code' },
  { label: 'Magicpin', href: '/stores/magicpin-coupon-code' },
  { label: 'KreditBee', href: '/stores/kreditbee-coupon-code' },
  { label: "Levi's", href: '/stores/levis-coupon-code' },
  { label: 'ZEE5', href: '/stores/zee5-coupon-code' },
  { label: 'Uber', href: '/stores/uber-coupon-code' },
  { label: 'UNiDAYS', href: '/stores/unidays-coupon-code' },
  { label: 'H&M', href: '/stores/hm-coupon-code' },
  { label: 'FirstCry', href: '/stores/firstcry-coupon-code' },
  { label: 'Sony Live', href: '/stores/sonyliv-coupon-code' },
  { label: 'Booking.com', href: '/stores/booking-coupon-code' },
  { label: 'Adidas', href: '/stores/adidas-coupon-code' },
  { label: 'FlixBus', href: '/stores/flixbus-coupon-code' },
  { label: 'Lifestyle', href: '/stores/lifestyle-coupon-code' },
  { label: 'Nike', href: '/stores/nike-coupon-code' },
  { label: 'Expedia', href: '/stores/expedia-coupon-code' },
  { label: 'Airbnb', href: '/stores/airbnb-coupon-code' },
  { label: 'Crocs', href: '/stores/crocs-coupon-code' },
  { label: 'Pizza Hut', href: '/stores/pizzahut-coupon-code' },
  { label: 'Samsung', href: '/stores/samsung-coupon-code' },
  { label: 'Vistaprint', href: '/stores/vistaprint-coupon-code' },
  { label: 'Trip.com', href: '/stores/trip-coupon-code' },
  { label: 'IKEA', href: '/stores/ikea-coupon-code' },
  { label: 'Klook', href: '/stores/klook-coupon-code' },
  { label: 'GoDaddy', href: '/stores/godaddy-coupon-code' },
  { label: 'Myprotein', href: '/stores/myprotein-coupon-code' },
  { label: 'Hotels.com', href: '/stores/hotelcom-coupon-code' },
  { label: 'Polki Sarees', href: '/stores/polki-sarees-coupon-code' },
  { label: 'Underrated Club', href: '/stores/underrated-club-coupon-code' },
  { label: 'Skechers', href: '/stores/skechers-coupon-code' },
  { label: 'Wish', href: '/stores/wish-promo-code' },
  { label: 'ACT Fibernet', href: '/stores/act-fibernet-coupon-code' },
  { label: 'Steam', href: '/stores/steam-discount-code' },
  { label: 'IGP', href: '/stores/igp-coupon-code' },
  { label: 'GNC', href: '/stores/gnc-coupon-code' },
  { label: 'Namecheap', href: '/stores/namecheap-coupon-code' },
  { label: 'Lenovo', href: '/stores/lenovo-coupon-code' },
  { label: 'Jockey', href: '/stores/jockey-coupon-code' },
  { label: 'Noise', href: '/stores/noise-coupon-code' },
  { label: 'Qatar Airways', href: '/stores/qatar-airways-promo-code' },
  { label: 'Netflix', href: '/stores/netflix-promo-code' },
  { label: 'Purplle', href: '/stores/purplle-coupon-code' },
  { label: 'Air France', href: '/stores/airfrance-discount-code' },
  { label: 'Burger King', href: '/stores/burgerking-coupon-code' },
  { label: 'Udemy', href: '/stores/udemy-promo-code' },
  { label: 'Beardo', href: '/stores/beardo-coupon-code' },
  { label: 'Plum Goodness', href: '/stores/plumgoodness-coupon-code' },
  { label: 'Man Matters', href: '/stores/manmatters-coupon-code' },
  { label: 'Meesho', href: '/stores/meesho-coupon-code' },
  { label: 'Swiggy', href: '/stores/swiggy-coupon-code' },
  { label: 'Zomato', href: '/stores/zomato-coupon-code' },
  { label: 'Cleartrip', href: '/stores/cleartrip-coupon-code' },
  { label: 'Croma', href: '/stores/croma-coupon-code' },
  { label: 'FNP', href: '/stores/fnp-coupon-code' },
  { label: 'KFC', href: '/stores/kfc-coupon-code' },
  { label: 'Boat', href: '/stores/boat-coupon-code' },
  { label: 'OnePlus', href: '/stores/oneplus-coupon-code' },
  { label: 'Samsung', href: '/stores/samsung-coupon-code' },
  { label: 'Xiaomi', href: '/stores/xiaomi-coupon-code' },
  { label: 'Realme', href: '/stores/realme-coupon-code' },
  { label: 'Redmi', href: '/stores/redmi-coupon-code' },
  { label: 'Oppo', href: '/stores/oppo-coupon-code' },
  { label: 'Vivo', href: '/stores/vivo-coupon-code' },
  { label: 'iQOO', href: '/stores/iqoo-coupon-code' },
  { label: 'Nothing', href: '/stores/nothing-coupon-code' },
  { label: 'Honor', href: '/stores/honor-coupon-code' },
  { label: 'Motorola', href: '/stores/motorola-coupon-code' },
  { label: 'Infinix', href: '/stores/infinix-coupon-code' },
  { label: 'Tecno', href: '/stores/tecno-coupon-code' },
  { label: 'Itel', href: '/stores/itel-coupon-code' },
  { label: 'Poco', href: '/stores/poco-coupon-code' },
  { label: 'Asus', href: '/stores/asus-coupon-code' },
  { label: 'Acer', href: '/stores/acer-coupon-code' },
  { label: 'Huawei', href: '/stores/huawei-coupon-code' },
  { label: 'Asics', href: '/stores/asics-coupon-code' },
  { label: 'QNT Sport', href: '/stores/qntsport-coupon-code' },
  { label: 'Testbook', href: '/stores/testbook-coupon-code' },
  { label: 'Vaybrox', href: '/stores/vaybrox-coupon-code' },
  { label: 'Holguard', href: '/stores/holguard-coupon-code' },
  { label: 'Gentle Coloring', href: '/stores/gentlecoloring-coupon-code' },
  { label: 'iPhone', href: '/stores/iphone-coupon-code' },
  { label: '1xBet', href: '/stores/1xbet-coupon-code' },
];

const STORE_CATEGORIES: SiteLink[] = [
  { label: 'All Store Categories', href: '/stores/categories' },
  { label: 'Fashion', href: '/stores/categories/fashion' },
  { label: 'Beauty', href: '/stores/categories/beauty' },
  { label: 'Exercise & Fitness', href: '/stores/categories/exercise-and-fitness' },
  { label: 'Home & Kitchen', href: '/stores/categories/home-and-kitchen' },
  { label: 'Clothing & Accessories', href: '/stores/categories/clothing-and-accessories' },
  { label: 'Electronics', href: '/stores/categories/electronics' },
  { label: 'Food & Grocery', href: '/stores/categories/food-and-grocery' },
  { label: 'Travel', href: '/stores/categories/travel' },
  { label: 'Education', href: '/stores/categories/education' },
  { label: 'Entertainment', href: '/stores/categories/entertainment' },
  { label: 'Finance', href: '/stores/categories/finance' },
  { label: 'Web Hosting', href: '/stores/categories/web-hosting' },
  { label: 'Health', href: '/stores/categories/health' },
  { label: 'Sports', href: '/stores/categories/sports' },
  { label: 'Software', href: '/stores/categories/software' },
  { label: 'Gaming', href: '/stores/categories/gaming' },
  { label: 'Jewellery', href: '/stores/categories/jewellery' },
  { label: 'Eyewear', href: '/stores/categories/eyewear' },
  { label: 'Furniture', href: '/stores/categories/furniture' },
  { label: 'Gift', href: '/stores/categories/gift' },
];

const PRODUCT_CATEGORIES: SiteLink[] = [
  { label: 'All Product Categories', href: '/products/categories' },
  { label: 'Electronics', href: '/products/categories/electronics' },
  { label: 'Home & Kitchen', href: '/products/categories/home-and-kitchen' },
  { label: 'Health', href: '/products/categories/health' },
  { label: 'Beauty', href: '/products/categories/beauty' },
  { label: 'Sports', href: '/products/categories/sports' },
  { label: 'Toys', href: '/products/categories/toys' },
  { label: 'Software', href: '/products/categories/software' },
  { label: 'Video Games', href: '/products/categories/video-games' },
  { label: 'Pet Supplies', href: '/products/categories/pet-supplies' },
];

const PRODUCTS: SiteLink[] = [
  { label: "Acnos Bangle Watch, Pack of 2", href: '/products/acnos-bangle-watch-pack-of-2' },
  { label: "DEELMO Men's Mandarin Collar Kurta", href: '/products/deelmo-mens-mandarin-collar-kurta' },
  { label: 'Desidiya Moon Crystal Night Light', href: '/products/desidiya-moon-crystal-night-light' },
  { label: 'Minimalist Anti-Pigmentation Kit', href: '/products/minimalist-anti-pigmentation-kit' },
  { label: 'PulGos 15-in-1 Pushup Board', href: '/products/pulgos-15-in-1-pushup-board' },
];

const FESTIVAL_OFFERS_LINKS: SiteLink[] = [
  { label: 'Amazon Great Indian Sale Offers', href: '/festival-offers/amazongreatindiansale-offers' },
  { label: 'Black Friday Offers', href: '/festival-offers/black-friday-offers' },
  { label: "Children's Day Offers", href: '/festival-offers/childrens-day-offers' },
  { label: 'Christmas Offers', href: '/festival-offers/christmas-offers' },
  { label: 'Cyber Monday Offers', href: '/festival-offers/cyber-monday-offers' },
  { label: 'Diwali Offers', href: '/festival-offers/diwali-offers' },
  { label: 'Dussehra Offers', href: '/festival-offers/dusshera-offers' },
  { label: 'Flipkart Big Billion Day Sale Offers', href: '/festival-offers/flipkartbigbilliondaysale-offers' },
  { label: 'Halloween Offers', href: '/festival-offers/halloween-offers' },
  { label: 'New Year Offers', href: '/festival-offers/new-year-offers' },
  { label: 'Super Saturday Offers', href: '/festival-offers/super-saturday-offers' },
  { label: 'Thanksgiving Offers', href: '/festival-offers/thanksgiving-offers' },
  { label: 'Veterans Day Offers', href: '/festival-offers/veterans-day-offers' },
  { label: 'Holi Offers', href: '/festival-offers/holi-offers' },
  { label: 'Raksha Bandhan Sales', href: '/festival-offers/rakshabandhan-sales' },
  { label: 'Onam Offers', href: '/festival-offers/onam-offers' },
  { label: 'Pongal Offers', href: '/festival-offers/pongal-offers' },
  { label: 'Republic Day Sale', href: '/festival-offers/republicday-sale' },
  { label: 'Independence Day Offers', href: '/festival-offers/independenceday-offers' },
  { label: 'Ganesh Chaturthi Offers', href: '/festival-offers/ganeshchaturthi-offers' },
  { label: 'Ramzan Offers', href: '/festival-offers/ramzan-offers' },
  { label: 'Ugadi Offers', href: '/festival-offers/ugadi-offers' },
  { label: "Valentine's Day Offers", href: '/festival-offers/valentines-day-offers' },
  { label: "Women's Day Offers", href: '/festival-offers/womens-day-offers' },
  { label: "Mother's Day Offers", href: '/festival-offers/mothers-day-offers' },
  { label: "Father's Day Offers", href: '/festival-offers/fathers-day-offers' },
  { label: 'Friendship Day Offers', href: '/festival-offers/friendship-day-offers' },
  { label: 'Easter Offers', href: '/festival-offers/easter-offers' },
  { label: 'MLK Day Offers', href: '/festival-offers/mlk-day-offers' },
  { label: 'Memorial Day Offers', href: '/festival-offers/memorial-day-offers' },
  { label: 'Labor Day Offers', href: '/festival-offers/laborday-offers' },
  { label: '4th of July Offers', href: '/festival-offers/4th-of-july-offers' },
  { label: "St. Patrick's Day Offers", href: '/festival-offers/st-patricks-day-offers' },
  { label: 'Amazon Prime Day Offers', href: '/festival-offers/amazonprimeday-offers' },
  { label: 'Back to School Offers', href: '/festival-offers/backtoschool-offers' },
  { label: 'Flash Sales', href: '/festival-offers/flash-sales' },
  { label: 'OMG Sale Offers', href: '/festival-offers/omgsale-offers' },
  { label: 'Paytm Sales', href: '/festival-offers/paytm-sales' },
];

const BLOG_POSTS: SiteLink[] = [
  { label: 'How to Save Money Shopping Online in India', href: '/blog/how-to-save-money-shopping-online-india' },
  { label: 'Best Raksha Bandhan Gift Ideas', href: '/blog/raksha-bandhan-gift-ideas' },
  { label: 'Bigg Boss Season 20: Where to Watch & Best Deals', href: '/blog/bigg-boss-season-20-where-to-watch-deals' },
  { label: 'UPI Is Changing: What ₹2,000+ Payments Mean for Merchants', href: '/blog/upi-changes-2000-payments-merchants-mdr-2026' },
  { label: 'Big Billion Days vs Great Indian Festival 2026: Dates, Bank Offers and Which Sale Is Better', href: '/blog/big-billion-days-vs-amazon-great-indian-festival' },
  { label: "Big Billion Days 2026: Sale Date, Early Access, Bank Offers and Flipkart's Upcoming Sales", href: '/blog/big-billion-days-2026-flipkart-upcoming-sales' },
  { label: 'Amazon Great Indian Festival 2026: Date, SBI Offer & Deals', href: '/blog/amazon-great-indian-festival-2026-upcoming-sales' },
  { label: 'Myntra Big Fashion Festival 2026: Date, Insider Early Access and Bank Offers', href: '/blog/myntra-big-fashion-festival-2026' },
  { label: 'October 2026 Sale Calendar: Amazon, Flipkart, Myntra, Ajio, Nykaa', href: '/blog/october-2026-sale-calendar-india' },
  { label: 'Buy Your Phone Now or Wait for the Sale? Smartphones to Watch in October 2026', href: '/blog/buy-phone-now-or-wait-for-sale-2026' },
  { label: 'No Cost EMI in the Sale: What It Actually Costs and How to Check', href: '/blog/no-cost-emi-real-cost-sale-2026' },
  { label: 'TV, Fridge, Washing Machine: Appliance Buying Guide and How Exchange Offers Work', href: '/blog/appliance-buying-guide-exchange-offer-sale-2026' },
  { label: 'Navratri 2026 Colours: Outfit Deals for All Nine Days', href: '/blog/navratri-2026-colours-outfit-deals' },
  { label: 'Dussehra Shopping Guide 2026: What to Buy & Where to Save', href: '/blog/dussehra-shopping-guide-what-to-buy-where-to-save-2026' },
  { label: 'Karwa Chauth 2026 Shopping Guide: Best Sarees, Makeup & Jewellery Deals', href: '/blog/karwa-chauth-2026-shopping-guide' },
  { label: 'Halloween Shopping in India: Amazon, Myntra & Flipkart Best Picks Under ₹999', href: '/blog/halloween-shopping-india-amazon-myntra-flipkart-under-999' },
  { label: 'November 2026 Festival Calendar India: Dhanteras, Diwali, Bhai Dooj & More', href: '/blog/dhanteras-diwali-november-2026-india-deals' },
  { label: 'Dhanteras 2026: Best Deals on Gold, Electronics & Home Appliances', href: '/blog/dhanteras-2026-best-deals' },
  { label: 'Diwali 2026: Last Minute Deals, Gift Ideas & Offers You Can Still Get Today', href: '/blog/diwali-2026-last-minute-deals-gifts-offers' },
  { label: 'Bhai Dooj 2026: Best Gift Ideas for Brothers & Sisters — Watches, Perfumes & More', href: '/blog/bhai-dooj-2026-best-gift-ideas' },
  { label: 'Myntra Grand Wedding Sale 2026: Shaadi Season Ke Liye Best Deals — Up to 80% OFF', href: '/blog/myntra-grand-wedding-sale-2026' },
  { label: "Ranveer Singh & Aman Gupta Just Launched H.I.M — A Men's Skincare Brand for the Indian Man", href: '/blog/him-science-ranveer-singh-aman-gupta-launch-2026' },
  { label: 'New Year Party at Home 2027: Themes, Food & Savings', href: '/blog/new-year-party-at-home-2027-food-grocery-offers' },
  { label: 'Fitness Resolution 2027: Gym Budget Guide for Beginners', href: '/blog/fitness-resolution-2027-gym-budget-guide' },
];

const COMPANY_LEGAL: SiteLink[] = [
  { label: 'About Us', href: '/about-us' },
  { label: 'Branding', href: '/branding' },
  { label: 'Contact', href: '/contact' },
  { label: 'Partner With Us', href: '/partner-with-us' },
  { label: 'Cities', href: '/cities' },
  { label: 'Gurgaon Deals', href: '/cities/gurgaon-deals' },
  { label: 'Faridabad Deals', href: '/cities/faridabad-deals' },
  { label: 'FAQ', href: '/faqs' },
  { label: 'Feedback', href: '/feedback' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-conditions' },
];

const SECTIONS: SiteSection[] = [
  { title: 'Main Pages', icon: Home, links: MAIN_PAGES },
  { title: 'Stores', icon: Store, links: STORES },
  { title: 'Store Categories', icon: Grid3x3, links: STORE_CATEGORIES },
  { title: 'Product Categories', icon: Grid3x3, links: PRODUCT_CATEGORIES },
  { title: 'Products', icon: Package, links: PRODUCTS },
  { title: 'Festival Offers', icon: Tag, links: FESTIVAL_OFFERS_LINKS },
  { title: 'Blog Posts', icon: FileText, links: BLOG_POSTS },
  { title: 'Company & Legal', icon: Info, links: COMPANY_LEGAL },
];

export default function SitemapPage() {
  return (
    <div className="min-h-screen bg-[#F8F8FF] flex flex-col font-sans antialiased text-[#4A4A6A]">
      <Navbar />

      <main className="flex-1">
        <section className="bg-white border-b border-[#E8E8F0] py-10 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 text-xs md:text-sm text-[#4A4A6A] select-none mb-4">
              <Link href="/" className="hover:text-[#5B4FBE] transition-colors font-medium">Home</Link>
              <ChevronRight size={14} className="text-gray-400" />
              <span className="text-[#5B4FBE] font-semibold">Sitemap</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-black text-[#1A1A2E] tracking-tight">Sitemap</h1>
            <p className="mt-3 max-w-2xl text-sm md:text-base text-[#4A4A6A] leading-relaxed">
              A complete list of every page on CouponsCrew — stores, categories, products, and company pages — all in one place.
            </p>
          </div>
        </section>

        <section className="py-10 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {SECTIONS.map((section) => {
              const Icon = section.icon;
              return (
                <div
                  key={section.title}
                  className="bg-white rounded-2xl border border-[#E8E8F0] shadow-sm p-6"
                >
                  <h2 className="flex items-center gap-2 font-bold text-[#1A1A2E] text-base mb-4 pb-3 border-b border-[#E8E8F0]">
                    <Icon size={18} className="text-[#5B4FBE]" />
                    <span>{section.title}</span>
                    <span className="ml-auto text-[10px] font-black uppercase text-[#5B4FBE] bg-[#F0EEFF] px-2 py-0.5 rounded-full">
                      {section.links.length}
                    </span>
                  </h2>

                  <ul className={`grid gap-x-4 gap-y-1 text-sm ${section.links.length > 10 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-[#4A4A6A] hover:text-[#5B4FBE] hover:pl-1 transition-all leading-8 flex items-center gap-1.5"
                        >
                          <Tag size={11} className="text-gray-300 shrink-0" />
                          <span className="truncate">{link.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
