import about from "../../public/img/aboutus.png";
import gallery from "../../public/img/Gallery.png";
import packages from "../../public/img/packages.png";
import reviews from "../../public/img/review.png";
import contact from "../../public/img/contact.png";

export const navigation = [
  { id: "about", label: "About Us", image: about },
  { id: "gallery", label: "Gallery", image: gallery },
  { id: "packages", label: "Packages", image: packages },
  { id: "review", label: "Reviews", image: reviews },
  { id: "contact", label: "Contact", image: contact },
] as const;
