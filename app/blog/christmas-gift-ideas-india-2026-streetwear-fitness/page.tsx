import type { Metadata } from 'next';
import ChristmasGiftIdeas2026Blog from './_components/ChristmasGiftIdeas2026Blog';

const TITLE = 'Christmas Gifts India 2026: Streetwear & Fitness Under ₹1,999 | CouponsCrew';
const DESCRIPTION =
  'Christmas gift ideas India 2026 under ₹1,999: Underrated Club hoodies with code CREW10 and QNT gym gifts with CREW7. Order early for delivery before Dec 25.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),

  title: TITLE,
  description: DESCRIPTION,

  keywords: [
    'Christmas gift ideas India 2026',
    'Christmas gifts under 1999 India',
    'Underrated Club coupon code',
    'QNT Sport coupon code',
    'streetwear Christmas gift India',
    'fitness gifts India Christmas',
    'CREW10 coupon code',
    'CREW7 coupon code',
    'Christmas gift guide India',
    'best Christmas gifts India 2026',
  ],

  alternates: {
    canonical: 'https://www.couponscrew.com/blog/christmas-gift-ideas-india-2026-streetwear-fitness',
    languages: {
      'x-default': 'https://www.couponscrew.com/blog/christmas-gift-ideas-india-2026-streetwear-fitness',
      'en-IN': 'https://www.couponscrew.com/blog/christmas-gift-ideas-india-2026-streetwear-fitness',
    },
  },

  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.couponscrew.com/blog/christmas-gift-ideas-india-2026-streetwear-fitness',
    siteName: 'CouponsCrew',
    type: 'article',
    locale: 'en_IN',
    images: [
      {
        url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1797080104/Christmas_Gift_Ideas_India_2026_kptq0y.webp',
        width: 1200,
        height: 630,
        alt: 'Christmas Gift Ideas India 2026: Streetwear & Fitness Gifts Under ₹1,999',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    site: '@couponscrew',
    creator: '@couponscrew',
    images: [
      'https://res.cloudinary.com/dqjlffxja/image/upload/v1797080104/Christmas_Gift_Ideas_India_2026_kptq0y.webp',
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },

  other: {
    'geo.region': 'IN',
    'geo.country': 'IN',
    language: 'en-IN',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      '@id': 'https://www.couponscrew.com/blog/christmas-gift-ideas-india-2026-streetwear-fitness#article',
      headline: 'Christmas Gift Ideas India 2026: Streetwear & Fitness Gifts Under ₹1,999',
      description: DESCRIPTION,
      datePublished: '2026-12-12',
      dateModified: '2026-12-12',
      url: 'https://www.couponscrew.com/blog/christmas-gift-ideas-india-2026-streetwear-fitness',
      image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1797080104/Christmas_Gift_Ideas_India_2026_kptq0y.webp',
      author: {
        '@type': 'Organization',
        name: 'CouponsCrew Editorial Team',
        url: 'https://www.couponscrew.com',
      },
      publisher: {
        '@type': 'Organization',
        '@id': 'https://www.couponscrew.com/#organization',
        name: 'CouponsCrew',
        url: 'https://www.couponscrew.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.couponscrew.com/logo.png',
          width: 200,
          height: 60,
        },
      },
      inLanguage: 'en-IN',
      isPartOf: {
        '@type': 'Blog',
        '@id': 'https://www.couponscrew.com/blog#blog',
        name: 'CouponsCrew Blog',
        url: 'https://www.couponscrew.com/blog',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.couponscrew.com/blog/christmas-gift-ideas-india-2026-streetwear-fitness#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.couponscrew.com/blog' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Christmas Gift Ideas India 2026',
          item: 'https://www.couponscrew.com/blog/christmas-gift-ideas-india-2026-streetwear-fitness',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/blog/christmas-gift-ideas-india-2026-streetwear-fitness#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What are good Christmas gifts under ₹1,999 in India?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Good picks under ₹1,999 are an oversized hoodie or sweatshirt from Underrated Club (use code CREW10 for an extra 10% off), a 500 g QNT Prime Whey tub or a shaker for a gym-goer (code CREW7 gives 7% off), a graphic tee, a cap, or a gym bag.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is there a coupon code for Underrated Club?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Use CREW10 at checkout on Underrated Club to get an extra 10% off on eligible orders.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is there a coupon code for QNT Sport?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Use CREW7 on QNT products to get 7% off.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is a good Christmas gift for someone who goes to the gym?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A small tub of whey protein, a shaker bottle, a gym bag, or a comfortable oversized hoodie for workouts and travel. Pick a flavour that most people like, such as chocolate or coffee, if you are unsure.',
          },
        },
        {
          '@type': 'Question',
          name: 'When should I order Christmas gifts online in India?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Order by around December 18 to 20 to be safe. Delivery to smaller cities can take longer, and popular sizes sell out during year-end sales.',
          },
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ChristmasGiftIdeas2026Blog />
    </>
  );
}
