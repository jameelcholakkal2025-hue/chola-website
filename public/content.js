const CONTENT = {
  meta: {
    title: "CHOLA — Civil Construction & PMC",
    description: "CHOLA - Leading Civil Construction & PMC firm in Kannur, Kerala. Crafting dream homes and commercial spaces with precision engineering."
  },

  nav: {
    services: "Services",
    projects: "Projects",
    progress: "Progress",
    reviews: "Reviews",
    process: "Process",
    about: "About",
    cta: "Get Quote"
  },

  hero: {
    badge: "Civil Construction",
    subbadge: "PMC",
    heading: 'Crafting Spaces That <span class="highlight">Inspire</span> Generations',
    subheading: "From architectural vision to structural precision — CHOLA delivers excellence in civil construction and project management across Kerala.",
    btnPrimary: "Explore Projects",
    btnSecondary: "Start Your Project",
    imgLabel1: "Rajesh Residence · Kannur",
    imgLabel2: "Project Raag · 6000 sqft"
  },

  stats: [
    { count: 10, label: "Projects Delivered" },
    { count: 5,  label: "Years Experience" },
    { count: 35,  label: "Expert Team" },
    { count: 98,  label: "Client Satisfaction %" }
  ],

  services: {
    tag: "What We Do",
    heading: "Our Core Services",
    subtitle: "Comprehensive construction and design solutions tailored to your vision, delivered with precision engineering.",
    items: [
      {
        title: "Civil Construction",
        desc: "End-to-end civil construction services from foundation to finishing. We build residential homes, commercial complexes, and institutional buildings with structural integrity.",
        icon: '<path d="M2 20h20M5 20V8l7-5 7 5v12"/><path d="M9 20v-5h6v5M9 12h1M14 12h1"/>'
      },
      {
        title: "Project Management (PMC)",
        desc: "Professional project management consultancy ensuring your project stays on schedule, within budget, and meets the highest quality standards from start to handover.",
        icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>'
      },
      {
        title: "Renovation & Restoration",
        desc: "Transform existing spaces with expert renovation. We modernize structures while preserving character, upgrading safety, and enhancing functionality.",
        icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>'
      },
      {
        title: "Site Supervision & Quality Control",
        desc: "Regular site supervision, workmanship checks, material coordination, and progress reporting to keep construction quality consistent from start to finish.",
        icon: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'
      },
      {
        title: "Permits & Approvals",
        desc: "Hassle-free building permits, plan approvals, and regulatory compliance. We handle all statutory requirements so you can focus on your vision.",
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
      }
    ]
  },

  projects: {
    tag: "Our Portfolio",
    heading: "Featured Projects",
    subtitle: "A showcase of our finest work across Kannur and Kerala — from luxury residences to modern renovations.",
    items: [
      { name: "Project Raag",      tag: "Residential", location: "Kannur", area: "6000 sqft", architect: "Silpi Architects",      img: "images/optimized/project2-optimized.jpeg", alt: "Project Raag" },
      { name: "Rajesh Residence",   tag: "Residential", location: "Kannur", area: "4000 sqft", architect: "Dhi Tact Architects",   img: "images/optimized/project1-optimized.jpeg", alt: "Rajesh Residence" },
      { name: "Anoop Residence",   tag: "Residential", location: "Kannur", area: "4000 sqft", architect: "Ar. Deepak", img: "images/optimized/anoopresidence-optimized.jpeg", alt: "Anoop Residence" },
      { name: "Project Zul_Haj",  tag: "Residential", location: "Kannur", area: "2000 sqft", img: "images/projects/zulhaj.jpeg", alt: "Project Zul Haj" },
      { name: "Renju John Home",   tag: "Renovation",  location: "Kannur", architect: "Dhi Tact Architects", img: "images/projects/renjujohn.jpeg", alt: "Renju John Home", subTag: "Renovation" },
      { name: "Shabeer Home",   tag: "Residential",  location: "Kannur", architect: "Ababi Engineer",img: "images/optimized/shabeer-optimized.jpeg", alt: "Shabeer Home" }
    ],
    more: { label: "More Projects", sublabel: "Coming Soon" }
  },

  progress: {
    tag: "On Site",
    heading: "Work in Progress",
    subtitle: "Real site documentation from active and recently completed works across Kannur.",
    items: [
      { title: "Site Preparation", phase: "Site Work", img: "images/work/siteprep.jpeg", alt: "Construction site preparation progress" },
      { title: "Structural Stage", phase: "Structure", img: "images/work/structuralstage.jpeg", alt: "Structural construction progress" },
      { title: "Plastering", phase: "Plastering", img: "images/work/plastering.jpeg", alt: "Plastering finishing progress" },
      { title: "Exterior Finishing", phase: "Finishing", img: "images/work/exterior.jpeg", alt: "Plastering finishing progress" },
      { title: "Super Vision", phase: "Super vision", img: "images/work/supervision.jpeg", alt: "Site vsisiting and supervision" },
      { title: "Renovation Update", phase: "Completed", img: "images/work/renovation.jpeg", alt: "Renovation work progress update" }
    ]
  },

  renovation: {
    tag: "Renovation",
    heading: "Before / After Transformation",
    subtitle: "A compact visual comparison for renovation and restoration outcomes.",
    beforeLabel: "Before",
    afterLabel: "After"
  },

  reviews: {
    tag: "Client Trust",
    heading: "Google Reviews",
    subtitle: "Verified Google feedback helps new clients understand CHOLA's site quality, communication, and delivery standards.",
    rating: "Google Business Profile",
    score: "5.0",
    count: "Verified client reviews",
    body: "See the latest rating, photos, and client comments directly on Google Maps.",
    cta: "Read Reviews on Google",
    secondaryCta: "Write a Review"
  },

  process: {
    tag: "How We Work",
    heading: "Our Process",
    steps: [
      { num: "01", title: "Consultation",     desc: "Understanding your vision, budget, and requirements through detailed discussion." },
      { num: "02", title: "Design & Planning", desc: "Architectural drawings, 3D visualization, and detailed project planning." },
      { num: "03", title: "Construction",     desc: "Quality construction with regular updates, site supervision, and milestone tracking." },
      { num: "04", title: "Handover",         desc: "Final inspection, finishing touches, and seamless handover of your dream space." }
    ]
  },

  about: {
    tag: "About CHOLA",
    heading: "Building Dreams Across Kannur & Kerala",
    body: [
      "CHOLA is a trusted name in civil construction and project management consultancy based in Kannur, Kerala. We bring together a team of skilled engineers, architects, and designers who share a passion for creating exceptional spaces.",
      "From contemporary residences to complex renovations, every project we undertake reflects our commitment to quality craftsmanship, timely delivery, and client satisfaction."
    ],
    features: [
      "Licensed & Certified",
      "On-Time Delivery",
      "Transparent Pricing",
      "Quality Materials",
      "Site Supervision",
      "Post-Construction Support"
    ],
    badge: { num: "12+", text: "Years of Trust" }
  },

  contact: {
    tag: "Get In Touch",
    heading: "Start Your Project",
    subtitle: "Ready to build your dream space? Reach out for a free consultation.",
    leftHeading: "Let's Build Together",
    leftBody: "Whether it's a new home, a renovation, or a commercial project — we'd love to hear your vision and make it a reality.",
    office: { label: "Office", value: "CHOLA,	Room No 306, Amenity Centre, Kannur University, Thavakkara, Kannur, Kerala, India" },
    map: {
      label: "Visit Our Office",
      heading: "CHOLA, Kannur",
      body: "Room No 306, Amenity Centre, Kannur University, Thavakkara, Kannur, Kerala",
      directions: "Get Directions",
      reviews: "View on Google"
    },
    phone:  { label: "Phone",  value: "+91 94964 31692" },
    email:  { label: "Email",  value: "info@cholaconstruction.com" },
    whatsappNumber: "919496431692",
    whatsappPreset: "Hi CHOLA, I want to discuss a residential construction project in Kannur.",
    form: {
      namePlaceholder:     "Your Name",
      phonePlaceholder:    "Phone Number",
      emailPlaceholder:    "Email Address",
      textareaPlaceholder: "Tell us about your project — location, area, requirements...",
      selectDefault: "Select Service",
      serviceOptions: [
        "Civil Construction",
        "Project Management (PMC)",
        "Renovation",
        "Site Supervision & Quality Control",
        "Permits & Approvals"
      ],
      submitBtn:  "Send Enquiry",
      successMsg: "Thank you for reaching out! CHOLA will get back to you shortly."
    }
  },

  footer: {
    copyright: "&copy; 2026 CHOLA — Civil Construction & PMC. All Rights Reserved."
  }
};
