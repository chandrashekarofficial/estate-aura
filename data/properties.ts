import { Property } from "@/types/property";

export const properties: Property[] = [
  {
    id: 1,
    slug: "the-slate-house",
    title: "The Slate House",
    location: "Indiranagar, Bengaluru",
    city: "Bengaluru",
    price: "₹4.85 Cr",
    bedrooms: 4,
    bathrooms: 4,
    sqft: "3,820",
    type: "Villa",
    description: "A quiet architectural residence designed around light, texture and private courtyards.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85"
    ],
    featured: true
  },
  {
    id: 2,
    slug: "oak-and-stone",
    title: "Oak & Stone",
    location: "Whitefield, Bengaluru",
    city: "Bengaluru",
    price: "₹3.20 Cr",
    bedrooms: 3,
    bathrooms: 3,
    sqft: "2,950",
    type: "Residence",
    description: "Warm timber, natural stone and expansive glazing define this contemporary family home.",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85"
    ],
    featured: true
  },
  {
    id: 3,
    slug: "azure-court",
    title: "Azure Court",
    location: "Candolim, Goa",
    city: "Goa",
    price: "₹6.40 Cr",
    bedrooms: 5,
    bathrooms: 5,
    sqft: "4,600",
    type: "Villa",
    description: "A tropical retreat where indoor and outdoor spaces flow together effortlessly.",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=85"
    ],
    featured: true
  },
  {
    id: 4,
    slug: "the-linen-loft",
    title: "The Linen Loft",
    location: "Bandra West, Mumbai",
    city: "Mumbai",
    price: "₹8.10 Cr",
    bedrooms: 3,
    bathrooms: 3,
    sqft: "2,420",
    type: "Apartment",
    description: "A refined city residence balancing gallery-like volumes with intimate living spaces.",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85"
    ],
    featured: true
  },
  {
    id: 5,
    slug: "terracotta-house",
    title: "Terracotta House",
    location: "Jubilee Hills, Hyderabad",
    city: "Hyderabad",
    price: "₹5.25 Cr",
    bedrooms: 4,
    bathrooms: 4,
    sqft: "4,100",
    type: "Villa",
    description: "Earthy materiality and deep shaded verandas create a calm modern sanctuary.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85"
    ],
    featured: false
  },
  {
    id: 6,
    slug: "north-star",
    title: "North Star",
    location: "Al Barsha, Dubai",
    city: "Dubai",
    price: "AED 4.8M",
    bedrooms: 5,
    bathrooms: 6,
    sqft: "5,240",
    type: "Villa",
    description: "A sculptural residence with generous entertaining spaces and skyline views.",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=85"
    ],
    featured: false
  }
];

export const featuredProperties = properties.filter((property) => property.featured);
