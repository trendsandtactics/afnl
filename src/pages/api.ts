
const API_BASE = '/api';
const TOKEN_KEY = 'adminToken';

export const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) return { success: false, error: data.error || 'Login failed' };
    localStorage.setItem(TOKEN_KEY, data.token);
    return { success: true };
  } catch {
    return { success: false, error: 'Network error. Please try again.' };
  }
};

export const logout = () => localStorage.removeItem(TOKEN_KEY);

export const isLoggedIn = (): boolean => !!localStorage.getItem(TOKEN_KEY);

export const getAuthHeaders = (): Record<string, string> => {
  const token = localStorage.getItem(TOKEN_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const defaultContent = {
  header: {
    logo: "/futurenet-logo.png",
    logo2: "/1GlobalEnterprises.png",
    navLinks: [
      { label: "Home", path: "/" },
      { label: "About Us", path: "/about" },
      { label: "Services", path: "/services" },
      { label: "Global Presence", path: "/global-presence" },
    ],
    ctaLabel: "Contact Us",
    ctaLink: "/contact",
  },
  footer: {
    logo: "/futurenet-logo.png",
    tagline: "Arabian Future Net Shipping Company is an international freight forwarder headquartered in Dammam with branches in Riyadh and Jeddah, providing comprehensive logistics solutions worldwide.",
    email: "info.sa@futurenetlogistics.com",
    copyright: "© Arabian Future Net Shipping Company. All Rights Reserved.",
    offices: [
      {
        city: "Dammam (Headquarter)",
        cr: "CR No: 2050159935",
        address: ["Building No.2817, Secondary No9403", "King Faisal Road, Al Tubebayshi Dist.", "Dammam, KSA 32233"],
        phone: "+966 13 343 0003",
        direct: "+966 13 849 8630 / 8631",
      },
      {
        city: "Riyadh",
        cr: "CR No: 1010867642",
        address: ["Room No. T18, Rail Business Centre", "Bldg No. 3823, Omar Aimukhtar St", "Thulaim, Riyadh 11332"],
        phone: "+966 11 295 0020",
        direct: "+966 13 849 8639",
      },
      {
        city: "Jeddah",
        cr: "CR No: 4030498909",
        address: ["Room No. 408, Saudi Business Centre", "Al-Madinah Al-Munawarah Road", "Jeddah 22234, Saudi Arabia"],
        phone: "+966 12 578 0874",
        direct: "+966 13 849 8632 / 8633",
      },
    ],
    services: [
      { title: "Ocean Freight", link: "/services/ocean-freight" },
      { title: "Air Freight", link: "/services/air-freight" },
      { title: "Customs Clearance", link: "/services/customs-clearance" },
      { title: "Transportation", link: "/services/transportation" },
      { title: "Warehousing", link: "/services/warehousing" },
      { title: "Project Cargo", link: "/services/project-cargo" },
      { title: "3PL Services", link: "/services/3pl" },
    ],
  },
  countrySelector: {
    items: [
      { country: "SINGAPORE", company: "OECL", website: "https://www.oecl.sg/home", priority: 1, flag: "/sg.svg", slug: "" },
      { country: "MALAYSIA", company: "OECL", website: "https://www.oecl.sg/malaysia/home", priority: 2, flag: "/my.svg", slug: "malaysia" },
      { country: "INDONESIA", company: "OECL", website: "https://www.oecl.sg/indonesia/home", priority: 3, flag: "/id.svg", slug: "indonesia" },
      { country: "THAILAND", company: "OECL", website: "https://www.oecl.sg/thailand/home", priority: 4, flag: "/th.svg", slug: "thailand" },
      { country: "MYANMAR", company: "GC", website: "https://www.globalconsol.com/myanmar", priority: 5, flag: "/mm.svg", slug: "myanmar" },
      { country: "CHINA", company: "Haixun", website: "https://www.haixun.co/", priority: 6, flag: "/cn.svg", slug: "china" },
      { country: "AUSTRALIA", company: "GGL", website: "https://www.gglaustralia.com/", priority: 7, flag: "/au.svg", slug: "australia" },
      { country: "INDIA", company: "OECL", website: "https://www.oecl.sg/india/home", priority: 8, flag: "/in.svg", slug: "india" },
      { country: "BANGLADESH", company: "GC", website: "https://www.globalconsol.com/bangladesh", priority: 9, flag: "/lk.svg", slug: "sri-lanka" },
      { country: "PAKISTAN", company: "GC", website: "https://www.globalconsol.com/pakistan/home", priority: 10, flag: "/pk.svg", slug: "" },
      { country: "SRI LANKA", company: "GC", website: "https://www.globalconsol.com/sri-lanka", priority: 11, flag: "/bd.svg", slug: "bangladesh" },
      { country: "UAE", company: "FNL", website: "https://www.futurenetlogistics.com/", priority: 12, flag: "/ae.svg", slug: "uae" },
      { country: "SAUDI ARABIA", company: "AMASS", website: "https://amassmiddleeast.com/", priority: 13, flag: "/sa.svg", slug: "saudi-arabia" },
      { country: "USA", company: "GGL", website: "https://gglusa.us/", priority: 14, flag: "/us.svg", slug: "usa" },
      { country: "UK", company: "GGL", website: "https://www.ggl.sg/uk", priority: 15, flag: "/gb.svg", slug: "uk" },
    ],
  },
  home: {
    seo: {
      title: "Arabian Future Net - Global Logistics Solutions",
      description: "Arabian Future Net Shipping Company is an international freight forwarder and logistics provider headquartered in Dammam, Saudi Arabia.",
      keywords: "Arabian Future Net, logistics, freight forwarding, Saudi Arabia, Dammam, Riyadh, Jeddah",
    },
    hero: {
      video: "/heroone.mp4",
      portalLinks: [
        { icon: "Users", title: "Customer Portal", url: "https://consolmate.com/auth/login/8", external: true },
        { icon: "UserCircle", title: "Partner Portal", url: "https://pp.onlinetracking.co/auth/login/8", external: true },
        { icon: "SearchCode", title: "Tracking", url: "http://ec2-13-229-38-56.ap-southeast-1.compute.amazonaws.com:8081/ords/f?p=107:102:::::P0_GROUP_RID:231", external: true },
        { icon: "Ship", title: "Schedule", url: "http://ec2-13-229-38-56.ap-southeast-1.compute.amazonaws.com:8081/ords/f?p=107:104:::::P0_GROUP_RID:231", external: true },
        { icon: "Calendar", title: "Quote", url: "/contact", external: false },
      ],
    },
    aboutUs: {
      title: "About Us",
      description1: "Arabian Future Net Shipping Company is an international freight forwarder and logistics provider with head quarter in Dammam & branch office in Jeddah and Riyadh. We offer premium logistics services to businesses worldwide, a wide range of international and domestic transportation and logistics services. Our personal service and expert knowledge of freight forwarding is unrivalled.",
      description2: "We provide seamless integration of various transportation modes such as sea freight, air freight and road freight, as well as diversified logistics services in Warehousing, Material Handling. Arabian Future Net is well equipped to handle worldwide door-to-door delivery, custom clearance, dangerous or perishable goods, break bulk / project cargos etc.",
      image: "/7.png",
      buttonText: "Learn More",
      buttonLink: "/about",
    },
    visionMission: {
      vision: {
        title: "Our Vision",
        description: "Arabian Future Net, to be the leading global logistics solution provider thru our most advanced systems combined with well experienced logistics professionals.",
      },
      mission: {
        title: "Our Mission",
        description: "Arabian Future Net, to be customers first choice for following services: Customised logistics solutions with integrated processes with clients thru our most advanced WMS & distribution module with e-commerce capability. FCL, LCL, Air Freight & Freight Management, Liquid Transportation solutions Projects & Break Bulk.",
      },
    },
    services: {
      title: "Our Core Services",
      subtitle: "Comprehensive logistics solutions designed to support global trade with reliability, efficiency, and scale.",
      items: [
        { image: "/1.png", title: "Ocean Freight", description: "Complete FCL and LCL services with flexible sailings, transparent pricing, and a reliable global partner network.", icon: "Anchor", link: "/services/ocean-freight" },
        { image: "/2.png", title: "Air Freight", description: "Time-critical air freight solutions with global reach, priority handling, and optimized carrier selection.", icon: "Plane", link: "/services/air-freight" },
        { image: "/3.png", title: "Customs Clearance", description: "End-to-end customs brokerage ensuring smooth clearance, regulatory compliance, and on-time delivery.", icon: "FileCheck", link: "/services/customs-clearance" },
        { image: "/truck12.png", title: "Transportation", description: "Dedicated domestic transportation fleet enabling fast, reliable, and scalable distribution operations.", icon: "Truck", link: "/services/transportation" },
        { image: "/5.png", title: "Warehousing", description: "Secure storage, inventory management, and value-added warehousing solutions for modern supply chains.", icon: "Warehouse", link: "/services/warehousing" },
        { image: "/4.png", title: "Project Cargo", description: "Expert handling of oversized, heavy-lift, and complex cargo for infrastructure and industrial projects.", icon: "Package", link: "/services/project-cargo" },
        { image: "/6.png", title: "3PL Services", description: "End-to-end third-party logistics solutions including warehousing, distribution, and supply chain management.", icon: "Warehouse", link: "/services/3pl" },
      ],
    },
    globalPresenceSection: {
      title: "Global Presence",
      description: "Our logistics network spans across continents, enabling seamless global shipping solutions.",
      ctaText: "Explore Our Global Network",
      ctaLink: "/global-presence",
    },
    memberships: {
      title: "Our Industry Certifications",
      items: [
        { src: "/bifaa1.png", alt: "Industry Certification 1" },
        { src: "/fiataa1.png", alt: "Industry Certification 2" },
      ],
    },
    quickEnquiry: {
      title: "Quick Enquiry",
      description: "Have a question? Fill out the form below and we'll get back to you shortly.",
      formEndpoint: "https://formsubmit.co/info.sa@futurenetlogistics.com",
    },
  },
  about: {
    seo: {
      title: "About Us | Arabian Future Net",
      description: "Learn about Arabian Future Net Shipping Company, our mission, vision, and commitment to delivering efficient worldwide logistics services.",
      keywords: "about Arabian Future Net, logistics company profile, global freight experts, logistics mission",
    },
    hero: {
      title: "About",
      subtitle: "International freight forwarder and logistics provider headquartered in Dammam, Saudi Arabia",
    },
    mainSection: {
      title: "Who We Are",
      paragraphs: [
        "Arabian Future Net Shipping Company is an international freight forwarder and logistics provider with headquarters in Dammam and branch offices in Jeddah and Riyadh. We offer premium logistics services to businesses worldwide, including a wide range of international and domestic transportation and logistics services.",
        "We provide seamless integration of various transportation modes such as sea freight, air freight, and road freight, as well as diversified logistics services in warehousing and material handling. Arabian Future Net is well equipped to handle worldwide door-to-door delivery, customs clearance, dangerous or perishable goods, break bulk, and project cargo.",
        "Our organizational structure is simple which makes the communication process very effective and much satisfactory for our clients. We are providing total logistics solutions to many customers. Our extensive network of carefully selected business partners and the committed work force have taken us far ahead, combining all the benefits of in-depth local knowledge with truly global expertise. Arabian Future Net is part of world's largest network 'World Cargo Alliance' (WCA) and are able to handle shipments to and from any part of the world using our own offices & agents worldwide.",
      ],
      image: "/lovable-uploads/5393fdcb-7f92-46b2-81be-d1997d8dc3a6.jpg",
    },
    vision: {
      title: "Our Vision",
      content: "Arabian Future Net, to be the leading global logistics solution provider through our most advanced systems combined with well experienced logistics professionals.",
    },
    mission: {
      title: "Our Mission",
      content: "To be customers' first choice for customised logistics solutions with integrated processes, advanced WMS & distribution module with e-commerce capability, FCL, LCL, Air Freight, Freight Management, Liquid Transportation solutions, Projects & Break Bulk.",
    },
  },
  services: {
    seo: {
      title: "Our Services | Arabian Future Net",
      description: "Explore the full range of logistics services offered by Arabian Future Net including air freight, ocean freight, customs clearance, and more.",
      keywords: "logistics services, freight forwarding, customs clearance, warehousing, transportation",
    },
    hero: {
      title: "Our Logistics Services",
      subtitle: "From air and ocean freight to specialized transportation solutions, we deliver end-to-end logistics excellence.",
      image: "/lovable-uploads/gp.jpg.tf",
    },
    items: [
      { image: "/1.png", title: "Ocean Freight", description: "Complete FCL and LCL services with flexible sailings, transparent pricing, and a reliable global partner network.", icon: "Anchor", link: "/services/ocean-freight" },
      { image: "/2.png", title: "Air Freight", description: "Time-critical air freight solutions with global reach, priority handling, and optimized carrier selection.", icon: "Plane", link: "/services/air-freight" },
      { image: "/3.png", title: "Customs Clearance", description: "End-to-end customs brokerage ensuring smooth clearance, regulatory compliance, and on-time delivery.", icon: "FileCheck", link: "/services/customs-clearance" },
      { image: "/truck12.png", title: "Transportation", description: "Dedicated domestic transportation fleet enabling fast, reliable, and scalable distribution operations.", icon: "Truck", link: "/services/transportation" },
      { image: "/5.png", title: "Warehousing", description: "Secure storage, inventory management, and value-added warehousing solutions for modern supply chains.", icon: "Warehouse", link: "/services/warehousing" },
      { image: "/4.png", title: "Project Cargo", description: "Expert handling of oversized, heavy-lift, and complex cargo for infrastructure and industrial projects.", icon: "Package", link: "/services/project-cargo" },
      { image: "/6.png", title: "3PL Services", description: "End-to-end third-party logistics solutions including warehousing, distribution, and supply chain management.", icon: "Warehouse", link: "/services/3pl" },
    ],
  },
  contact: {
    seo: {
      title: "Contact Us | Arabian Future Net",
      description: "Get in touch with Arabian Future Net for shipment inquiries, logistics support, and tailored freight solutions.",
      keywords: "contact Arabian Future Net, logistics inquiry, freight support, shipping contact",
    },
    hero: {
      title: "Contact Us",
      subtitle: "Reach out or visit any of our offices across Saudi Arabia",
    },
    offices: [
      {
        city: "Dammam (Headquarter)",
        cr: "CR No: 2050159935",
        address: "Building No.2817, Secondary No9403, King Faisal Road, Al Tubebayshi Dist., Dammam, KSA 32233",
        phone: "+966 13 343 0003",
        email: "info.sa@futurenetlogistics.com",
        map: "https://www.google.com/maps/d/embed?mid=1PGeR21X0gkhMgwbEQ1wziKMNJxtPLtA&ehbc=2E312F&noprof=1",
      },
      {
        city: "Riyadh",
        cr: "CR No: 1010867642",
        address: "Room No. T18, Rail Business Centre, Bldg No. 3823, Omar Aimukhtar St, Thulaim, Riyadh 11332",
        phone: "+966 11295 0020",
        email: "info.sa@futurenetlogistics.com",
        map: "https://www.google.com/maps/d/embed?mid=1FX9YaRjZDnKIpTb7ysNk8hs42t0m8kQ&ehbc=2E312F&noprof=1",
      },
      {
        city: "Jeddah",
        cr: "CR No: 4030498909",
        address: "Room No: 408, Saudi Business Centre 7859, Al-Madinah Al-Munawarah Road, Al Sharafeyah, Jeddah 4542-22234",
        phone: "+966 12 578 0874",
        email: "info.sa@futurenetlogistics.com",
        map: "https://www.google.com/maps/d/embed?mid=1nCIw5f2uLw0g_6L6jZDYZRKv8IXf_2M&ehbc=2E312F&noprof=1",
      },
    ],
  },
  careers: {
    seo: {
      title: "Careers | Arabian Future Net",
      description: "Join the Arabian Future Net team. Explore career opportunities in freight forwarding and global logistics.",
      keywords: "careers, jobs, Arabian Future Net, logistics jobs, freight forwarding careers",
    },
    hero: {
      title: "Join Our Global Team",
      description: "Build your career with one of the region's leading logistics companies. We're looking for passionate individuals to join our mission of connecting the world through exceptional logistics solutions.",
    },
    benefits: {
      title: "Why Choose Arabian Future Net?",
      description: "At Arabian Future Net, we believe our people are our greatest asset. We foster an environment where talent thrives and careers flourish.",
      items: [
        { title: "Global Opportunities", description: "Work with diverse teams across multiple countries.", icon: "Globe" },
        { title: "Career Growth", description: "Continuous learning and development programs.", icon: "TrendingUp" },
        { title: "Inclusive Culture", description: "A workplace that values every individual's contribution.", icon: "Heart" },
      ],
    },
    opportunities: {
      title: "Current Opportunities",
      description: "Explore exciting career opportunities across our various departments and locations.",
      message: "Career opportunities coming soon. Stay tuned!",
    },
    cta: {
      title: "Ready to Start Your Journey?",
      description: "Don't see the right position? Send us your resume and we'll keep you in mind for future opportunities.",
    },
  },
  globalPresence: {
    seo: {
      title: "Global Presence | Arabian Future Net",
      description: "Arabian Future Net operates across multiple countries. Discover our worldwide office network.",
      keywords: "global presence, worldwide offices, international logistics, Arabian Future Net locations",
    },
    mapEmbedUrl: "https://www.google.com/maps/d/u/0/embed?mid=1rF5337I7j7xk98at6ZPdMul4aglzrLg&z=12",
    countries: [
      {
        code: "in", name: "India", lat: 19.1061, lng: 72.883,
        cities: [
          { name: "Mumbai", lat: 19.1061, lng: 72.883, address: "Town Center - 2,Office No.607,6th Floor, Marol,Andheri Kurla Road,Andheri East, Mumbai - 400059.", contacts: ["+91 8879756838, 022-35131688 / 35113475 / 35082586"], email: "info@oecl.sg" },
          { name: "Delhi", lat: 28.5894, lng: 77.0318, address: "Plot No. 15, 1st Floor,Block C, Pocket 8, Sector 17, Dwarka,New Delhi 110075", contacts: ["+91 11 41088871"], email: "info@oecl.sg" },
          { name: "Chennai Warehouse", lat: 13.0231, lng: 79.9632, address: "Survey No.209/6A(Part)209/6B(Part), Mannur & Valarpuram Village, Perambakkam Road, Sriperumbudur Taluk, Kanchipuram District-602105", contacts: ["+91 9994355523"], email: "info@oecl.sg" },
          { name: "Chennai", lat: 13.0068, lng: 80.2048, address: "Roma Building, Door No. 10, 3rd Floor, G.S.T. Road, Alandur, Chennai-600 016", contacts: ["044 4689 4646"], email: "info@oecl.sg" },
          { name: "Kerala", lat: 9.9323, lng: 76.2996, address: "CC 59/801A Elizabeth Memorial Building, Thevara Ferry Jn, Cochin 682013 , Kerala.", contacts: ["+91 484 4019192 / 93"], email: "info@oecl.sg" },
          { name: "Hyderabad", lat: 17.4425, lng: 78.4735, address: "H.No. 1-8-450/1/A-7 Indian Airlines colony ,Opp Police Lines, BegumpetHyderabad-500016,Telangana", contacts: ["040-49559704"], email: "info@oecl.sg" },
          { name: "Bangalore", lat: 13.0185, lng: 77.6419, address: "3C-964 IIIrd Cross Street,HRBR LAYOUT 1st Block,Kalayan Nagar Bannaswadi,Bengaluru - 560043.", contacts: ["+91 9841676259"], email: "info@oecl.sg" },
          { name: "Kolkata", lat: 22.5745, lng: 88.4353, address: "Imagine Techpark, Unit No. 10,19th. Floor, Block DN 6, Sector - VSalt Lake City, Kolkata,West Bengal, India - 700091", contacts: ["+91 33 4814 9162 / 63"], email: "info@oecl.sg" },
        ],
      },
      {
        code: "my", name: "Malaysia", lat: 1.4842, lng: 103.7629,
        cities: [
          { name: "PASIRGUDANG", lat: 1.4842, lng: 103.7629, address: "Unit 20-03A, Level 20 Menara Zurich, 15 Jalan Dato Abdullah Tahir, 80300 Johor Bahru", contacts: ["+603-3319 2778 / 74 / 75, 79"], email: "info@oecl.sg" },
          { name: "PORTKLANG", lat: 2.9982, lng: 101.3831, address: "MTBBT 2, 3A-5, Jalan Batu Nilam 16, The Landmark (Behind AEON Mall), Bandar Bukit Tinggi 2, 41200, Klang, Selangor D.E", contacts: ["+603 - 3319 2778 / 74 / 75"], email: "info@oecl.sg" },
        ],
      },
      {
        code: "ae", name: "United Arab Emirates (UAE)", lat: 25.2048, lng: 55.2708,
        cities: [
          { name: "Dubai", lat: 25.2048, lng: 55.2708, address: "Office # 509, Al Nazar Plaza, Oud Metha, Dubai, U.A.E", contacts: ["+971 4 3433388"], email: "" },
          { name: "JEBEL ALI", lat: 24.9857, lng: 55.1436, address: "Warehouse# Zg06, Near Roundabout 13, North Zone, p. B No: 30821, jebel Ali, Dubai, U.A.E", contacts: ["+971 4 8819787"], email: "" },
          { name: "ABU DHABI", lat: 24.4539, lng: 54.3773, address: "PB No: 30500, Office 3-1, Unit 101, 1st Floor, Al Jaber Jewellery Building, Al Khalidiya, Abu Dhabi, U.A.E", contacts: ["+971 50 4337214"], email: "" },
        ],
      },
      {
        code: "cn", name: "China", lat: 22.54262, lng: 114.11696,
        cities: [
          { name: "China", lat: 22.54262, lng: 114.11696, address: "13C02, Block A, Zhaoxin Huijin Plaza 3085 Shennan East Road, Luohu, Shenzhen.", contacts: ["+86 75582222447"], email: "helen@haixun.co" },
        ],
      },
      {
        code: "sg", name: "Singapore", lat: 1.3521, lng: 103.8198,
        cities: [
          { name: "Singapore", lat: 1.3521, lng: 103.8198, address: "Blk 511 Kampong Bahru Road, #03-01 Keppel Distripark, Singapore - 099447", contacts: ["+ 65 69080838"], email: "info@oecl.sg" },
        ],
      },
      {
        code: "id", name: "Indonesia", lat: -6.2088, lng: 106.8456,
        cities: [
          { name: "Jakarta", lat: -6.2088, lng: 106.8456, address: "408, Lina Building, JL.HR Rasuna Said kav B7, Jakarta", contacts: ["+62 21 529 20292, 522 4887"], email: "logistics.jkt@oecl.sg" },
          { name: "Surabaya", lat: -7.2575, lng: 112.7521, address: "Japfa Indoland Center, Japfa Tower 1, Lantai 4/401-A JL Jend, Basuki Rahmat 129-137, Surabaya 60271", contacts: ["+62 21 529 20292, 522 4887"], email: "logistics.jkt@oecl.sg" },
        ],
      },
      {
        code: "lk", name: "Sri Lanka", lat: 6.9271, lng: 79.8612,
        cities: [
          { name: "Colombo", lat: 6.9271, lng: 79.8612, address: "Ceylinco House, 9th Floor, No. 69, Janadhipathi Mawatha, Colombo 01, Sri Lanka", contacts: ["+94 114477499", "+94 114477494 / 98"], email: "info.cmb@globalconsol.com" },
        ],
      },
      {
        code: "th", name: "Thailand", lat: 13.72957, lng: 100.53095,
        cities: [
          { name: "Bangkok", lat: 13.72957, lng: 100.53095, address: "109 CCT Building, 3rd Floor, Rm.3, Surawong Road, Suriyawongse, Bangrak, Bangkok 10500 109", contacts: ["+662-634-3240", "+662-634-3942"], email: "info@oecl.sg" },
        ],
      },
      {
        code: "mm", name: "Myanmar", lat: 16.8409, lng: 96.1735,
        cities: [
          { name: "Yangon", lat: 16.8409, lng: 96.1735, address: "No.608, Room 8B, Bo Soon Pat Tower, Merchant Street, Pabedan Township, Yangon, Myanmar", contacts: ["+951 243158", "+951 377985, 243101"], email: "info@globalconsol.com" },
        ],
      },
      {
        code: "pk", name: "Pakistan", lat: 24.8608, lng: 67.0097,
        cities: [
          { name: "Karachi", lat: 24.8608, lng: 67.0097, address: "Suite No. 507 & 508, 5th Floor Fortune Center, Block-6, P.E.C.H.S, Shahrah-e-Faisal, Karachi, Pakistan", contacts: ["+92 21 34542881/ +92 21 34542882/ +92 21 34542883/ +92 21 34542884"], email: "info.pk@ggl.sg" },
          { name: "Lahore", lat: 31.5204, lng: 74.3487, address: "Office # 301, 3rd Floor, Gulberg Arcade Main Market, Gulberg 2, Lahore, Pakistan", contacts: ["+92 42-35782306/07/08"], email: "info.pk@globalconsol.com" },
        ],
      },
      {
        code: "us", name: "United States (USA)", lat: 41.8622, lng: -87.7209,
        cities: [
          { name: "Chicago", lat: 41.8622, lng: -87.7209, address: "939 W. North Avenue, Suite 750, Chicago, IL 60642", contacts: ["+1 847 254 7320"], email: "info@gglusa.us" },
          { name: "New York", lat: 37.4545, lng: -122.1818, address: "New Jersey Branch, 33 Wood Avenue South Suite 600, Iselin, NJ 08830", contacts: ["+1 732 456 6780"], email: "info@gglusa.us" },
          { name: "Los Angeles", lat: 40.533, lng: -74.3481, address: "2250 South Central Avenue Compton, CA 90220", contacts: ["+1 310 928 3903"], email: "info@gglusa.us" },
        ],
      },
      {
        code: "gb", name: "United Kingdom (UK)", lat: 51.5074, lng: -0.1278,
        cities: [
          { name: "London", lat: 51.5074, lng: -0.1278, address: "167-169 Great Portland Street 5th Floor, London W1W 5PF, United Kingdom", contacts: ["+44 (0) 203 393 9508"], email: "" },
        ],
      },
      {
        code: "au", name: "Australia", lat: -37.7064, lng: 144.8503,
        cities: [
          { name: "Melbourne", lat: -37.7064, lng: 144.8503, address: "Suite 5, 7-9 Mallet Road, Tullamarine, Victoria, 3043", contacts: ["Mob: +61 432254969", "Tel: +61 388205157"], email: "info@gglaustralia.com" },
        ],
      },
    ],
  },
  airFreight: {
    seo: {
      title: "Air Freight Services | Arabian Future Net",
      description: "Fast and reliable air freight solutions for time-sensitive cargo. Global air freight forwarding services.",
      keywords: "air freight, air cargo, express air shipping, international air freight",
    },
    hero: {
      title: "Air Freight Solutions",
      subtitle: "Tailored air freight solutions to meet your unique requirements",
      image: "/lovable-uploads/dee91447-9c78-494b-b9f1-b5bb211850fd.png",
    },
    main: {
      title: "Comprehensive Air Freight Services",
      description1: "At Arabian Future Net Shipping Company, we offer a comprehensive range of air freight solutions tailored to meet your time-sensitive and high-priority shipping needs. Our expert air freight teams handle air import, export, and express shipments with precision, offering seamless door-to-door services across global trade lanes.",
    },
    features: [
      { icon: "Clock", title: "Time-Definite Deliveries", description: "Flexible options including next-flight-out, express, and deferred services to meet critical timelines." },
      { icon: "Plane", title: "Cargo Consolidation", description: "Efficient consolidation services to optimize costs and reduce handling time." },
      { icon: "Globe", title: "Specialized Handling", description: "Capabilities to manage high-value, sensitive, or perishable cargo with care and compliance." },
      { icon: "Clock", title: "Real-Time Shipment Tracking", description: "Full visibility and status updates through integrated tracking systems." },
      { icon: "Headset", title: "Customs Clearance Support", description: "End-to-end handling of documentation, customs brokerage, and compliance to streamline international transit." },
    ],
    cta: {
      title: "Ready to Ship with Us?",
      description: "Contact our team today for tailored air freight solutions.",
    },
  },
  oceanFreight: {
    seo: {
      title: "Ocean Freight Services | Arabian Future Net",
      description: "Cost-effective ocean freight solutions including FCL, LCL, and NVOCC services.",
      keywords: "ocean freight, sea freight, FCL, LCL, container shipping",
    },
    hero: {
      title: "Ocean Freight Solutions",
      subtitle: "Connecting you globally with comprehensive ocean freight services",
      image: "/lovable-uploads/017c0382-1cde-4d08-9edf-c97fb93d7812.png",
    },
    main: {
      title: "Comprehensive Ocean Freight Services",
      paragraphs: [
        "At Arabian Future Net Shipping Company, our dedicated Ocean Freight Department specializes in comprehensive freight management services for both Less-than-Container Load (LCL) and Full Container Load (FCL) shipments. Leveraging a well-established, reliable global partner network, we ensure efficient coordination of every step—from collection at the shipper's door, through secure storage and customs brokerage, to timely delivery at the consignee's door. Our end-to-end service seamlessly integrates customs clearance and compliance, minimizing delays and ensuring smooth transit across borders.",
        "We offer a broad range of scheduled and multi-route services that connect key global economies, providing flexible options to meet diverse shipping needs. Our specialized Carrier Pricing Department works closely with clients to design customized freight solutions tailored to specific transit times, cost targets, and cargo requirements, ensuring optimal value and performance.",
        "Transparency and communication are core to our service philosophy. Through a user-friendly, menu-driven tracking system, clients can select which shipment milestones they wish to be notified about, avoiding unnecessary alerts while keeping them informed of critical updates. This personalized approach to communication enhances visibility and peace of mind throughout the shipping process.",
        "Backed by extensive industry expertise and a commitment to excellence, Arabian Future Net Shipping Company Ocean Freight Department delivers reliable, efficient, and cost-effective global shipping solutions designed to support your business growth and logistics needs.",
      ],
    },
    cta: {
      title: "Ready to Ship Your Cargo?",
      description: "Contact our team today for tailored ocean freight solutions.",
    },
  },
  customsClearance: {
    seo: {
      title: "Customs Clearance Services | Arabian Future Net",
      description: "Expert solutions for seamless border crossings and efficient customs clearance for your shipments.",
      keywords: "customs clearance, import clearance, export clearance, regulatory compliance, logistics",
    },
    hero: {
      title: "Customs Clearance Services",
      subtitle: "Expert solutions for seamless border crossings",
      image: "/lovable-uploads/69e62ea0-d95b-4595-bc19-74a30fa4d4a3.png",
    },
    main: {
      title: "Seamless Customs Clearance Solutions",
      description1: "Navigating the complexities of global trade is simplified with our expert customs clearance services. We ensure your shipments move smoothly across borders, handling all aspects of the process from accurate documentation and tariff classification to regulatory compliance and specialized cargo handling.",
      description2: "Our experienced team stays abreast of evolving regulations, leverages advanced technology for expedited clearance, and maintains strong relationships with customs authorities worldwide. We prioritize transparency and open communication, providing real-time updates and peace of mind, allowing you to focus on your core business.",
    },
    features: [
      { icon: "FileCheck", title: "Documentation Expertise", description: "Our team ensures all your customs documentation is accurate, complete, and submitted correctly, preventing delays and ensuring compliance with international regulations." },
      { icon: "ShieldCheck", title: "Regulatory Compliance", description: "Stay compliant with constantly evolving international trade regulations. We keep up-to-date with changes to ensure your shipments meet all legal requirements." },
      { icon: "Lightbulb", title: "Expert Consultation", description: "Our customs experts provide guidance on duty and tax implications, helping you make informed decisions and optimize your international shipping strategy." },
    ],
    cta: {
      title: "Need Customs Clearance Services?",
      description: "Contact our customs experts today for seamless border crossings.",
    },
  },
  transportation: {
    seo: {
      title: "Transportation Services | Arabian Future Net",
      description: "Reliable road and multimodal transportation solutions for your cargo.",
      keywords: "transportation, trucking, road freight, multimodal, logistics",
    },
    hero: {
      title: "Transportation",
      subtitle: "Reliable domestic and international transportation services",
      image: "/trucks.png",
    },
    main: {
      title: "Comprehensive Transportation Services",
      paragraphs: [
        "Arabian Future Net Shipping Company proudly operates a dedicated fleet of vehicles designed to guarantee timely and efficient domestic distribution and delivery services. Our modern and well-maintained fleet, combined with advanced route planning and real-time tracking technologies, ensures that your shipments reach their destinations promptly and securely.",
        "Supported by a robust operational infrastructure, we provide our clients with high productivity, frequent service schedules, and fast, reliable distribution across the region and beyond. Whether it's last-mile delivery or bulk transportation, our team of experienced logistics professionals is committed to optimizing every stage of the distribution process.",
        "At Arabian Future Net Shipping Company, we understand that dependable transportation is critical to your supply chain's success. That's why we focus on flexibility, scalability, and transparency—offering tailored solutions to meet the unique demands of each client. Our proactive approach to managing shipments minimizes delays and disruptions, helping you maintain smooth operations and satisfy your customers.",
        "From time-sensitive deliveries to complex distribution requirements, Arabian Future Net Shipping Company stands as a trusted partner, dedicated to delivering excellence in every aspect of transportation and distribution.",
      ],
    },
    cta: {
      title: "Ready to Transport Your Cargo?",
      description: "Contact our team today for reliable transportation solutions.",
    },
  },
  warehousing: {
    seo: {
      title: "Warehousing & Distribution | Arabian Future Net",
      description: "Strategic warehousing and distribution solutions to optimize your supply chain.",
      keywords: "warehousing, distribution, 3PL, storage, supply chain, logistics",
    },
    hero: {
      title: "Warehousing Solutions",
      subtitle: "Premier supply chain solutions for efficient storage and distribution",
      image: "/lovable-uploads/f1470500-0713-40b7-85ec-9de41b116f2f.png",
    },
    main: {
      title: "Comprehensive Warehousing Services",
      paragraphs: [
        "Arabian Future Net Shipping Company is a leading supply chain solutions provider, offering end-to-end logistics services tailored to a wide range of industries. We manage the full flow of goods—from suppliers to manufacturers (parts and components), from manufacturers to resellers and consumers (finished products), and from consumers back to OEMs (returns and spares).",
        "Our advanced warehouses are fully equipped with cutting-edge Warehouse Management Systems (WMS), providing complete visibility, real-time inventory control, and features like online picking and automated reorder notifications.",
        "Our skilled warehouse team is experienced in handling diverse client needs and is supported by specialized teams in forwarding and land transportation, ensuring seamless integration across the supply chain.",
        "With scalable, efficient, and reliable solutions, Arabian Future Net Shipping Company helps businesses streamline operations and drive long-term growth.",
      ],
    },
    features: [
      { icon: "Package", title: "Consolidation & Deconsolidation", description: "" },
      { icon: "Box", title: "Pick & Pack", description: "" },
      { icon: "Globe", title: "Storage & Distribution", description: "" },
      { icon: "Timer", title: "Inventory & Purchase Order Management", description: "" },
      { icon: "Shield", title: "Value-Added Services (labelling, kitting, inspections)", description: "" },
    ],
    cta: {
      title: "Ready to Optimize Your Storage?",
      description: "Contact our team today for tailored warehousing solutions.",
    },
  },
  projectCargo: {
    seo: {
      title: "Project Cargo Services | Arabian Future Net",
      description: "Specialized logistics for large, heavy, and complex project cargo.",
      keywords: "project cargo, heavy lift, oversized cargo, multimodal transport, logistics solutions",
    },
    hero: {
      title: "Project Cargo Services",
      description: "At Arabian Future Net Shipping Company, we specialize in managing project cargo—the transportation of large, heavy, high-value, or complex pieces of equipment and materials essential to major infrastructure, engineering, or industrial projects. Our expertise ensures that these shipments receive the customized handling, multimodal transport solutions, and precise coordination needed to meet strict timelines and safety standards.",
      image: "/lovable-uploads/4352121a-5a9c-4997-9683-5b5422daf721.png",
    },
    characteristics: {
      title: "Key Characteristics of Project Cargo",
      items: [
        { icon: "Package", title: "Oversized & Heavy Lift", description: "We handle cargo that exceeds standard shipping dimensions, such as turbines, generators, construction machinery, oil rigs, and windmill components." },
        { icon: "Settings", title: "Customized Handling", description: "Our services include specialized equipment like cranes, flat racks, heavy-duty trailers, and rigging systems to ensure safe and efficient transport." },
        { icon: "Truck", title: "Multimodal Transport", description: "We coordinate multiple modes of transport—sea, air, road, and rail—to move cargo from the origin to often remote or underdeveloped project sites." },
        { icon: "Shield", title: "Regulatory Complexity", description: "Arabian Future Net Shipping Company manages permits, route surveys, customs clearance, and coordination with local authorities to navigate the complexities of international logistics." },
      ],
    },
    cta: {
      title: "LET US MOVE YOUR PROJECT FORWARD",
      description: "From the first mile to the final lift, Arabian Future Net is your strategic partner in project cargo and international logistics. Our team of project specialists will work closely with you to plan every detail, ensure compliance, and execute a seamless delivery.",
    },
  },
  threePL: {
    seo: {
      title: "3PL Services | Arabian Future Net",
      description: "Third-party logistics (3PL) solutions for end-to-end supply chain management.",
      keywords: "3PL, third party logistics, supply chain management, outsourced logistics",
    },
    hero: {
      title: "3PL Services",
      subtitle: "End-to-end third-party logistics solutions for your business",
      image: "/lovable-uploads/87babf2e-79e2-4897-8d89-8208959c366f.png",
    },
    main: {
      title: "Comprehensive 3PL Solutions",
      paragraphs: [
        "Arabian Future Net offers complete third-party logistics (3PL) services designed to streamline your supply chain operations. We manage the entire logistics process from warehousing and inventory management to order fulfillment and distribution.",
        "Our 3PL solutions are tailored to meet the unique needs of each client, providing flexibility, scalability, and cost-effectiveness. We leverage advanced technology and industry expertise to optimize your logistics operations.",
        "With our 3PL services, you can focus on your core business while we handle the complexities of logistics, warehousing, and distribution with precision and reliability.",
      ],
    },
    features: [
      { icon: "Warehouse", title: "Warehousing & Storage", description: "Secure storage facilities with advanced inventory management" },
      { icon: "Package", title: "Order Fulfillment", description: "Efficient pick, pack, and ship services for timely delivery" },
      { icon: "Truck", title: "Distribution Management", description: "Optimized distribution networks for cost-effective delivery" },
      { icon: "BarChart3", title: "Inventory Control", description: "Real-time inventory tracking and automated reordering" },
      { icon: "Globe", title: "Global Reach", description: "International logistics support across multiple markets" },
      { icon: "Settings", title: "Returns Management", description: "Streamlined reverse logistics and returns processing" },
      { icon: "Shield", title: "Quality Assurance", description: "Rigorous quality control at every stage of the process" },
      { icon: "Timer", title: "Fast Turnaround", description: "Quick processing times to meet your delivery deadlines" },
    ],
    cta: {
      title: "Ready to Optimize Your Logistics?",
      description: "Contact our team today for tailored 3PL solutions that drive efficiency and growth.",
    },
  },
  lclConsolidation: {
    seo: {
      title: "LCL Consolidation Services | Arabian Future Net",
      description: "Cost-effective LCL consolidation solutions for smaller shipments.",
      keywords: "LCL consolidation, groupage, less than container load, logistics",
    },
    hero: {
      title: "LCL Consolidation Services",
      subtitle: "Cost-effective consolidation solutions for your smaller shipments",
      image: "/lovable-uploads/lcl.png",
    },
    main: {
      title: "Professional LCL Consolidation Services",
      paragraphs: [
        "GGL is a leading LCL consolidator with a strong global footprint, offering reliable groupage services across key trade lanes—including North America, the UK, the Middle East, the Indian Subcontinent, Southeast Asia, and the Far East. Our LCL services are supported by responsive customer service teams and delivered at highly competitive rates, ensuring efficiency and peace of mind for our clients.",
        "Strategically positioned in major transshipment hubs—Singapore, Malaysia, Sri Lanka, and Dubai—GGL offers direct, weekly sailings to major global destinations. These prime locations enhance our ability to provide fast, flexible, and cost-effective consolidation services across continents.",
        "We are excited to announce the launch of GGL's operations in India, starting with our first office in Mumbai. Expansion plans are already underway with upcoming offices in Chennai and key Inland Container Depots (ICDs) such as New Delhi, Pune, and Bangalore. This move marks a major milestone in our growth and strengthens our regional service capabilities.",
      ],
    },
    roleTitle: "GGL's Role in LCL Consolidation:",
    roleItems: [
      "Collecting smaller shipments from multiple clients",
      "Combining them into a single container at origin",
      "Managing customs clearance and documentation",
      "Ensuring secure and timely deconsolidation and final delivery",
      "Real-time tracking and shipment visibility",
      "Competitive pricing for cost-effective solutions",
    ],
    roleClosing1: "With our strategic global hub network and advanced tracking systems, we provide reliable, transparent, and economical LCL solutions tailored to your supply chain needs.",
    roleClosing2: "At GGL, we don't just move freight — we move businesses forward.",
    globalHubsTitle: "Global Hub Network",
    globalHubs: ["Singapore", "Malaysia", "Sri Lanka", "Dubai", "Mumbai (India)", "Chennai (India)"],
    cta: {
      title: "Ready to Consolidate Your Shipments?",
      description: "Contact our team today for tailored LCL consolidation solutions.",
    },
  },
  liquidTransportation: {
    seo: {
      title: "Liquid Transportation Services | Arabian Future Net",
      description: "Specialized solutions for the safe and efficient delivery of liquid cargo.",
      keywords: "liquid transportation, ISO tanks, flexitanks, bulk liquid logistics",
    },
    hero: {
      title: "Liquid Transportation",
      subtitle: "Specialized solutions for the safe and efficient delivery of liquid cargo",
      image: "/lovable-uploads/liquid.jpg",
      ctaText: "Get in Touch",
    },
    main: {
      title: "Specialized Expertise in Liquid Transportation",
      paragraphs: [
        "Transporting liquid cargo demands specialized expertise, and we provide comprehensive solutions ensuring the safe and efficient delivery of your valuable cargo. Understanding the unique challenges of liquid transport, whether chemicals, food-grade products, or other bulk items, we utilize a specialized fleet and equipment, including ISO tanks, flexitanks, and specialized tankers, managed by a team trained in strict safety protocols.",
        "We offer end-to-end logistics, encompassing pre-shipment planning, route optimization, regulatory compliance, temperature-controlled transportation for sensitive cargo, secure loading/unloading, and real-time tracking. Our commitment to safety and reliability guarantees your cargo arrives in perfect condition and on time, making us a trusted partner for both domestic and international transportation needs.",
      ],
    },
    features: [
      { icon: "Droplets", title: "Specialized Equipment", description: "ISO tanks, flexitanks, and specialized tankers for all cargo types" },
      { icon: "Truck", title: "End-to-End Logistics", description: "Complete solutions from planning to delivery" },
      { icon: "BarChart", title: "Temperature Control", description: "Maintain optimal conditions for sensitive cargo" },
      { icon: "ShieldCheck", title: "Safety First", description: "Strict protocols and trained personnel handle your cargo" },
    ],
    cta: {
      title: "Ready to Transport Your Liquid Cargo?",
      description: "Contact our specialists today for tailored transportation solutions.",
    },
  },
  terms: {
    seo: {
      title: "Terms of Use | Arabian Future Net",
      description: "Read the Terms of Use for the Arabian Future Net website.",
      keywords: "terms of use, legal, website terms",
    },
    title: "Terms of Use Agreement for the Website",
    sections: [
      { title: "User Eligibility", content: "Arabian Future Net Shipping Company provides the Website exclusively to entities and individuals who have reached the legal age of majority and have the legal capacity to enter into binding agreements under applicable law. If you do not meet these criteria, you are not authorized to use the Website." },
      { title: "Scope of Terms", content: "These Terms of Use govern your use of the Website and all related applications, software, and services, collectively referred to as \"Services.\"" },
      { title: "Modifications", content: "Arabian Future Net Shipping Company reserves the right to modify these Terms of Use at any time. Your continued use of the Website after any changes signifies your acceptance of such modifications." },
      { title: "License and Ownership", content: "All intellectual property rights related to the Website and its contents are the exclusive property of Arabian Future Net Shipping Company, its affiliates, or third parties." },
      { title: "Limitation of Liability", content: "To the extent permitted by law, Arabian Future Net Shipping Company, its affiliates, licensors, and suppliers are not liable for any incidental, direct, indirect, exemplary, punitive, or consequential damages arising from use of the Website." },
      { title: "Governing Law", content: "These Terms of Use are governed by applicable law, and the competent courts shall have jurisdiction over any disputes arising from or related to these Terms of Use." },
    ],
  },
  privacy: {
    seo: {
      title: "Privacy Policy | Arabian Future Net",
      description: "Learn about how Arabian Future Net handles and protects your data.",
      keywords: "privacy policy, data protection, user privacy",
    },
    title: "Privacy Policy",
    subtitle: "We are committed to protecting your privacy and ensuring transparent data practices.",
    lastUpdated: "June 20, 2025",
    sections: [
      { title: "Our Commitment to Privacy", content: "At Arabian Future Net, we adhere to strict privacy principles by collecting only the essential information necessary for efficient communication. Users have full control over the information they choose to share, and we respect individual privacy preferences." },
      { title: "What Personal Information We Collect", content: "\"Personal Information\" refers to any data related to an identified or identifiable natural person, including name, contact information, and location data." },
      { title: "How We Use Your Information", content: "We use collected information to personalize the user experience, respond to inquiries, process transactions, and comply with legal obligations." },
      { title: "Security Measures", content: "We implement comprehensive measures to protect your personal data including encryption, access controls, and regular security audits." },
      { title: "Your Rights and Choices", content: "You have the right to access, review, update, or request deletion of your personal information at any time." },
      { title: "Contact Us", content: "If you have any questions about this Privacy Policy or our data practices, please contact us at info.sa@futurenetlogistics.com." },
    ],
  },
};

export type SiteContent = typeof defaultContent;

const deepMerge = (target: any, source: any): any => {
  const output = { ...target };
  for (const key of Object.keys(source)) {
    if (Array.isArray(target[key]) && !Array.isArray(source[key])) {
      output[key] = target[key];
    } else if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      output[key] = deepMerge(target[key] ?? {}, source[key]);
    } else {
      output[key] = source[key];
    }
  }
  return output;
};

export const getSiteContent = async (): Promise<SiteContent> => {
  try {
    const res = await fetch(`${API_BASE}/content`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && typeof data === 'object') {
      return deepMerge(defaultContent, data) as SiteContent;
    }
  } catch (err) {
    console.error('Failed to load content from API:', err);
  }
  return defaultContent;
};

export const updateSiteContent = async (content: SiteContent): Promise<{ success: boolean }> => {
  try {
    const res = await fetch(`${API_BASE}/content`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(content),
    });
    if (res.status === 401) logout();
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { success: true };
  } catch (err) {
    console.error('Failed to save content:', err);
    return { success: false };
  }
};

export const getPageContent = async <T extends keyof SiteContent>(page: T): Promise<SiteContent[T]> => {
  try {
    const res = await fetch(`${API_BASE}/content/${String(page)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && typeof data === 'object') {
      return deepMerge(defaultContent[page], data);
    }
  } catch (err) {
    console.error(`Failed to load content for page "${String(page)}":`, err);
  }
  return defaultContent[page];
};

export const updatePageContent = async <T extends keyof SiteContent>(
  page: T,
  content: SiteContent[T]
): Promise<{ success: boolean }> => {
  try {
    const res = await fetch(`${API_BASE}/content/${String(page)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(content),
    });
    if (res.status === 401) logout();
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { success: true };
  } catch (err) {
    console.error(`Failed to save content for page "${String(page)}":`, err);
    return { success: false };
  }
};

export const resetToDefaults = async (): Promise<void> => {
  await updateSiteContent(defaultContent);
};

export { defaultContent };
