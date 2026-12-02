import { SERVICES, SITE_INFO } from "@/data/autoservice";

export function JsonLdAutoRepair() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: SITE_INFO.brandName,
    description: `${SITE_INFO.tagline}. Демонстрационный сайт-образец для автосервисов.`,
    telephone: "+7-495-000-00-00",
    priceRange: "900 ₽ – 15 000 ₽",
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Примерная, д. 12",
      addressLocality: "Люберцы",
      addressRegion: "Московская область",
      postalCode: "140000",
      addressCountry: "RU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_INFO.coordinates.lat,
      longitude: SITE_INFO.coordinates.lng,
    },
    areaServed: ["Люберцы", "Котельники", "Жуковский", "Балашиха", "Москва ЮВАО"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "21:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Услуги автосервиса (демо)",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.summary,
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: service.priceFrom,
          priceCurrency: "RUB",
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
