import { businessName, instagram, mapsListing, telephone, whatsapp } from "./business";

// Preserve published claims independently of the booking catalog until owner review.
// See docs/TECHNICAL_AUDIT.md for location, host and offer conflicts.
export const description = "Srengenge Surf Camp: Surf trip & belajar surfing di Pantai Wediombo, Gunung Kidul, Jawa Tengah. Paket wisata surfing pemula hingga pro — authentic, aman & berkesan bersama guide lokal.";

export const social = {
  title: "Srengenge Surf Camp - Surfing Jawa Tengah | Pantai Wediombo Gunung Kidul",
  description: "Surf camp authentic di Pantai Wediombo, Gunung Kidul — spot surfing Jawa Tengah terbaik untuk pemula! Paket surf trip lengkap: lessor, akomodasi, makan & transport.",
  image: "https://srengengetrip.online/img/hero1.png",
};

export const structuredData = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "name": businessName,
  "alternateName": "Srengenge Surfing Jawa Tengah",
  "image": [
    social.image,
    "https://srengengetrip.online/img/gallery/g1.png"
  ],
  "description": "Srengenge Surf Camp adalah destinasi surfing di Pantai Wediombo, Gunung Kidul, Jawa Tengah. Kami menyediakan paket surf trip authentic untuk pemula hingga pro dengan genuine connection, makanan lokal, dan pengalaman berkesan.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Pantai Wediombo, Jepitu, Girisubo",
    "addressLocality": "Gunung Kidul",
    "addressRegion": "Jawa Tengah",
    "postalCode": "55883",
    "addressCountry": "ID"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -8.153508,
    "longitude": 110.70654
  },
  "hasMap": mapsListing,
  "url": "https://srengengetrip.online",
  "telephone": telephone,
  "priceRange": "Rp250.000 - Rp750.000",
  "openingHours": "Mo-Su 06:00-18:00",
  "currenciesAccepted": "IDR",
  "paymentAccepted": "Cash, Transfer",
  "sameAs": [
    instagram,
    whatsapp
  ],
  "offers": [
    {
      "@type": "Offer",
      "name": "One Day Trip",
      "description": "Trip surfing satu hari di Pantai Wediombo Gunung Kidul, termasuk lesson, foto, transport & guide.",
      "price": "550000",
      "priceCurrency": "IDR"
    },
    {
      "@type": "Offer",
      "name": "Surf & Camp",
      "description": "Paket 2 hari 1 malam surf camp di Pantai Wediombo, termasuk akomodasi, makan, lesson & trekking ke Pengilon Hill.",
      "price": "750000",
      "priceCurrency": "IDR"
    },
    {
      "@type": "Offer",
      "name": "Surf Only",
      "description": "Sesi surfing 1 jam dengan instruktur profesional, cocok untuk pemula.",
      "price": "250000",
      "priceCurrency": "IDR"
    }
  ]
};
