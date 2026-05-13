export const SITE_CONFIG = {
  name: "Teacher's Pension",
  description:
    "Expert pension consulting and retirement planning for educators. Maximize your benefits and secure your future.",
  url: "https://tpensions.com",
  phone: "(800) 474-1440",
  email: "jfigueroa@tpensions.com",
  agent: {
    name: "Jorge Figueroa",
    title: "Financial Educator",
    license: "2339548",
    directPhone: "(956) 413-7528",
    officePhone: "(800) 474-1440",
  },
  locations: [
    {
      name: "Edinburg Office",
      address: "5309 S. McColl Rd.",
      city: "Edinburg",
      state: "TX",
      zip: "78539",
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "For Districts", href: "/districts" },
  { label: "Calculator", href: "/calculator" },
  { label: "Contact", href: "/contact" },
] as const;

export const FORMSPREE_FORM_ID = "YOUR_FORMSPREE_FORM_ID";
