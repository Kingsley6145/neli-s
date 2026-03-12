import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const SEO = ({ 
  title, 
  description, 
  keywords, 
  image, 
  type = 'website',
  noindex = false 
}) => {
  const location = useLocation();
  const siteUrl = 'https://nelissolutionllc.com';
  const fullUrl = `${siteUrl}${location.pathname}`;
  const defaultImage = `${siteUrl}/og-image.jpg`;
  const defaultTitle = "NELI'S SOLUTION LLC - Professional Accounting & Tax Services in Mobile, AL";
  const defaultDescription = "Professional accounting, tax preparation, bookkeeping, and financial consulting services in Mobile, Alabama. Serving businesses and individuals since 2019. Call (251) 389-7587.";

  const seoTitle = title ? `${title} | NELI'S SOLUTION LLC` : defaultTitle;
  const seoDescription = description || defaultDescription;
  const seoImage = image || defaultImage;
  const seoKeywords = keywords || "accounting services Mobile AL, tax preparation Mobile Alabama, bookkeeping services, financial consulting, tax filing, business accounting, CPA Mobile AL, accounting firm Alabama";

  // Structured Data for LocalBusiness/AccountingService
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "name": "NELI'S SOLUTION LLC",
    "image": seoImage,
    "@id": siteUrl,
    "url": siteUrl,
    "telephone": "+12513897587",
    "email": "info@nelissolutionllc.com",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "3281 WESTERN WOODS DRIVE",
      "addressLocality": "Mobile",
      "addressRegion": "AL",
      "postalCode": "36618",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 30.6944,
      "longitude": -88.0431
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "09:00",
        "closes": "17:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "09:00",
        "closes": "13:00"
      }
    ],
    "sameAs": [],
    "areaServed": [
      {
        "@type": "State",
        "name": "Alabama"
      },
      {
        "@type": "City",
        "name": "Mobile"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Accounting Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Tax Preparation & Filing",
            "description": "Professional tax preparation services for individuals, businesses, and corporations."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Bookkeeping Services",
            "description": "Comprehensive bookkeeping to keep your financial records organized and accurate."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Financial Consulting",
            "description": "Strategic financial advice to help your business grow and make informed decisions."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Compliance & Auditing",
            "description": "Ensure your business meets all regulatory requirements and maintains compliance."
          }
        }
      ]
    },
    "serviceType": [
      "Tax Preparation",
      "Bookkeeping",
      "Financial Consulting",
      "Compliance & Auditing",
      "Business Formation",
      "Payroll Services"
    ],
    "description": seoDescription,
    "foundingDate": "2019",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5",
      "reviewCount": "100"
    }
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{seoTitle}</title>
      <meta name="title" content={seoTitle} />
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={seoKeywords} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:site_name" content="NELI'S SOLUTION LLC" />
      <meta property="og:locale" content="en_US" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default SEO;
