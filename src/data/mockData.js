// Mock data for colleges, courses, counselors, etc.

export const colleges = [
  {
    id: 1,
    name: "Indian Institute of Technology Delhi",
    shortName: "IIT Delhi",
    location: "New Delhi",
    state: "Delhi",
    type: "Government",
    ranking: 2,
    image: "https://picsum.photos/800/400?random=11",
    courses: ["B.Tech", "M.Tech", "MBA", "Ph.D"],
    fees: {
      min: 200000,
      max: 500000,
      currency: "INR"
    },
    intake: "August",
    accreditation: "AICTE, UGC",
    scholarships: true,
    placement: {
      average: 1500000,
      highest: 5000000
    },
    cutoff: {
      general: 95,
      obc: 90,
      sc: 85,
      st: 80
    },
    verified: true,
    rating: 4.8,
    reviews: 1245,
    description: "Premier engineering institute with world-class facilities and excellent placement opportunities."
  },
  {
    id: 2,
    name: "Delhi University",
    shortName: "DU",
    location: "New Delhi",
    state: "Delhi",
    type: "Government",
    ranking: 5,
    image: "https://picsum.photos/800/400?random=22",
    courses: ["B.A", "B.Sc", "B.Com", "M.A", "M.Sc"],
    fees: {
      min: 50000,
      max: 200000,
      currency: "INR"
    },
    intake: "July",
    accreditation: "UGC",
    scholarships: true,
    placement: {
      average: 600000,
      highest: 2000000
    },
    cutoff: {
      general: 98,
      obc: 95,
      sc: 90,
      st: 85
    },
    verified: true,
    rating: 4.6,
    reviews: 3421,
    description: "One of India's largest and most prestigious universities with diverse course offerings."
  },
  {
    id: 3,
    name: "Indian Institute of Management Bangalore",
    shortName: "IIM Bangalore",
    location: "Bangalore",
    state: "Karnataka",
    type: "Government",
    ranking: 1,
    image: "https://picsum.photos/800/400?random=33",
    courses: ["MBA", "PGP", "Ph.D"],
    fees: {
      min: 2300000,
      max: 2500000,
      currency: "INR"
    },
    intake: "June",
    accreditation: "AICTE",
    scholarships: true,
    placement: {
      average: 3000000,
      highest: 8000000
    },
    cutoff: {
      general: 99,
      obc: 97,
      sc: 94,
      st: 92
    },
    verified: true,
    rating: 4.9,
    reviews: 892,
    description: "Top-ranked business school with exceptional faculty and industry connections."
  },
  {
    id: 4,
    name: "St. Xavier's College",
    shortName: "St. Xavier's",
    location: "Mumbai",
    state: "Maharashtra",
    type: "Private",
    ranking: 12,
    image: "https://picsum.photos/800/400?random=44",
    courses: ["B.A", "B.Sc", "B.Com", "M.A"],
    fees: {
      min: 150000,
      max: 300000,
      currency: "INR"
    },
    intake: "June",
    accreditation: "UGC",
    scholarships: true,
    placement: {
      average: 500000,
      highest: 1500000
    },
    cutoff: {
      general: 85,
      obc: 80,
      sc: 75,
      st: 70
    },
    verified: true,
    rating: 4.5,
    reviews: 2156,
    description: "Renowned private college with excellent academic reputation and vibrant campus life."
  },
  {
    id: 5,
    name: "National Institute of Technology Trichy",
    shortName: "NIT Trichy",
    location: "Trichy",
    state: "Tamil Nadu",
    type: "Government",
    ranking: 8,
    image: "https://picsum.photos/800/400?random=55",
    courses: ["B.Tech", "M.Tech", "MBA", "Ph.D"],
    fees: {
      min: 150000,
      max: 300000,
      currency: "INR"
    },
    intake: "July",
    accreditation: "AICTE, UGC",
    scholarships: true,
    placement: {
      average: 1200000,
      highest: 3500000
    },
    cutoff: {
      general: 92,
      obc: 88,
      sc: 83,
      st: 78
    },
    verified: true,
    rating: 4.7,
    reviews: 1567,
    description: "Premier NIT with strong engineering programs and excellent placement record."
  },
  {
    id: 6,
    name: "All India Institute of Medical Sciences",
    shortName: "AIIMS Delhi",
    location: "New Delhi",
    state: "Delhi",
    type: "Government",
    ranking: 1,
    image: "https://picsum.photos/800/400?random=6",
    courses: ["MBBS", "MD", "MS", "MDS", "Ph.D"],
    fees: {
      min: 50000,
      max: 100000,
      currency: "INR"
    },
    intake: "August",
    accreditation: "MCI, UGC",
    scholarships: true,
    placement: {
      average: 800000,
      highest: 2500000
    },
    cutoff: {
      general: 99,
      obc: 97,
      sc: 95,
      st: 93
    },
    verified: true,
    rating: 4.9,
    reviews: 2341,
    description: "India's premier medical institute with world-class healthcare education and research facilities."
  },
  {
    id: 7,
    name: "Indian Institute of Technology Bombay",
    shortName: "IIT Bombay",
    location: "Mumbai",
    state: "Maharashtra",
    type: "Government",
    ranking: 3,
    image: "https://picsum.photos/800/400?random=77",
    courses: ["B.Tech", "M.Tech", "MBA", "Ph.D"],
    fees: {
      min: 200000,
      max: 500000,
      currency: "INR"
    },
    intake: "August",
    accreditation: "AICTE, UGC",
    scholarships: true,
    placement: {
      average: 1800000,
      highest: 6000000
    },
    cutoff: {
      general: 96,
      obc: 91,
      sc: 86,
      st: 81
    },
    verified: true,
    rating: 4.8,
    reviews: 1892,
    description: "One of the top IITs with excellent infrastructure and outstanding placement opportunities."
  },
  {
    id: 8,
    name: "Xavier School of Management",
    shortName: "XLRI Jamshedpur",
    location: "Jamshedpur",
    state: "Jharkhand",
    type: "Private",
    ranking: 4,
    image: "https://picsum.photos/800/400?random=8",
    courses: ["MBA", "PGDM", "Ph.D"],
    fees: {
      min: 2400000,
      max: 2600000,
      currency: "INR"
    },
    intake: "June",
    accreditation: "AICTE",
    scholarships: true,
    placement: {
      average: 2800000,
      highest: 7500000
    },
    cutoff: {
      general: 98,
      obc: 96,
      sc: 93,
      st: 90
    },
    verified: true,
    rating: 4.8,
    reviews: 1123,
    description: "Premier B-school with strong industry connections and excellent placement record."
  }
];

export const counselors = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    specialization: "Engineering & Technology",
    experience: "15 years",
    rating: 4.9,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    price: 2000,
    available: true
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    specialization: "Business & Management",
    experience: "12 years",
    rating: 4.8,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    price: 2500,
    available: true
  },
  {
    id: 3,
    name: "Anita Desai",
    specialization: "Medical & Health Sciences",
    experience: "18 years",
    rating: 4.9,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    price: 3000,
    available: true
  }
];

export const scholarships = [
  {
    id: 1,
    name: "Merit Scholarship",
    amount: 50000,
    deadline: "2024-12-31",
    eligibility: "Students with 90%+ marks",
    description: "Scholarship for meritorious students"
  },
  {
    id: 2,
    name: "Need-Based Financial Aid",
    amount: 100000,
    deadline: "2024-11-30",
    eligibility: "Family income < 5 LPA",
    description: "Financial assistance for economically disadvantaged students"
  }
];

export const exams = [
  {
    id: 1,
    name: "JEE Main",
    fullName: "Joint Entrance Examination Main",
    date: "2024-04-15",
    registrationDeadline: "2024-03-15",
    resultDate: "2024-05-15",
    description: "Joint Entrance Examination for Engineering - National level entrance exam for admission to NITs, IIITs, and other engineering colleges",
    category: "Engineering",
    examType: "National",
    applicationFee: 1000,
    eligibility: "10+2 with Physics, Chemistry, and Mathematics",
    syllabus: "Physics, Chemistry, Mathematics",
    mode: "Online",
    duration: "3 hours",
    totalMarks: 300,
    website: "https://jeemain.nta.ac.in",
    colleges: [1, 5],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop"
  },
  {
    id: 2,
    name: "CAT",
    fullName: "Common Admission Test",
    date: "2024-11-24",
    registrationDeadline: "2024-09-15",
    resultDate: "2025-01-05",
    description: "Common Admission Test for MBA - Entrance exam for admission to IIMs and other top B-schools",
    category: "Management",
    examType: "National",
    applicationFee: 2400,
    eligibility: "Bachelor's degree with 50% marks",
    syllabus: "Quantitative Aptitude, Verbal Ability, Data Interpretation, Logical Reasoning",
    mode: "Online",
    duration: "2 hours",
    totalMarks: 300,
    website: "https://iimcat.ac.in",
    colleges: [3],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800"
  },
  {
    id: 3,
    name: "NEET",
    fullName: "National Eligibility cum Entrance Test",
    date: "2024-05-05",
    registrationDeadline: "2024-03-31",
    resultDate: "2024-06-14",
    description: "National level medical entrance exam for admission to MBBS, BDS, and other medical courses",
    category: "Medical",
    examType: "National",
    applicationFee: 1700,
    eligibility: "10+2 with Physics, Chemistry, Biology/Biotechnology",
    syllabus: "Physics, Chemistry, Biology",
    mode: "Offline",
    duration: "3 hours 20 minutes",
    totalMarks: 720,
    website: "https://neet.nta.nic.in",
    colleges: [],
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800"
  },
  {
    id: 4,
    name: "JEE Advanced",
    fullName: "Joint Entrance Examination Advanced",
    date: "2024-05-26",
    registrationDeadline: "2024-05-10",
    resultDate: "2024-06-09",
    description: "Advanced level entrance exam for admission to IITs",
    category: "Engineering",
    examType: "National",
    applicationFee: 2800,
    eligibility: "Top 2.5 lakh JEE Main qualifiers",
    syllabus: "Physics, Chemistry, Mathematics",
    mode: "Online",
    duration: "6 hours (2 papers)",
    totalMarks: 360,
    website: "https://jeeadv.ac.in",
    colleges: [1],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop"
  },
  {
    id: 5,
    name: "CLAT",
    fullName: "Common Law Admission Test",
    date: "2024-12-01",
    registrationDeadline: "2024-11-03",
    resultDate: "2024-12-26",
    description: "National level entrance exam for admission to National Law Universities",
    category: "Law",
    examType: "National",
    applicationFee: 4000,
    eligibility: "10+2 with 45% marks",
    syllabus: "English, Current Affairs, Legal Reasoning, Logical Reasoning, Quantitative Techniques",
    mode: "Online",
    duration: "2 hours",
    totalMarks: 150,
    website: "https://consortiumofnlus.ac.in",
    colleges: [],
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=400&fit=crop"
  },
  {
    id: 6,
    name: "GATE",
    fullName: "Graduate Aptitude Test in Engineering",
    date: "2024-02-03",
    registrationDeadline: "2023-10-20",
    resultDate: "2024-03-16",
    description: "National level exam for admission to M.Tech and Ph.D programs",
    category: "Engineering",
    examType: "National",
    applicationFee: 1700,
    eligibility: "Bachelor's degree in Engineering/Technology",
    syllabus: "Subject-specific (varies by paper)",
    mode: "Online",
    duration: "3 hours",
    totalMarks: 100,
    website: "https://gate.iitk.ac.in",
    colleges: [1, 5],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop"
  }
];

export const admissionUpdates = [
  {
    id: 1,
    title: "JEE Main 2024 Registration Extended",
    date: "2024-01-20",
    category: "Engineering",
    description: "NTA has extended the registration deadline for JEE Main 2024 to March 15, 2024.",
    link: "/exams/1"
  },
  {
    id: 2,
    title: "DU Admissions 2024: New Courses Added",
    date: "2024-01-18",
    category: "University",
    description: "Delhi University announces 5 new courses for the academic year 2024-25.",
    link: "/college/2"
  },
  {
    id: 3,
    title: "CAT 2024 Exam Pattern Changed",
    date: "2024-01-15",
    category: "Management",
    description: "IIM announces changes in CAT 2024 exam pattern. Check details here.",
    link: "/exams/2"
  },
  {
    id: 4,
    title: "NEET 2024 Application Process Started",
    date: "2024-01-10",
    category: "Medical",
    description: "NTA begins NEET 2024 registration process. Apply before March 31, 2024.",
    link: "/exams/3"
  }
];

export const blogPosts = [
  {
    id: 1,
    title: "How to Choose the Right College",
    excerpt: "A comprehensive guide to selecting the perfect college for your career goals.",
    image: "https://picsum.photos/800/400?random=1",
    date: "2024-01-15",
    author: "Admin"
  },
  {
    id: 2,
    title: "Top 10 Engineering Colleges in India",
    excerpt: "Ranking of the best engineering institutions based on placement, faculty, and infrastructure.",
    image: "https://picsum.photos/800/400?random=1",
    date: "2024-01-10",
    author: "Admin"
  }
];

export const topCities = [
  { name: "Bangalore", image: "https://images.unsplash.com/photo-1529258283598-8d8fe85bfe38?w=400&h=200&fit=crop&auto=format&q=80", colleges: 450 },
  { name: "Mumbai", image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=200&fit=crop&auto=format&q=80", colleges: 380 },
  { name: "Delhi", image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=200&fit=crop&auto=format&q=80", colleges: 420 },
  { name: "Pune", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop&auto=format&q=80", colleges: 320 },
  { name: "Hyderabad", image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=200&fit=crop&auto=format&q=80", colleges: 280 },
  { name: "Chennai", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=200&fit=crop&auto=format&q=80", colleges: 290 },
  { name: "Kolkata", image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=200&fit=crop&auto=format&q=80", colleges: 250 },
  { name: "Ahmedabad", image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=200&fit=crop&auto=format&q=80", colleges: 220 },
  { name: "Jaipur", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=200&fit=crop&auto=format&q=80", colleges: 180 },
  { name: "Noida", image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=200&fit=crop&auto=format&q=80", colleges: 200 },
  { name: "Gurgaon", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=200&fit=crop&auto=format&q=80", colleges: 190 },
  { name: "Lucknow", image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=200&fit=crop&auto=format&q=80", colleges: 160 }
];

export const streams = [
  { name: "Engineering", iconName: "Wrench", count: 377, bgColor: "bg-blue-50", textColor: "text-blue-600", iconColor: "text-gray-600" },
  { name: "Management", iconName: "Briefcase", count: 595, bgColor: "bg-green-50", textColor: "text-green-600", iconColor: "text-amber-700" },
  { name: "Medical", iconName: "Stethoscope", count: 98, bgColor: "bg-pink-50", textColor: "text-red-600", iconColor: "text-blue-600" },
  { name: "Science", iconName: "Microscope", count: 333, bgColor: "bg-yellow-50", textColor: "text-orange-600", iconColor: "text-blue-600" },
  { name: "Law", iconName: "Scale", count: 69, bgColor: "bg-purple-50", textColor: "text-purple-600", iconColor: "text-yellow-600" },
  { name: "Pharmacy", iconName: "Pill", count: 83, bgColor: "bg-pink-50", textColor: "text-red-600", iconColor: "text-red-600" },
  { name: "Computer Application", iconName: "Laptop", count: 241, bgColor: "bg-purple-50", textColor: "text-purple-600", iconColor: "text-blue-600" },
  { name: "Arts", iconName: "Palette", count: 126, bgColor: "bg-pink-50", textColor: "text-purple-600", iconColor: "text-purple-600" },
  { name: "Education", iconName: "BookOpen", count: 45, bgColor: "bg-orange-50", textColor: "text-orange-600", iconColor: "text-green-600" },
  { name: "Architecture", iconName: "Building", count: 82, bgColor: "bg-teal-50", textColor: "text-green-600", iconColor: "text-gray-600" },
  { name: "Design", iconName: "Palette", count: 41, bgColor: "bg-pink-50", textColor: "text-red-600", iconColor: "text-red-600" },
  { name: "Commerce", iconName: "DollarSign", count: 141, bgColor: "bg-emerald-50", textColor: "text-green-600", iconColor: "text-yellow-600" },
  { name: "Dental", iconName: "Smile", count: 10, bgColor: "bg-blue-50", textColor: "text-blue-600", iconColor: "text-white" },
  { name: "Paramedical", iconName: "Activity", count: 47, bgColor: "bg-pink-50", textColor: "text-red-600", iconColor: "text-red-600" },
  { name: "Agriculture", iconName: "Wheat", count: 7, bgColor: "bg-emerald-50", textColor: "text-green-600", iconColor: "text-yellow-600" }
];

export const programs = [
  { name: "MBA", type: "Masters", duration: "2 Year", fees: "₹6 - ₹20 lakh", colleges: 397 },
  { name: "B.Tech", type: "Bachelor's", duration: "4 Year", fees: "₹3 - ₹12 lakh", colleges: 351 },
  { name: "M.Tech", type: "Masters", duration: "2 Year", fees: "₹3 lakh - ₹9 lakh", colleges: 167 },
  { name: "BBA", type: "Bachelor's", duration: "3 Year", fees: "₹3 lakh - ₹10 lakh", colleges: 238 },
  { name: "PGDM", type: "Diploma", duration: "2 Year", fees: "₹6 lakh - ₹12 lakh", colleges: 228 },
  { name: "MBBS", type: "Bachelor's", duration: "5 Year", fees: "₹30 lakh - ₹80 lakh", colleges: 78 },
  { name: "BPT", type: "Bachelor's", duration: "4 Year", fees: "₹4 - ₹10 lakh", colleges: 27 },
  { name: "BAMS", type: "Bachelor's", duration: "5 Year", fees: "₹10 lakh - ₹20 lakh", colleges: 7 },
  { name: "BHMS", type: "Bachelor's", duration: "5 Year", fees: "₹6 - ₹20 lakh", colleges: 4 },
  { name: "MD", type: "Masters", duration: "3 Year", fees: "₹3 lakh - ₹10 lakh", colleges: 60 },
  { name: "B.Sc", type: "Bachelor's", duration: "3 Year", fees: "₹2 - ₹8 lakh", colleges: 212 },
  { name: "M.Sc", type: "Masters", duration: "2 Year", fees: "₹3 lakh - ₹9 lakh", colleges: 203 },
  { name: "BA LLB / BBA LLB", type: "Bachelor's", duration: "5 Year", fees: "₹5 lakh - ₹15 lakh", colleges: 6 },
  { name: "LLM", type: "Masters", duration: "2 Year", fees: "₹1.5 - ₹5 lakh", colleges: 56 },
  { name: "B.Pharm", type: "Bachelor's", duration: "4 Year", fees: "₹3 - ₹10 lakh", colleges: 61 },
  { name: "D.Pharm", type: "Diploma", duration: "2 Year", fees: "₹50,000 - ₹1.5 lakh", colleges: 55 }
];

export const studyAbroadCountries = [
  {
    name: "United States Of America",
    colleges: 233,
    exams: 35,
    scholarships: 35,
    avgLivingCost: "1920k USD/yr",
    courses: 14,
    flag: "🇺🇸"
  },
  {
    name: "United Kingdom",
    colleges: 66,
    exams: 40,
    scholarships: 40,
    avgLivingCost: "24.5k USD/yr",
    courses: 14,
    flag: "🇬🇧"
  },
  {
    name: "Singapore",
    colleges: 1,
    exams: 31,
    scholarships: 31,
    avgLivingCost: "5487.9k USD/yr",
    courses: 12,
    flag: "🇸🇬"
  },
  {
    name: "Switzerland",
    colleges: 1,
    exams: 35,
    scholarships: 35,
    avgLivingCost: "3000k USD/yr",
    courses: 3,
    flag: "🇨🇭"
  },
  {
    name: "Ireland",
    colleges: 1,
    exams: 34,
    scholarships: 34,
    avgLivingCost: "16.8k USD/yr",
    courses: 10,
    flag: "🇮🇪"
  },
  {
    name: "Russia",
    colleges: 4,
    exams: 32,
    scholarships: 32,
    avgLivingCost: "336k USD/yr",
    courses: 32,
    flag: "🇷🇺"
  },
  {
    name: "Georgia",
    colleges: 7,
    exams: 46,
    scholarships: 46,
    avgLivingCost: "2160k USD/yr",
    courses: 46,
    flag: "🇬🇪"
  },
  {
    name: "Kazakhstan",
    colleges: 4,
    exams: 41,
    scholarships: 41,
    avgLivingCost: "389225.6k USD/yr",
    courses: 41,
    flag: "🇰🇿"
  },
  {
    name: "New Zealand",
    colleges: 6,
    exams: 36,
    scholarships: 36,
    avgLivingCost: "16.8k USD/yr",
    courses: 12,
    flag: "🇳🇿"
  },
  {
    name: "Australia",
    colleges: 45,
    exams: 38,
    scholarships: 38,
    avgLivingCost: "18.5k USD/yr",
    courses: 15,
    flag: "🇦🇺"
  },
  {
    name: "Canada",
    colleges: 52,
    exams: 42,
    scholarships: 42,
    avgLivingCost: "15.2k USD/yr",
    courses: 16,
    flag: "🇨🇦"
  },
  {
    name: "Germany",
    colleges: 38,
    exams: 33,
    scholarships: 33,
    avgLivingCost: "10.5k USD/yr",
    courses: 18,
    flag: "🇩🇪"
  }
];

export const topIIMs = [
  "IIM Ahmedabad", "IIM Bangalore", "IIM Indore", "IIM Calcutta", "IIM Kozhikode",
  "IIM Mumbai", "IIM Rohtak", "IIM Jammu", "IIM Kashipur", "IIM Lucknow",
  "IIM Visakhapatnam", "IIM Raipur", "IIM Ranchi", "IIM Sambalpur", "IIM Shillong",
  "IIM Sirmaur", "IIM Tiruchirappalli", "IIM Nagpur", "IIM Amritsar", "IIM Udaipur", "IIM BodhGaya"
];

export const topIITs = [
  "IIT Madras", "IIT Delhi", "IIT Bombay", "IIT Kharagpur", "IIT Kanpur",
  "IIT Roorkee", "IIT Guwahati", "IIT Hyderabad", "IIT BHU", "IIT Indore", "IIT Tirupati"
];

