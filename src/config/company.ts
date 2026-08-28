export const companyConfig = {
  name: 'Rose Construction Mapping LLC',
  shortName: 'Rose Construction Mapping',
  tagline: 'Precision Mapping. Reliable Results.',
  description: 'Professional construction mapping, site measurement, and digital mapping services with an emphasis on accuracy, reliability, and clear deliverables.',
  
  contact: {
    phone: '(XXX) XXX-XXXX',
    email: 'info@roseconstructionmapping.com',
    location: 'Local Service Area',
    address: '',
  },

  social: {
    linkedin: '#',
    facebook: '#',
    instagram: '#',
    twitter: '#',
  },

  seo: {
    title: 'Rose Construction Mapping LLC | Construction Mapping & Site Measurement',
    description: 'Professional construction mapping, site measurement, and digital mapping services from Rose Construction Mapping LLC.',
    ogImage: '/og-image.jpg',
  },

  serviceArea: {
    description: 'Serving local construction, property, and development projects.',
    mapPlaceholder: true,
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Process', href: '#process' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],

  services: [
    {
      id: 'construction-mapping',
      title: 'Construction Mapping',
      description: 'Site measurements and layout support for construction projects.',
      icon: 'ConstructionSurveying',
      features: [
        'Building layout and staking support',
        'Grade checking and verification',
        'Foundation and footing layout support',
        'Utility and infrastructure layout',
        'Construction progress verification',
      ],
    },
    {
      id: 'site-mapping',
      title: 'Site Mapping',
      description: 'Detailed mapping of existing site conditions.',
      icon: 'SiteMapping',
      features: [
        'Existing conditions documentation',
        'Site feature documentation',
        'Utility mapping',
        'Surface feature capture',
        'Site analysis maps',
      ],
    },
    {
      id: 'as-built-documentation',
      title: 'As-Built Documentation',
      description: 'Documenting completed construction and existing conditions.',
      icon: 'AsBuiltDocumentation',
      features: [
        'Final construction documentation',
        'As-built drawings and maps',
        'Deviation analysis',
        'Project compliance records',
        'Asset management deliverables',
      ],
    },
    {
      id: 'topographic-mapping',
      title: 'Topographic Mapping',
      description: 'Elevation and terrain information for planning and design.',
      icon: 'TopographicMapping',
      features: [
        'Contour mapping',
        'Digital terrain models',
        'Elevation documentation',
        'Drainage analysis',
        'Earthwork calculations',
      ],
    },
    {
      id: 'property-boundary-mapping',
      title: 'Property / Boundary Mapping',
      description: 'Property-related measurements and mapping services.',
      icon: 'PropertyBoundaryMapping',
      features: [
        'Boundary documentation support',
        'Easement mapping',
        'Subdivision support',
        'Coordinate mapping',
        'Encroachment analysis',
      ],
    },
    {
      id: '3d-mapping-modeling',
      title: '3D Mapping & Modeling',
      description: 'Modern 3D capture, mapping, and visualization.',
      icon: '3DMappingModeling',
      features: [
        '3D laser scanning',
        'Point cloud processing',
        '3D surface modeling',
        'BIM-ready deliverables',
        'Virtual site walkthroughs',
      ],
    },
    {
      id: 'construction-progress-mapping',
      title: 'Construction Progress Mapping',
      description: 'Documenting construction progress over time.',
      icon: 'ConstructionProgressMapping',
      features: [
        'Periodic progress documentation',
        'Schedule verification',
        'Volume tracking',
        'Photo documentation',
        'Stakeholder reporting',
      ],
    },
    {
      id: 'drone-aerial-mapping',
      title: 'Drone / Aerial Mapping',
      description: 'Aerial imagery and mapping where appropriate.',
      icon: 'DroneAerialMapping',
      features: [
        'Orthomosaic generation',
        'Aerial inspections',
        'Large area mapping',
        'Progress aerial photography',
        '3D photogrammetry',
      ],
    },
    {
      id: 'cad-digital-deliverables',
      title: 'CAD / Digital Deliverables',
      description: 'Professional digital drawings, maps, models, and project documentation.',
      icon: 'CADDigitalDeliverables',
      features: [
        'AutoCAD / Civil 3D files',
        'PDF drawing sets',
        'GIS-ready data',
        'Custom coordinate systems',
        'Project data packages',
      ],
    },
  ],

  whyChooseUs: [
    {
      title: 'Precision-Focused Work',
      description: 'Every measurement matters. We apply rigorous quality control to ensure accuracy across all deliverables.',
      icon: 'Precision',
    },
    {
      title: 'Clear Communication',
      description: 'Straightforward updates, realistic timelines, and transparent pricing. No surprises.',
      icon: 'Communication',
    },
    {
      title: 'Modern Technology',
      description: 'GNSS, total stations, 3D scanning, drone mapping, and advanced CAD workflows for efficient, accurate results.',
      icon: 'Technology',
    },
    {
      title: 'Detailed Deliverables',
      description: 'Organized, well-documented digital files ready for design, construction, or record-keeping.',
      icon: 'Deliverables',
    },
    {
      title: 'Reliable Scheduling',
      description: 'We respect project timelines and communicate proactively if conditions change.',
      icon: 'Scheduling',
    },
    {
      title: 'Construction-Focused Approach',
      description: 'We understand construction workflows and provide data that field teams can actually use.',
      icon: 'Construction',
    },
    {
      title: 'Straightforward Pricing',
      description: 'Clear quotes based on scope. No hidden fees or surprise charges.',
      icon: 'Pricing',
    },
    {
      title: 'Local Service',
      description: 'Responsive, accessible, and familiar with local conditions and requirements.',
      icon: 'Local',
    },
  ],

  processSteps: [
    {
      step: 1,
      title: 'Request',
      description: 'You contact us and explain the project scope, location, and timeline.',
      icon: 'Request',
    },
    {
      step: 2,
      title: 'Project Review',
      description: 'We review requirements, site conditions, access, and deliverable expectations.',
      icon: 'Review',
    },
    {
      step: 3,
      title: 'Field Work',
      description: 'Our crew completes measurements, mapping, and data collection on-site.',
      icon: 'FieldWork',
    },
    {
      step: 4,
      title: 'Processing',
      description: 'Collected data is processed into accurate maps, models, and drawings.',
      icon: 'Processing',
    },
    {
      step: 5,
      title: 'Delivery',
      description: 'Final deliverables are provided in your required formats with clear documentation.',
      icon: 'Delivery',
    },
  ],

  technologies: [
    { name: 'GNSS / GPS', category: 'Positioning', icon: 'GPS' },
    { name: 'Total Stations', category: 'Measurement', icon: 'TotalStation' },
    { name: '3D Laser Scanning', category: 'Capture', icon: '3DScanner' },
    { name: 'Drone Mapping', category: 'Aerial', icon: 'Drone' },
    { name: 'CAD / Civil 3D', category: 'Design', icon: 'CAD' },
    { name: 'Photogrammetry', category: 'Processing', icon: 'Photogrammetry' },
    { name: '3D Modeling', category: 'Visualization', icon: '3DModel' },
    { name: 'Digital Site Documentation', category: 'Delivery', icon: 'Documentation' },
  ],

  placeholderProjects: [
    {
      id: 'residential-site-mapping',
      title: 'Residential Site Mapping',
      type: 'Site Mapping',
      description: 'Comprehensive existing conditions documentation for a residential development site including topography, utilities, and boundary verification.',
      services: ['Site Mapping', 'Topographic Mapping', 'Property / Boundary Mapping'],
      image: '/Carter With Equipment.jpg',
    },
    {
      id: 'construction-site-documentation',
      title: 'Construction Site Documentation',
      type: 'Construction Mapping',
      description: 'Ongoing construction layout support, grade verification, and as-built documentation for a multi-phase commercial project.',
      services: ['Construction Mapping', 'As-Built Documentation', 'Construction Progress Mapping'],
      image: '/Carter Longshot With Equipment.jpg',
    },
    {
      id: 'topographic-site-survey',
      title: 'Topographic Site Mapping',
      type: 'Topographic Mapping',
      description: 'Detailed topographic mapping with 1-foot contours, DTM creation, and drainage analysis for civil design.',
      services: ['Topographic Mapping', '3D Mapping & Modeling', 'CAD / Digital Deliverables'],
      image: '/Equipment over city sundown.jpg',
    },
    {
      id: 'as-built-mapping',
      title: 'As-Built Mapping',
      type: 'As-Built Documentation',
      description: 'Complete as-built documentation of underground utilities, site improvements, and building footprints for facility management.',
      services: ['As-Built Documentation', 'Site Mapping', 'CAD / Digital Deliverables'],
      image: '/Equipment standalone.jpg',
    },
    {
      id: 'commercial-site-mapping',
      title: 'Commercial Site Mapping',
      type: 'Site Mapping',
      description: 'Large-scale commercial site mapping including parking, utilities, lighting, and compliance verification.',
      services: ['Site Mapping', 'Construction Mapping', 'Drone / Aerial Mapping'],
      image: '/Forest Equipment shot.jpg',
    },
    {
      id: '3d-construction-documentation',
      title: '3D Construction Documentation',
      type: '3D Mapping & Modeling',
      description: '3D laser scanning and modeling for renovation planning, clash detection, and BIM integration.',
      services: ['3D Mapping & Modeling', 'As-Built Documentation', 'Drone / Aerial Mapping'],
      image: '/Lidar Drone.jpg',
    },
  ],

  faqs: [
    {
      question: 'What types of projects do you work on?',
      answer: 'We work on residential, commercial, industrial, and infrastructure projects. This includes new construction, renovations, site development, property mapping, and mapping for design and planning.',
    },
    {
      question: 'How do I request a quote?',
      answer: 'Use the "Request a Quote" button anywhere on this site, or contact us directly by phone or email. Provide the project location, scope, and any available plans or documents.',
    },
    {
      question: 'What information do you need for a project?',
      answer: 'Typically we need the project address or location, scope of work, desired deliverables (CAD, PDF, GIS, etc.), timeline, and any existing plans, plats, or permits.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Timelines vary by scope and complexity. Small site mappings may take a few days; larger mapping projects can take several weeks. We provide estimated schedules during the quote process.',
    },
    {
      question: 'What deliverables can I receive?',
      answer: 'We provide AutoCAD (.dwg), Civil 3D, PDF drawing sets, GIS shapefiles/geodatabases, point clouds (.las/.laz), 3D models, orthomosaics, and custom formats as needed.',
    },
    {
      question: 'Do you provide CAD files?',
      answer: 'Yes. We deliver drawings in AutoCAD and Civil 3D formats, organized by layer/feature type with standard or custom layering schemas.',
    },
    {
      question: 'Do you provide 3D models?',
      answer: 'Yes. We create 3D surface models, point clouds, and BIM-ready models from laser scanning, photogrammetry, and conventional measurement data.',
    },
    {
      question: 'Do you work with contractors and developers?',
      answer: 'Absolutely. We regularly support general contractors, subcontractors, developers, engineers, and architects throughout project lifecycles.',
    },
    {
      question: 'Do you provide aerial/drone mapping?',
      answer: 'Yes, where appropriate and permitted. We use UAVs for orthomosaics, topographic mapping, progress documentation, and site inspections.',
    },
    {
      question: 'What areas do you serve?',
      answer: 'We serve local construction, property, and development projects. Contact us with your project location to confirm coverage.',
    },
  ],

  metrics: [
    { label: 'Accuracy Focus', value: '100%', note: 'Commitment to precision on every project' },
    { label: 'Turnaround', value: 'Fast', note: 'Responsive scheduling and delivery' },
    { label: 'Deliverables', value: 'Detailed', note: 'Comprehensive digital packages' },
    { label: 'Service', value: 'Local', note: 'Accessible, responsive support' },
  ],

  projectTypes: [
    'Residential',
    'Commercial',
    'Construction',
    'Property',
    'Development',
    'Other',
  ],

  // Images for use throughout the site
  images: {
    hero: '/hero-bg.jpg',
    aboutMain: '/Carter Walking Away with equipment on back.jpg',
    aboutTeam: '/Carter With Equipment.jpg',
    aboutEquipment: '/Equipment standalone.jpg',
    equipmentHero: '/Equipment over city sundown.jpg',
    dronePhoto: '/Lidar Drone.jpg',
    forestEquipment: '/Forest Equipment shot.jpg',
    cowsEquipment: '/Equipment with cows in background.jpg',
    cowsEquipment2: '/Equipment with cows.2 .jpg',
    lookingAtYou: '/Looking at you with equipment.jpg',
    carterLongshot: '/Carter Longshot With Equipment.jpg',
  },
};

export type CompanyConfig = typeof companyConfig;