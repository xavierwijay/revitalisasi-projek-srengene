import { address, businessName, email, instagram, mapsListing, serviceArea, telephone } from "./business";
import { packages } from "./packages";

export const title = "Srengenge Surf Trip — Authentic Surf Trip di Pulau Jawa";
export const description = "Jelajahi pengalaman surf trip autentik bersama Srengenge. Berbasis di Pacitan, Jawa Timur, dengan petualangan selancar dan eksplorasi pesisir di Pulau Jawa.";

export const socialAlt = "Peselancar di antara ombak dengan latar perbukitan saat cahaya keemasan.";

export function structuredData(site: URL, image: URL) {
  return {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    "@id": new URL("#business", site),
    name: businessName,
    image: [image, new URL("/img/gallery/g1.png", site)],
    description,
    address: { "@type": "PostalAddress", ...address },
    areaServed: serviceArea,
    hasMap: mapsListing,
    url: site,
    telephone,
    email,
    currenciesAccepted: "IDR",
    sameAs: [instagram],
    makesOffer: packages.filter(trip => trip.status === "fixed").map(({ id, name, price }) => ({
      "@type": "Offer",
      "@id": new URL(`#offer-${id}`, site),
      name,
      price,
      priceCurrency: "IDR",
      availability: "https://schema.org/InStock",
      itemOffered: { "@type": "Service", name },
    })),
  };
}
