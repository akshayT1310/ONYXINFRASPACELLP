export const mapEmbed=(q)=>`https://maps.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
export const mapLink=(q)=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const PROPERTIES = [
  {
    id: 1,
    name: "Dream Homes Swastik",
    location: "Dream Homes Swastik, Indore",
    area: "Dream Homes Swastik",
    price: "Request On Price",
    tag: "Bestseller",

    img: "/images/D4.jpeg",
    images: [
      "/images/D1.jpeg",
      "/images/D2.jpeg",
      "/images/D3.jpeg",  
      "/images/D5.jpeg",
      "/images/D6.jpeg",
    ],

    desc: "Premium gated township with wide roads, parks, clubhouse and ready plots. Perfect for living and investment.",
    nearby: "2 min - TCS / Infosys • 5 min - Airport Road • 10 min - Vijay Nagar",

    plots: [
      { size: "800 sq.ft", price: "₹Request On Price", facing: "East / West", avail: "Available" },
      { size: "1000 sq.ft", price: "₹Request On Price", facing: "East / West / North", avail: "Available" },
      { size: "1200 sq.ft", price: "₹Request On Price", facing: "Corner", avail: "Few Left" },
      { size: "1500 sq.ft", price: "₹Request On Price", facing: "Corner / Park Facing", avail: "Available" }
    ],

    amenities: [
      "Gated Security",
      "60 Ft Main Road",
      "Clubhouse",
      "Park & Garden",
      "Water + Electricity",
      "Loan Available"
    ]
  },

  {
    id: 2,
    name: "Dream Homes Shree Ram Vihar",
    location: "Dream Homes Shree Ram Vihar, Indore",
    area: "Dream Homes Shree Ram Vihar",
    price: "Request On Price",
    tag: "New Launch",

    img: "/images/ShreeRam.png",
    images: [
      "/images/v1.jpeg",
      "/images/v2.jpeg",
      "/images/v3.jpeg",
      "/images/v4.jpeg",
      "/images/v5.jpeg",
      "/images/v6.jpeg",
    ],

    desc: "Luxury residential plots colony with clubhouse, swimming pool and green open spaces. Ready to build.",
    nearby: "5 min - Bypass • 8 min - Ujjain Road • 12 min - Indore City",

    plots: [
      { size: "600 sq.ft", price: "₹Request On Price", facing: "East", avail: "Available" },
      { size: "800 sq.ft", price: "₹Request On Price", facing: "West", avail: "Available" },
      { size: "1000 sq.ft", price: "₹Request On Price", facing: "North", avail: "Few Left" },
      { size: "1250 sq.ft", price: "₹Request On Price", facing: "Corner", avail: "Available" }
    ],

    amenities: [
      "Clubhouse",
      "Swimming Pool",
      "Gym",
      "Kids Play Area",
      "CCTV",
      "RERA Approved"
    ]
  },

  {
    id: 3,
    name: "Dream Homes Shivalay",
    location: "Dream Homes Shivalay, Indore",
    area: "Dream Homes Shivalay",
    price: "Request On Price",
    tag: "Premium",

    img: "/images/DreamHome.png",
    images: [
      
      "/images/s1.png",
      "/images/s2.png",
      "/images/s3.png",
      "/images/s4.png",
      "/images/s5.png"
      
    ],

    desc: "Premium farmhouse plots with open green land and large spaces for a farmhouse, weekend home and long-term investment.",
    nearby: "AB Road Touch • 15 min - Indore • Green Zone",

    plots: [
      { size: "2000 sq.ft", price: "₹Request On Price", facing: "East", avail: "Available" },
      { size: "3000 sq.ft", price: "₹Request On Price", facing: "West", avail: "Available" },
      { size: "5000 sq.ft", price: "₹Request On Price", facing: "Corner", avail: "Few Left" },
      { size: "10000 sq.ft", price: "₹Request On Price", facing: "Park Facing", avail: "Available" }
    ],

    amenities: [
      "Farmhouse Ready",
      "Wide Roads",
      "Plantation",
      "Gated Entry",
      "Water Line",
      "Investment Zone"
    ]
  },

  {
    id: 4,
    name: "Dream Homes Gangotri",
    location: "Dream Homes Gangotri, Indore",
    area: "Dream Homes Gangotri",
    price: "Request On Price",
    tag: "Premium",

    img: "/images/G1.png",
    images: [
      "/images/G1.png",
      "/images/G2.png",
      "/images/8.png",
      "/images/9.png",
      "/images/G3.png",
      "/images/G4.png",
      "/images/G5.png ",
      "/images/G6.png",
      "/images/G7.png",
      "/images/G8.png",
      "/images/10.png",
      "/images/11.png",
      
    ],

    desc: "Premium enclave near the bypass, designed for comfortable living and residential investment.",
    nearby: "Bypass Touch • 5 min - Super Corridor • 10 min - Airport",

    plots: [
      { size: "900 sq.ft", price: "Request On Price", facing: "East", avail: "Available" },
      { size: "1100 sq.ft", price: "Request On Price", facing: "West", avail: "Available" },
      { size: "1350 sq.ft", price: "Request On Price", facing: "Corner", avail: "Few Left" }
    ],

    amenities: [
      "Gated",
      "Park",
      "Temple",
      "School Nearby",
      "Loan Available"
    ]
  },
  
  {
    id: 5,
    name: "Dream Homes ",
    location: "Dream Homes, Ringnodiya , Indore",
    area: "Dream Homes ",
    price: "Request On Price",
    tag: "Premium",

    img: "/images/dm.jpeg",
    images: [
      "/images/dm.jpeg",
     "/images/dm1.jpeg",
     "/images/dm3.jpeg",
     "/images/dm5.jpeg",
     "/images/dm6.jpeg",
     "/images/dm7.jpeg",
     "/images/dm8.jpeg",
     "/images/dm9.jpeg",  
     "/images/dm10.jpeg",
    
    ],

    desc: "Premium enclave near the bypass, designed for comfortable living and residential investment.",
    nearby: "Bypass Touch • 5 min - Super Corridor • 10 min - Airport",

    plots: [
      { size: "900 sq.ft", price: "Request On Price", facing: "East", avail: "Available" },
      { size: "1100 sq.ft", price: "Request On Price", facing: "West", avail: "Available" },
      { size: "1350 sq.ft", price: "Request On Price", facing: "Corner", avail: "Few Left" }
    ],

    amenities: [
      "Gated",
      "Park",
      "Temple",
      "School Nearby",
      "Loan Available"
    ]
  },
  
];

// Project locations
export const LOCATIONS = [
  {
    area: "Dream Homes Swastik",
    count: "1 Project",
    note: "Premium Township • Gated Community",
    query: "Dream Homes Swastik, Indore"
  },
  {
    area: "Dream Homes Shree Ram Vihar",
    count: "1 Project",
    note: "Residential Plots • Green Spaces",
    query: "Dream Homes Shree Ram Vihar, Indore"
  },
  {
    area: "Dream Homes Shivalay",
    count: "1 Project",
    note: "Farmhouse Plots • Green Zone",
    query: "Dream Homes Shivalay, Indore"
  },
  {
    area: "Dream Homes Gangotri",
    count: "1 Project",
    note: "Premium Residential Enclave",
    query: "Dream Homes Gangotri, Indore"
  },
  {
    area: "Dream Homes",
    count: "1 Project",
    note: "Premium Residential Enclave",
    query: "Dream Homes, Ringnodiya , Indore"
  },
];


// Founder section

export const FOUNDERS=[
{name:"Vikash Soni",role:"Founder & Managing Partner",img:"/images/F1.jpeg",about:"Vision, land acquisition and growth. 10+ years in Indore real estate."},
{name:"Vijendra Singh",role:"Co-Founder & Sales Head",img:"/images/F2.jpeg",about:"Customer experience, site visits and transparent deals."},
{name:"Nitesh Singh",role:"Co-Founder & Operations Head",img:"/images/F3.png",about:"Development, approvals and on-time delivery."},
];

// FAQ section
export const FAQS=[
{q:"Are the plots RERA approved?",a:"Yes, our major properties are RERA approved. Approval status is mentioned in every property detail. Documents are shown during the site visit."},
{q:"Is a loan available?",a:"Yes, plot loans are available from leading banks. Our team will help you through the complete loan process."},
{q:"How do I choose a plot size?",a:"Click any property - you will see price, facing and availability for every size in a table. Our team will suggest the best size for your budget."},
{q:"Is the site visit free?",a:"Yes, site visits are completely free. Fill the inquiry form and our team will call you to schedule a visit."},
{q:"What does Affiliate Partner Shivalay Home mean?",a:"Shivalay Home is our trusted Affiliate Partner. Their properties also go through the same ONYX quality check and transparent process."},
{q:"What is the booking amount?",a:"Token amount varies by property. Select the property in the inquiry form and our team will explain the exact booking process."},
];
