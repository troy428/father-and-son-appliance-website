import { useEffect } from 'react';

export default function SchemaMarkup() {
  useEffect(() => {
    // Generate JSON-LD for LocalBusiness & Service & Reviews
    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "LocalBusiness",
          "@id": "https://fatherandsonappliances.com/#localbusiness",
          "name": "Father & Son Appliances",
          "alternateName": "Star Father & Son Appliances",
          "image": "https://images.unsplash.com/photo-1545173168-9f1947eebd01?auto=format&fit=crop&w=800&q=80",
          "telephone": "+1-313-382-3888",
          "url": "https://fatherandsonappliances.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "2463 Oakwood Blvd",
            "addressLocality": "Melvindale",
            "addressRegion": "MI",
            "postalCode": "48122",
            "addressCountry": "US"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 42.2794,
            "longitude": -83.1819
          },
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "09:00",
              "closes": "18:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": "Saturday",
              "opens": "09:00",
              "closes": "17:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": "Sunday",
              "opens": "Closed",
              "closes": "Closed"
            }
          ],
          "priceRange": "$$",
          "sameAs": [
            "https://www.facebook.com/people/Star-Father-Son-Appliance/100063991206121/"
          ],
          "areaServed": [
            { "@type": "AdministrativeArea", "name": "Melvindale" },
            { "@type": "AdministrativeArea", "name": "Dearborn" },
            { "@type": "AdministrativeArea", "name": "Taylor" },
            { "@type": "AdministrativeArea", "name": "Allen Park" },
            { "@type": "AdministrativeArea", "name": "Southgate" },
            { "@type": "AdministrativeArea", "name": "Wyandotte" },
            { "@type": "AdministrativeArea", "name": "Lincoln Park" },
            { "@type": "AdministrativeArea", "name": "Detroit" }
          ]
        },
        {
          "@type": "Service",
          "@id": "https://fatherandsonappliances.com/#servicerepair",
          "serviceType": "Appliance Repair Service",
          "provider": { "@id": "https://fatherandsonappliances.com/#localbusiness" },
          "areaServed": { "@type": "AdministrativeArea", "name": "Downriver Michigan" },
          "description": "Professional troubleshooting, maintenance, and expert diagnostics and repair for all household appliances, including refrigerators, washers, dryers, stoves, and dishwashers."
        },
        {
          "@type": "AggregateRating",
          "@id": "https://fatherandsonappliances.com/#aggregaterating",
          "itemReviewed": { "@id": "https://fatherandsonappliances.com/#localbusiness" },
          "ratingValue": "4.9",
          "bestRating": "5",
          "reviewCount": "184"
        }
      ]
    };

    // Insert schema into head
    const scriptId = 'father-son-schema-ld';
    let scriptElement = document.getElementById(scriptId) as HTMLScriptElement | null;
    
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = scriptId;
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    
    scriptElement.text = JSON.stringify(localBusinessSchema, null, 2);

    return () => {
      // Cleanup script on unmount
      const runClean = document.getElementById(scriptId);
      if (runClean) {
        runClean.remove();
      }
    };
  }, []);

  return null;
}
