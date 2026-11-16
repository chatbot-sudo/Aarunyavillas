/**
 * Application Constants - Aarunya Villas
 * This file exports various constants for Greenrich Highlands villa project
 */

// Villa Types for the villa showcase slider
const villaProfiles = [
  {
    id: "the-aira",
    name: "Aira",
    color: "blue",
    image: "/images/renders/aira.webp",
    rotation: "md:rotate-[-8deg] rotate-0",
    sqft: "5,650 sq.ft",
    description:
      "A noble beginning, inspired by the essence of wind & water. Fresh energy and the start of a meaningful journey.",
  },
  {
    id: "the-arna",
    name: "Arna",
    color: "brown",
    image: "/images/renders/arna.webp",
    rotation: "md:rotate-[8deg] rotate-0",
    sqft: "7,150 sq.ft",
    description:
      "Rooted in strength and stability, like a mountain. A home that reflects your personality and stands as a testament to your achievements.",
  },
  {
    id: "the-aura",
    name: "Aura",
    color: "red",
    image: "/images/renders/aura.webp",
    rotation: "md:rotate-[-8deg] rotate-0",
    sqft: "6,600 sq.ft",
    description:
      "The energy that surrounds you. A stage where presence alone defines everything, elevating the space around you effortlessly.",
  },
];

// Key Amenities & Features
const projectHighlights = [
  { label: "Total Acres", amount: "45" },
  { label: "Total Villas", amount: "322" },
  { label: "Plot Sizes", amount: "383-720 sq.yds" },
  { label: "Building Area", amount: "5,650-7,150 sq.ft" },
  { label: "Club Aarunya", amount: "50,000 sq.ft" },
];

// Resident Testimonial cards
const residentTestimonials = [
  {
    name: "Rajesh Kumar",
    designation: "Early Booker",
    quote:
      "The moment we walked the site, we knew this wasn't just a project. It was a place we wanted to call home. The vision is clear, and the team's commitment shows in every detail.",
  },
  {
    name: "Priya Sharma",
    designation: "Future Resident",
    quote:
      "What drew us in was the promise of waking up to greenery every day. A biophilic community in Hyderabad is rare, and Aarunya treats it as the foundation, not an afterthought.",
  },
  {
    name: "Amit Patel",
    designation: "Property Investor",
    quote:
      "Tukkuguda is on a clear growth trajectory, and Aarunya's positioning within Greenrich Highlands gives it both a private character and a wider township ecosystem. That combination is hard to find.",
  },
  {
    name: "Sneha Reddy",
    designation: "Future Homeowner",
    quote:
      "The floor plans struck me first generous proportions, thoughtful flow, and natural light running through every level. You can sense the architectural intent before a single wall is up.",
  },
  {
    name: "Vikram Singh",
    designation: "Early Booker",
    quote:
      "I've reviewed many gated communities, but the 50,000 sq.ft. Club Aarunya and the way wellness, leisure and social spaces are programmed into it, is what made the decision easy.",
  },
  {
    name: "Anjali Mehta",
    designation: "Future Resident",
    quote:
      "We're booking this for the children as much as ourselves. The open spaces, the school nearby, the lake, the parks. It's the kind of childhood you can't recreate in the city.",
  },
  {
    name: "Karthik Rao",
    designation: "Property Investor",
    quote:
      "Investing early in Aarunya felt like investing in a long-term vision. 45 acres, a private lake, IGBC Gold certification. It's positioned for the next decade, not just the next launch.",
  },
];

// Re-export theme for convenience
export { default as theme } from "./theme";

export { villaProfiles, projectHighlights, residentTestimonials };
