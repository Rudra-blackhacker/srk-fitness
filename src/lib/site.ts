export const SITE = {
  name: "SRK FITNESS",
  phone: "+91 79801 67141",
  phoneHref: "tel:+917980167141",
  whatsapp:
    "https://wa.me/917980167141?text=Hi%20SRK%20FITNESS%2C%20I%27d%20like%20to%20book%20a%20free%20trial.",
  addressLines: [
    "H/H-12, 4, Baguihati Main Road",
    "Near Samrat Medico, Narayantola East",
    "Ashwini Nagar, Rajarhat",
    "Kolkata, West Bengal 700159",
  ],
  mapQuery:
    "H%2FH-12%2C%204%2C%20Baguihati%20Main%20Road%2C%20Narayantola%20East%2C%20Ashwini%20Nagar%2C%20Rajarhat%2C%20Kolkata%2C%20West%20Bengal%20700159",
} as const;

export const MAP_EMBED = `https://www.google.com/maps?q=${SITE.mapQuery}&output=embed`;
export const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${SITE.mapQuery}`;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Transformations", href: "#transformations" },
  { label: "Membership", href: "#membership" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];
