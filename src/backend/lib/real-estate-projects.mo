import Types "../types/real-estate-projects";

module {
  public type Project = Types.Project;
  public type Testimonial = Types.Testimonial;
  public type CompanyStats = Types.CompanyStats;

  let projects : [Project] = [
    {
      id = 1;
      name = "Greenwood Heights";
      location = "Whitefield";
      city = "Bangalore";
      propertyType = "Apartments";
      priceRangeMin = 4500000;
      priceRangeMax = 8500000;
      totalUnits = 240;
      availableUnits = 48;
      areaRangeSqft = "950 - 1,650 sq.ft";
      possessionDate = "Dec 2025";
      reraNumber = "RERA/KA/PROJ/2023/001";
      status = "Under Construction";
      description = "Greenwood Heights is a premium residential project nestled in the heart of Whitefield, Bangalore. Offering thoughtfully designed 2BHK and 3BHK apartments with modern amenities, this project is ideal for families seeking a serene yet connected lifestyle. Located near major IT corridors, residents enjoy seamless connectivity to work and recreation.";
      amenities = [
        "Swimming Pool",
        "Fully Equipped Gym",
        "Clubhouse",
        "24x7 Security",
        "Power Backup",
        "Kids Play Area",
        "Jogging Track",
        "Landscaped Gardens",
        "Indoor Games Room",
        "Covered Parking",
      ];
      images = [
        "https://picsum.photos/seed/project1a/800/600",
        "https://picsum.photos/seed/project1b/800/600",
        "https://picsum.photos/seed/project1c/800/600",
        "https://picsum.photos/seed/project1d/800/600",
        "https://picsum.photos/seed/project1e/800/600",
      ];
      featured = true;
    },
    {
      id = 2;
      name = "Royal Palms";
      location = "Powai";
      city = "Mumbai";
      propertyType = "Apartments";
      priceRangeMin = 12000000;
      priceRangeMax = 35000000;
      totalUnits = 180;
      availableUnits = 32;
      areaRangeSqft = "1,100 - 2,800 sq.ft";
      possessionDate = "Jun 2026";
      reraNumber = "RERA/MH/PROJ/2023/007";
      status = "Under Construction";
      description = "Royal Palms redefines luxury living in Mumbai's most sought-after neighbourhood — Powai. These ultra-premium 2BHK, 3BHK, and 4BHK residences offer panoramic lake views, world-class amenities, and unmatched connectivity to the financial capital's business districts. An address that speaks of success.";
      amenities = [
        "Infinity Swimming Pool",
        "World-Class Gym",
        "Sky Lounge",
        "24x7 Concierge",
        "Power Backup",
        "Kids Play Area",
        "Jogging Track",
        "Yoga Deck",
        "Home Theatre",
        "EV Charging Points",
        "Smart Home Automation",
      ];
      images = [
        "https://picsum.photos/seed/project2a/800/600",
        "https://picsum.photos/seed/project2b/800/600",
        "https://picsum.photos/seed/project2c/800/600",
        "https://picsum.photos/seed/project2d/800/600",
        "https://picsum.photos/seed/project2e/800/600",
      ];
      featured = true;
    },
    {
      id = 3;
      name = "Emerald Gardens";
      location = "Gachibowli";
      city = "Hyderabad";
      propertyType = "Villas";
      priceRangeMin = 8000000;
      priceRangeMax = 15000000;
      totalUnits = 96;
      availableUnits = 18;
      areaRangeSqft = "2,200 - 3,800 sq.ft";
      possessionDate = "Mar 2026";
      reraNumber = "RERA/TS/PROJ/2023/015";
      status = "Under Construction";
      description = "Emerald Gardens is an exclusive villa community in Gachibowli, Hyderabad's premier IT and financial district. Each villa is crafted with meticulous attention to detail, featuring private gardens, premium Italian fittings, and a host of resort-style amenities. Live the villa lifestyle without compromising on connectivity.";
      amenities = [
        "Private Garden",
        "Community Swimming Pool",
        "Clubhouse",
        "24x7 Security",
        "Power Backup",
        "Kids Play Area",
        "Jogging Track",
        "Basketball Court",
        "Senior Citizens Pavilion",
        "Festival Lawn",
      ];
      images = [
        "https://picsum.photos/seed/project3a/800/600",
        "https://picsum.photos/seed/project3b/800/600",
        "https://picsum.photos/seed/project3c/800/600",
        "https://picsum.photos/seed/project3d/800/600",
        "https://picsum.photos/seed/project3e/800/600",
      ];
      featured = true;
    },
    {
      id = 4;
      name = "Sunrise Township";
      location = "Sarjapur Road";
      city = "Bangalore";
      propertyType = "Plots";
      priceRangeMin = 2500000;
      priceRangeMax = 6000000;
      totalUnits = 350;
      availableUnits = 87;
      areaRangeSqft = "1,200 - 3,000 sq.ft";
      possessionDate = "Ready to Move";
      reraNumber = "RERA/KA/PROJ/2022/045";
      status = "Ready to Move";
      description = "Sunrise Township offers RERA-approved residential plots on Sarjapur Road — one of Bangalore's fastest-growing corridors. With wide internal roads, underground utilities, and lush green parks, this fully developed township is perfect for those who want to build their dream home on their own terms.";
      amenities = [
        "24x7 Security",
        "Wide Internal Roads",
        "Underground Utilities",
        "Water Supply",
        "Sewage Treatment Plant",
        "Parks and Open Spaces",
        "Street Lighting",
        "Commercial Zone",
      ];
      images = [
        "https://picsum.photos/seed/project4a/800/600",
        "https://picsum.photos/seed/project4b/800/600",
        "https://picsum.photos/seed/project4c/800/600",
        "https://picsum.photos/seed/project4d/800/600",
        "https://picsum.photos/seed/project4e/800/600",
      ];
      featured = false;
    },
    {
      id = 5;
      name = "Grand Plaza";
      location = "Andheri West";
      city = "Mumbai";
      propertyType = "Commercial";
      priceRangeMin = 5000000;
      priceRangeMax = 20000000;
      totalUnits = 120;
      availableUnits = 45;
      areaRangeSqft = "500 - 5,000 sq.ft";
      possessionDate = "Sep 2025";
      reraNumber = "RERA/MH/COMM/2023/012";
      status = "Under Construction";
      description = "Grand Plaza is a landmark commercial development in Andheri West — Mumbai's thriving business hub. Offering flexible office spaces, retail showrooms, and premium retail units, this Grade A commercial complex is designed for modern businesses. With LEED-certified green building standards and world-class infrastructure, Grand Plaza is the address of choice for leading enterprises.";
      amenities = [
        "24x7 Security",
        "High-Speed Elevators",
        "Centralized AC",
        "Power Backup",
        "Ample Parking",
        "Food Court",
        "Conference Rooms",
        "ATM and Banking",
        "EV Charging",
        "CCTV Surveillance",
      ];
      images = [
        "https://picsum.photos/seed/project5a/800/600",
        "https://picsum.photos/seed/project5b/800/600",
        "https://picsum.photos/seed/project5c/800/600",
        "https://picsum.photos/seed/project5d/800/600",
        "https://picsum.photos/seed/project5e/800/600",
      ];
      featured = false;
    },
    {
      id = 6;
      name = "Lotus Residency";
      location = "Madhapur";
      city = "Hyderabad";
      propertyType = "Apartments";
      priceRangeMin = 5500000;
      priceRangeMax = 9500000;
      totalUnits = 200;
      availableUnits = 64;
      areaRangeSqft = "1,050 - 1,750 sq.ft";
      possessionDate = "Dec 2025";
      reraNumber = "RERA/TS/PROJ/2023/028";
      status = "Under Construction";
      description = "Lotus Residency brings contemporary apartment living to Madhapur — Hyderabad's HITEC City hub. These intelligently designed 2BHK and 3BHK apartments are crafted for the modern professional, with premium finishes, smart home features, and a comprehensive amenities package that makes every day feel like a resort stay.";
      amenities = [
        "Swimming Pool",
        "Gym",
        "Clubhouse",
        "24x7 Security",
        "Power Backup",
        "Kids Play Area",
        "Jogging Track",
        "Multipurpose Hall",
        "Co-Working Space",
        "Rooftop Garden",
      ];
      images = [
        "https://picsum.photos/seed/project6a/800/600",
        "https://picsum.photos/seed/project6b/800/600",
        "https://picsum.photos/seed/project6c/800/600",
        "https://picsum.photos/seed/project6d/800/600",
        "https://picsum.photos/seed/project6e/800/600",
      ];
      featured = false;
    },
    {
      id = 7;
      name = "Silver Oak";
      location = "Hebbal";
      city = "Bangalore";
      propertyType = "Luxury Apartments";
      priceRangeMin = 12000000;
      priceRangeMax = 22000000;
      totalUnits = 144;
      availableUnits = 22;
      areaRangeSqft = "1,600 - 3,200 sq.ft";
      possessionDate = "Jun 2026";
      reraNumber = "RERA/KA/PROJ/2023/067";
      status = "Under Construction";
      description = "Silver Oak is Bangalore's most prestigious new address, nestled in the serene environs of Hebbal with stunning lake views. These ultra-luxury apartments offer unparalleled craftsmanship, imported marble flooring, designer modular kitchens, and a 5-star amenities experience. For those who have arrived — Silver Oak is the next step.";
      amenities = [
        "Olympic-Size Pool",
        "Spa and Wellness Centre",
        "Sky Clubhouse",
        "24x7 Concierge",
        "Power Backup",
        "Kids Club",
        "Tennis Court",
        "Private Theatre",
        "Wine Cellar Lounge",
        "Helipad",
        "Smart Home Automation",
        "EV Charging",
      ];
      images = [
        "https://picsum.photos/seed/project7a/800/600",
        "https://picsum.photos/seed/project7b/800/600",
        "https://picsum.photos/seed/project7c/800/600",
        "https://picsum.photos/seed/project7d/800/600",
        "https://picsum.photos/seed/project7e/800/600",
      ];
      featured = true;
    },
    {
      id = 8;
      name = "Bluebell Villas";
      location = "Manikonda";
      city = "Hyderabad";
      propertyType = "Villas";
      priceRangeMin = 15000000;
      priceRangeMax = 28000000;
      totalUnits = 72;
      availableUnits = 14;
      areaRangeSqft = "2,800 - 4,500 sq.ft";
      possessionDate = "Mar 2027";
      reraNumber = "RERA/TS/PROJ/2024/003";
      status = "New Launch";
      description = "Bluebell Villas is a boutique villa enclave in Manikonda, Hyderabad — designed for discerning buyers who seek privacy, luxury, and space. With only 72 exclusive villas, each residence features a private plunge pool, double-height living areas, imported fixtures, and a private terrace garden. Experience the joy of villa living in the heart of Hyderabad's most desirable suburb.";
      amenities = [
        "Private Plunge Pool",
        "Community Clubhouse",
        "Landscaped Gardens",
        "24x7 Security",
        "Power Backup",
        "Kids Play Area",
        "Jogging Track",
        "Badminton Court",
        "Multipurpose Hall",
        "Sewage Treatment Plant",
        "Rainwater Harvesting",
      ];
      images = [
        "https://picsum.photos/seed/project8a/800/600",
        "https://picsum.photos/seed/project8b/800/600",
        "https://picsum.photos/seed/project8c/800/600",
        "https://picsum.photos/seed/project8d/800/600",
        "https://picsum.photos/seed/project8e/800/600",
      ];
      featured = false;
    },
  ];

  let testimonials : [Testimonial] = [
    {
      id = 1;
      name = "Rajesh Kumar";
      location = "Whitefield, Bangalore";
      project = "Greenwood Heights";
      rating = 5;
      comment = "We booked our 3BHK in Greenwood Heights two years ago and moved in last month. The construction quality is exceptional — exactly what was promised in the brochure. The amenities are world-class and our kids absolutely love the play area. The team was transparent throughout. Highly recommend this builder!";
    },
    {
      id = 2;
      name = "Priya Sharma";
      location = "Powai, Mumbai";
      project = "Royal Palms";
      rating = 5;
      comment = "Royal Palms is everything I dreamed of. The lake view from my 14th floor apartment is breathtaking. The builder delivered possession on time, which is rare in Mumbai. The quality of fittings and finishes is truly premium — Italian marble, German hardware, the works. Worth every rupee!";
    },
    {
      id = 3;
      name = "Suresh Reddy";
      location = "Gachibowli, Hyderabad";
      project = "Emerald Gardens";
      rating = 5;
      comment = "Bought a villa in Emerald Gardens for my parents. The private garden is their favourite spot every morning. The builder was very professional, addressed every query promptly, and the handover was smooth. The community is fantastic — great neighbours and excellent maintenance. Very satisfied!";
    },
    {
      id = 4;
      name = "Anitha Menon";
      location = "Sarjapur, Bangalore";
      project = "Sunrise Township";
      rating = 4;
      comment = "We purchased a plot in Sunrise Township to build our own home. The infrastructure — roads, drainage, electricity — is all in place and well-maintained. The RERA documentation was completely transparent and the legal process was hassle-free. Building our dream home now. Thank you to the entire team!";
    },
    {
      id = 5;
      name = "Mohammed Farhan";
      location = "Madhapur, Hyderabad";
      project = "Lotus Residency";
      rating = 5;
      comment = "As an IT professional, I needed a home close to HITEC City without burning a hole in my pocket. Lotus Residency struck the perfect balance — premium quality, excellent location, and very reasonable pricing. The co-working space in the building is a game-changer for WFH days!";
    },
    {
      id = 6;
      name = "Kavitha Nair";
      location = "Hebbal, Bangalore";
      project = "Silver Oak";
      rating = 5;
      comment = "Silver Oak is simply magnificent. The lake view from the sky lounge takes your breath away at sunset. Every detail — from the lobby to the apartment finishes — reflects the builder's commitment to luxury. The concierge service is impeccable. This is not just a home, it's a lifestyle. Absolutely no regrets!";
    },
  ];

  public func getProjects() : [Project] {
    projects;
  };

  public func getFeaturedProjects() : [Project] {
    projects.filter(func(p) { p.featured });
  };

  public func getProjectById(id : Nat) : ?Project {
    projects.find(func(p) { p.id == id });
  };

  public func getTestimonials() : [Testimonial] {
    testimonials;
  };

  public func getCompanyStats() : CompanyStats {
    {
      projectsCompleted = 42;
      yearsInBusiness = 25;
      happyFamilies = 8500;
      citiesPresent = 8;
    };
  };
};
