import { address, businessName, email, instagram, mapsListing, serviceArea, telephone, whatsapp } from "./business";
import { packages } from "./packages";

export const title = "Srengenge Surf Trip — Authentic Surf Trip di Pulau Jawa";
export const description = "Jelajahi pengalaman surf trip autentik bersama Srengenge. Berbasis di Pacitan, Jawa Timur, dengan petualangan selancar dan eksplorasi pesisir di Pulau Jawa.";

export const social = {
  title,
  description,
  image: "https://srengengetrip.online/img/hero1.png",
};

export const structuredData = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: businessName,
  image: [social.image, "https://srengengetrip.online/img/gallery/g1.png"],
  description,
  address: { "@type": "PostalAddress", ...address },
  areaServed: serviceArea,
  hasMap: mapsListing,
  url: "https://srengengetrip.online",
  telephone,
  email,
  currenciesAccepted: "IDR",
  sameAs: [instagram, whatsapp],
  makesOffer: packages.filter(trip => trip.status === "fixed").map(({ name, price }) => ({
    "@type": "Offer",
    name,
    price,
    priceCurrency: "IDR",
  })),
};
