/**
 * Detailed Villa Information
 * Comprehensive data for each villa type including features, specifications, and blueprints
 */

export const villaDetails = {
  "the-arna": {
    id: "the-arna",
    name: "Arna",
    tagline: "Rooted in strength and stability, like a mountain. A home that reflects your personality and stands as a testament to your achievements.",
    color: "brown",
    sqft: "7,150 sq.ft",
    plotSize: "513 sq.yds",
    price: "₹4.5 Cr onwards",
    
    hero: {
      image: "/images/renders/arna.webp",
      video: "/videos/f1.mp4",
    },

    overview: {
      title: "ARNA",
      description: "ARNA is crafted for those who value presence, permanence, and quiet confidence. Drawing inspiration from the grounding strength of mountains, these homes embody structure, depth, and a sense of lasting achievement. The design language leans towards bold forms, defined spaces, and a layout that offers both privacy and purpose. Every element is intentional, creating a home that feels secure yet expansive, refined yet powerful. It becomes a reflection of your journey, your milestones, and the life you’ve built. Here, stability isn’t just structural; it’s emotional, offering a space that stands strong through time.",
      highlights: [
        "Largest villa configuration in the township",
        "Premium Italian marble flooring throughout",
        "Private home theater and wine cellar",
        "Expansive landscaped gardens",
        "Smart home automation system",
      ]
    },

    specifications: {
      bedrooms: "5 BHK + flex space",
      bathrooms: "5 Bathrooms",
      floors: "G+2 with Terrace",
      parking: "4 Car Parking",
      balconies: "4 Large Balconies",
      servant: "Separate Servant Quarter",
      orientation: "Multiple Orientations Available",
      ceiling: "13 ft High Ceilings",
    },

    features: [
      {
        title: "Grand Living Spaces",
        description: "Double-height living room with premium chandelier fittings and expansive windows for natural light",
        icon: "Hotel"
      },
      {
        title: "Gourmet Kitchen",
        description: "State-of-the-art modular kitchen with premium appliances, breakfast counter, and separate utility area",
        icon: "Utensils"
      },
      {
        title: "Master Suite Paradise",
        description: "Luxurious master bedroom with walk-in closet, private balcony, and spa-inspired bathroom with jacuzzi",
        icon: "BedDouble"
      },
      {
        title: "Entertainment Zone",
        description: "Dedicated home theater room with acoustic treatment and professional-grade audio-visual setup",
        icon: "Clapperboard"
      },
      {
        title: "Wellness Center",
        description: "Private gym area with floor-to-ceiling mirrors and integrated sound system",
        icon: "Dumbbell"
      },
      {
        title: "Outdoor Living",
        description: "Beautifully landscaped garden with gazebo, outdoor dining area, and children's play zone",
        icon: "Leaf"
      },
      {
        title: "Smart Integration",
        description: "Complete home automation for lighting, climate control, security, and entertainment systems",
        icon: "Home"
      },
      {
        title: "Wine Cellar",
        description: "Temperature-controlled wine storage with display shelving and tasting area",
        icon: "Wine"
      },
    ],

    floorPlans: [
      {
        variant: "East",
        floor: "East Facing",
        features: ["Grand Entrance", "Double Height Living", "Formal Dining", "Show Kitchen", "Master Suite", "Home Theater", "Gym", "Terrace Garden"],
        sqft: "7,150 sq.ft",
        images: [
          { label: "Ground Floor", image: "/2d floor plans/7K east facing-01.png" },
          { label: "First Floor", image: "/2d floor plans/7K east facing-02.png" },
          { label: "Second Floor", image: "/2d floor plans/7K east facing-03.png" },
        ],
        description: "East facing estate designed for grandeur and luxury living with morning sunlight"
      },
      {
        variant: "West",
        floor: "West Facing",
        features: ["Contemporary Layout", "Open Plan Living", "Chef's Kitchen", "Family Lounge", "Master Wing", "Entertainment Zone", "Spa", "Sky Deck"],
        sqft: "7,150 sq.ft",
        images: [
          { label: "Ground Floor", image: "/2d floor plans/7K west facing-01.png" },
          { label: "First Floor", image: "/2d floor plans/7K west facing-02.png" },
          { label: "Second Floor", image: "/2d floor plans/7K west facing-03.png" },
        ],
        description: "West facing estate focusing on modern family connectivity with evening views"
      },
    ],

    amenities: [
      "Imported Sanitary Ware",
      "Premium Wood Flooring in Bedrooms",
      "Designer Light Fixtures",
      "Video Door Phone",
      "CCTV Integration",
      "Water Softener System",
      "Solar Water Heater",
      "Rainwater Harvesting",
      "EV Charging Point",
      "Fiber Internet Ready",
    ],

    location: {
      proximity: [
        { place: "International Airport", distance: "35 min" },
        { place: "IT Hub (HITEC City)", distance: "25 min" },
        { place: "International School", distance: "5 min" },
        { place: "Premium Hospital", distance: "10 min" },
        { place: "Shopping Mall", distance: "8 min" },
      ]
    }
  },

  "the-aura": {
    id: "the-aura",
    name: "Aura",
    tagline: "The energy that surrounds you. A stage where presence alone defines everything, elevating the space around you effortlessly.",
    color: "red",
    sqft: "6,616 sq.ft",
    plotSize: "469 sq.yds",
    price: "₹3.8 Cr onwards",
    
    hero: {
      image: "/images/renders/aura.webp",
      video: "/videos/f2.mp4",
    },

    overview: {
      title: "Aura",
      description: "AURA is designed as an expression of presence, where space, light, and atmosphere come together to create an elevated living experience. These homes are less about boundaries and more about how a space feels when you enter it. With thoughtfully curated volumes, open transitions, and an emphasis on ambience, AURA becomes a stage where your lifestyle naturally takes center stage. It’s where design amplifies energy, where every corner feels intentional, and where the environment responds to you. Subtle yet striking, AURA transforms everyday living into something more refined, more expressive, and effortlessly distinguished.",
      highlights: [
        "Contemporary architectural design",
        "Spacious open-plan living areas",
        "Private terrace with skylight",
        "Designer kitchen with island",
        "Smart security system",
      ]
    },

    specifications: {
      bedrooms: "4 BHK + flex space",
      bathrooms: "4 Bathrooms",
      floors: "G+2 with Terrace",
      parking: "4 Car Parking",
      balconies: "3 Balconies",
      servant: "Separate Servant Quarter",
      orientation: "Multiple Orientations Available",
      ceiling: "13 ft High Ceilings",
    },

    features: [
      {
        title: "Contemporary Design",
        description: "Modern minimalist architecture with clean lines and premium finishes throughout",
        icon: "Palette"
      },
      {
        title: "Open Concept Living",
        description: "Seamlessly connected living, dining, and kitchen areas perfect for entertaining",
        icon: "Maximize"
      },
      {
        title: "Luxe Master Suite",
        description: "Spacious master bedroom with sitting area, walk-in wardrobe, and luxury bathroom",
        icon: "Crown"
      },
      {
        title: "Sky Terrace",
        description: "Private rooftop terrace with pergola and 360-degree views",
        icon: "Sun"
      },
      {
        title: "Work From Home",
        description: "Dedicated study room with built-in cabinets and high-speed connectivity",
        icon: "Briefcase"
      },
      {
        title: "Family Recreation",
        description: "Multipurpose recreation room that can serve as gym, game room, or lounge",
        icon: "Gamepad2"
      },
      {
        title: "Green Spaces",
        description: "Front and back gardens with automatic irrigation system",
        icon: "Leaf"
      },
      {
        title: "Energy Efficient",
        description: "LED lighting, solar panels, and high-efficiency HVAC system",
        icon: "Zap"
      },
    ],

    floorPlans: [
      {
        variant: "East",
        floor: "East Facing",
        features: ["Living Room", "Dining Area", "Modern Kitchen", "Guest Room", "Master Suite", "Family Lounge", "Study", "Terrace"],
        sqft: "6,600 sq.ft",
        images: [
          { label: "Ground Floor", image: "/2d floor plans/6K east facing-01.png" },
          { label: "First Floor", image: "/2d floor plans/6K east facing-02.png" },
          { label: "Second Floor", image: "/2d floor plans/6K east facing-03.png" },
        ],
        description: "East facing courtyard villa with central light well and morning sunlight"
      },
      {
        variant: "West",
        floor: "West Facing",
        features: ["Open Layout", "Gourmet Kitchen", "Master Bedroom", "3 Guest Rooms", "Home Office", "Recreation Room", "Private Garden"],
        sqft: "6,600 sq.ft",
        images: [
          { label: "Ground Floor", image: "/2d floor plans/6K west facing-01.png" },
          { label: "First Floor", image: "/2d floor plans/6K west facing-02.png" },
          { label: "Second Floor", image: "/2d floor plans/6K west facing-03.png" },
        ],
        description: "West facing courtyard villa designed for indoor-outdoor living with evening views"
      },
    ],

    amenities: [
      "Vitrified Tile Flooring",
      "Premium Bathroom Fittings",
      "Modular Kitchen Cabinets",
      "Split AC Provision",
      "Video Intercom",
      "Fire Safety System",
      "Solar Panels",
      "Water Purification System",
      "Car Charging Point",
      "High-Speed Internet",
    ],

    location: {
      proximity: [
        { place: "International Airport", distance: "35 min" },
        { place: "IT Hub (HITEC City)", distance: "25 min" },
        { place: "International School", distance: "5 min" },
        { place: "Premium Hospital", distance: "10 min" },
        { place: "Shopping Mall", distance: "8 min" },
      ]
    }
  },

  "the-aira": {
    id: "the-aira",
    name: "Aira",
    tagline: "A noble beginning, inspired by the essence of wind & water. It represents fresh energy and the start of a meaningful journey.",
    color: "blue",
    sqft: "5,650 sq.ft",
    plotSize: "383 sq.yds",
    price: "₹2.7 Cr onwards",
    
    hero: {
      image: "/images/renders/aira.webp",
      video: "/videos/f6.mp4",
    },

    overview: {
      title: "Aira",
      description: "AIRA is envisioned as the first chapter of a refined living experience where openness, movement, and light define the rhythm of everyday life. Inspired by the fluidity of water and the gentle flow of air, these homes are designed to feel breathable, calming, and effortlessly connected to their surroundings. Expansive openings, cross ventilation, and a seamless interplay of indoor and outdoor spaces create an environment that constantly feels fresh and alive. It’s a space where mornings begin with clarity, evenings unwind with ease, and every moment carries a sense of renewal. AIRA represents not just a home, but the start of a meaningful, balanced lifestyle.",
      highlights: [
        "Customizable interior options",
        "Modern minimalist design",
        "Flexible room configurations",
        "Smart home ready infrastructure",
      ]
    },

    specifications: {
      bedrooms: "4 BHK + Flex Space",
      bathrooms: "4 Bathrooms",
      floors: "G+2",
      parking: "4 Car Parking",
      balconies: "2 Balconies",
      servant: "Separate Servant Quarter",
      orientation: "Multiple Orientations Available",
      ceiling: "13 ft High Ceilings",
    },

    features: [
      {
        title: "Modern Design",
        description: "Contemporary architecture with clean lines and minimalist aesthetics",
        icon: "Sparkles"
      },
      {
        title: "Flex Spaces",
        description: "Adaptable rooms that can serve multiple purposes as your needs change",
        icon: "Move"
      },
      {
        title: "Smart Ready",
        description: "Pre-wired for smart home integration and automation",
        icon: "Cpu"
      },
      {
        title: "Open Concept",
        description: "Flowing layout connecting living, dining, and kitchen areas",
        icon: "Minimize"
      },
      {
        title: "Contemporary Kitchen",
        description: "Sleek modern kitchen with quality fittings and appliances",
        icon: "UtensilsCrossed"
      },
      {
        title: "Outdoor Living",
        description: "Balconies and terrace for outdoor relaxation and entertaining",
        icon: "Tent"
      },
      {
        title: "Energy Smart",
        description: "Energy-efficient design with LED lighting and solar readiness",
        icon: "Lightbulb"
      },
      {
        title: "Secure Home",
        description: "Modern security features with digital access control",
        icon: "Key"
      },
    ],

    // Floor plans organized by variant and orientation
    floorPlans: [
      {
        variant: "East",
        floor: "East Facing",
        features: ["Living Room", "Dining Area", "Modern Kitchen", "Master Suite", "2 Guest Rooms", "Study Area", "3 Bathrooms", "Balconies", "Utility"],
        sqft: "5,650 sq.ft",
        images: [
          { label: "Ground Floor", image: "/2d floor plans/5K east facting A-01.png" },
          { label: "First Floor", image: "/2d floor plans/5K east facting A-02.png" },
          { label: "Second Floor", image: "/2d floor plans/5K east facting A-03.png" },
        ],
        description: "East facing plan optimizes morning sunlight and natural ventilation"
      },
      {
        variant: "East",
        floor: "East Facing",
        features: ["Living Room", "Dining Area", "Modern Kitchen", "Master Suite", "2 Guest Rooms", "Study Area", "3 Bathrooms", "Balconies", "Utility"],
        sqft: "5,650 sq.ft",
        images: [
          { label: "Ground Floor", image: "/2d floor plans/5K east style B-01.png" },
          { label: "First Floor", image: "/2d floor plans/5K east style B-02.png" },
          { label: "Second Floor", image: "/2d floor plans/5K east style B-03.png" },
        ],
        description: "East facing plan with alternate layout optimizing morning sunlight"
      },
      {
        variant: "West",
        floor: "West Facing",
        features: ["Open Living Area", "Gourmet Kitchen", "Master Bedroom with Walk-in", "2 Bedrooms", "Flex Space", "3.5 Bathrooms", "Private Terrace", "Utility"],
        sqft: "5,650 sq.ft",
        images: [
          { label: "Ground Floor", image: "/2d floor plans/5K west facting A-01.png" },
          { label: "First Floor", image: "/2d floor plans/5K west facting A-02.png" },
          { label: "Second Floor", image: "/2d floor plans/5K west facting A-03.png" },
        ],
        description: "West facing plan designed for sunset views and evening ambiance"
      },
      {
        variant: "West",
        floor: "West Facing",
        features: ["Open Living Area", "Gourmet Kitchen", "Master Bedroom with Walk-in", "2 Bedrooms", "Flex Space", "3.5 Bathrooms", "Private Terrace", "Utility"],
        sqft: "5,650 sq.ft",
        images: [
          { label: "Ground Floor", image: "/2d floor plans/5K west style B-01.png" },
          { label: "First Floor", image: "/2d floor plans/5K west style B-02.png" },
          { label: "Second Floor", image: "/2d floor plans/5K west style B-03.png" },
        ],
        description: "West facing plan with alternate layout maximizing evening light"
      },
    ],

    amenities: [
      "Vitrified Flooring",
      "Modern Fixtures",
      "Kitchen Cabinets",
      "AC Ready",
      "Digital Intercom",
      "Security System",
      "Solar Ready",
      "Water Filter",
      "Covered Parking",
      "High-Speed Internet",
    ],

    location: {
      proximity: [
        { place: "International Airport", distance: "35 min" },
        { place: "IT Hub (HITEC City)", distance: "25 min" },
        { place: "International School", distance: "5 min" },
        { place: "Premium Hospital", distance: "10 min" },
        { place: "Shopping Mall", distance: "8 min" },
      ]
    }
  },
};

// Helper function to get villa by color
export const getVillaByColor = (color) => {
  return Object.values(villaDetails).find(villa => villa.color === color);
};

// Helper function to get villa by ID
export const getVillaById = (id) => {
  return villaDetails[id];
};

// Export villa IDs for routing
export const villaIds = Object.keys(villaDetails);
