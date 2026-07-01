import { CLINIC_INFO, BUSINESS_HOURS, DOCTOR_INFO } from "@/lib/constants";

export function JsonLd() {
  const openingHours = BUSINESS_HOURS.map(
    ({ day, hours }) =>
      `${day.replace(" - ", " ")} ${hours}`
  ).join(", ");

  const schema = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "LocalBusiness"],
    "@id": "https://esthetikcare.in",
    name: CLINIC_INFO.name,
    description: CLINIC_INFO.tagline,
    url: "https://esthetikcare.in",
    telephone: CLINIC_INFO.phone,
    email: CLINIC_INFO.email,
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&q=80",
    founder: {
      "@type": "Person",
      name: DOCTOR_INFO.name,
      credentials: DOCTOR_INFO.fullCredentials,
      description: DOCTOR_INFO.role,
    },
    medicalSpecialty: [
      "Dermatology",
      "AestheticMedicine",
      "LaserSurgery",
      "HairRestoration",
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC_INFO.address.street,
      addressLocality: CLINIC_INFO.address.city,
      addressRegion: CLINIC_INFO.address.state,
      postalCode: CLINIC_INFO.address.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CLINIC_INFO.geo.lat,
      longitude: CLINIC_INFO.geo.lng,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Aesthetic Treatments",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "HydraFacial" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Laser Hair Removal" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Acne Treatment" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "PRP Therapy" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Chemical Peels" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Anti-Aging Treatments" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Hair Restoration" } },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "500",
      bestRating: "5",
    },
    priceRange: "₹₹",
    sameAs: [
      CLINIC_INFO.social.instagram,
      CLINIC_INFO.social.facebook,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}
