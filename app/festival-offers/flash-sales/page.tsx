import type { Metadata } from 'next';
import FlashSaleOffers from './_components/FlashSaleOffers';

export const metadata: Metadata = {
  title: 'Flash Sale Offers 2026 — Best Live Deals, Coupon Codes & Discounts | CouponsCrew',
  description: 'Find the best Flash Sale offers, coupon codes and deals for 2026 on Amazon, Flipkart, Myntra, Meesho and Nykaa. CouponsCrew tracks live and upcoming flash sales with verified promo codes.',
  keywords: ['flash sale 2026', 'flash sale offers', 'flash sale coupon codes', 'amazon flash sale', 'flipkart flash sale', 'myntra flash sale', 'meesho flash sale', 'flash sale deals india'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/flash-sales' },
  openGraph: {
    title: 'Flash Sale Offers 2026 — Best Live Deals, Coupon Codes & Discounts',
    description: 'Find the best Flash Sale offers, coupon codes and deals for 2026. CouponsCrew tracks live and upcoming flash sales with verified promo codes from 500+ top brands.',
    url: 'https://www.couponscrew.com/festival-offers/flash-sales',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520276/Flash_Sale_jl94yd.webp', width: 1200, height: 630, alt: 'Flash Sale Offers 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flash Sale Offers 2026 — Best Live Deals, Coupon Codes & Discounts',
    description: 'Find the best Flash Sale offers, coupon codes and deals for 2026. CouponsCrew tracks live and upcoming flash sales with verified promo codes.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520276/Flash_Sale_jl94yd.webp'],
  },
  robots: { index: true, follow: true },
  other: { 'geo.region': 'IN' },
};

export default function FlashSalesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.couponscrew.com/festival-offers/flash-sales#webpage',
        url: 'https://www.couponscrew.com/festival-offers/flash-sales',
        name: 'Flash Sale Offers 2026 — Best Live Deals, Coupon Codes & Discounts | CouponsCrew',
        description: 'Find the best Flash Sale offers, coupon codes and deals for 2026 on Amazon, Flipkart, Myntra, Meesho and Nykaa.',
        datePublished: '2026-01-01',
        dateModified: '2026-01-01',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website' },
      },
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.couponscrew.com/festival-offers/flash-sales#collection',
        name: 'Flash Sale Offers 2026',
        description: 'A curated collection of the best Flash Sale deals and coupon codes from Amazon, Flipkart, Myntra, Meesho and Nykaa.',
        url: 'https://www.couponscrew.com/festival-offers/flash-sales',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.couponscrew.com/festival-offers/flash-sales#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
          { '@type': 'ListItem', position: 3, name: 'Flash Sale Offers 2026', item: 'https://www.couponscrew.com/festival-offers/flash-sales' },
        ],
      },
      {
          '@type': 'FAQPage',
          '@id': 'https://www.couponscrew.com/festival-offers/flash-sales#faq',
          mainEntity: [
            { '@type': 'Question', name: 'What is a flash sale?', acceptedAnswer: { '@type': 'Answer', text: 'A flash sale is a short, time-limited discount on selected products. It usually lasts a few hours or a day and may end earlier if stock runs out.' } },
            { '@type': 'Question', name: 'How is a flash sale different from a festival sale?', acceptedAnswer: { '@type': 'Answer', text: 'Festival sales follow a calendar, such as Diwali or Republic Day, and run for days or weeks. Flash sales are shorter, can happen at any time, and often cover fewer products.' } },
            { '@type': 'Question', name: 'How often do flash sales happen?', acceptedAnswer: { '@type': 'Answer', text: 'It depends on the store. Some run daily or weekly flash deals, while others run them only around launches or large sales. Each store sets its own timing.' } },
            { '@type': 'Question', name: 'Are flash sale discounts real?', acceptedAnswer: { '@type': 'Answer', text: 'Many are, but not all. Compare the sale price with the product\'s usual price before buying. Price history tools and a quick check on other sites help.' } },
            { '@type': 'Question', name: 'Do I need an app for flash sales?', acceptedAnswer: { '@type': 'Answer', text: 'Some flash sales are app-only, and others run on the website. Apps often give early access or extra offers, so it is worth installing the apps of stores you use.' } },
            { '@type': 'Question', name: 'Can I use a coupon code during a flash sale?', acceptedAnswer: { '@type': 'Answer', text: 'Sometimes. Some flash sale items allow extra coupons or bank offers, while others do not stack with other discounts. Check the terms on the product page.' } },
            { '@type': 'Question', name: 'How do I know if a flash sale coupon code on CouponsCrew is still valid?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Flash sale codes can end quickly, so apply them soon after you find one that suits your order.' } },
          ],
        },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FlashSaleOffers />
    </>
  );
}
