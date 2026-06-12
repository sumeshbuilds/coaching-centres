export type Course = {
  title: string;
  description: string;
  target: string;
};

export type Institute = {
  name: string;
  niche: string;
  area: string;
  city: string;
  rating: string;
  reviews: string;
  phone: string;
  whatsapp: string;
  address: string;
  landmark: string;
  mapUrl: string;
  theme: "commerce" | "science" | "arts" | "competitive" | "junior";
  admissionStatus: string;
  headline: string;
  subheadline: string;
  courses: Course[];
  images: {
    hero: string;
    classroom: string;
    study: string;
    books: string;
  };
};

const demoImages = {
  hero:
    "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80",
  classroom:
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
  study:
    "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80",
  books:
    "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80",
};

function course(title: string, description: string, target: string): Course {
  return { title, description, target };
}

const lalanCourses = [
  course("+2 Commerce", "Focused preparation for school and board-level commerce students.", "Class 11-12"),
  course("Accountancy", "Step-by-step concept learning, practice questions and exam preparation.", "Commerce Students"),
  course("Business Studies", "Simple explanation, notes, revision and answer-writing practice.", "Class 11-12"),
  course("Economics", "Clear understanding of theory, diagrams and numerical concepts.", "Commerce Students"),
  course("B.Com Foundation", "Foundation support for commerce graduation concepts and university exams.", "B.Com Students"),
  course("CA Foundation Basics", "Early guidance for students exploring CA Foundation fundamentals.", "Commerce Aspirants"),
];

const dsTutorialsCourses = [
  course("+2 Commerce", "Focused preparation for school and board-level commerce students.", "Class 11-12"),
  course("Accountancy", "Step-by-step concept learning, practice questions and exam preparation.", "Commerce Students"),
  course("Business Studies", "Simple explanation, notes, revision and answer-writing practice.", "Class 11-12"),
  course("Economics", "Clear understanding of theory, diagrams and numerical concepts.", "Commerce Students"),
  course("Commerce Foundation", "Foundation support for students building core commerce concepts.", "Commerce Students"),
  course("Board Exam Preparation", "Structured revision and mock-test support for board students.", "Board Students"),
];

const yashCourses = [
  course("+2 Commerce", "Focused preparation for school and board-level commerce students.", "Class 11-12"),
  course("Accountancy", "Step-by-step concept learning, practice questions and exam preparation.", "Commerce Students"),
  course("Economics", "Clear understanding of theory, diagrams and numerical concepts.", "Commerce Students"),
  course("Business Studies", "Simple explanation, notes, revision and answer-writing practice.", "Class 11-12"),
  course("B.Com Basics", "Basic support for commerce graduation concepts and university exams.", "B.Com Students"),
  course("Exam Revision Batch", "Revision-focused practice for upcoming exams and important topics.", "Exam Students"),
];

const bigyanCourses = [
  course("Class 8–10 Science", "Concept-led school science preparation with regular practice.", "Classes 8–10"),
  course("Physics", "Numericals, theory, and board-focused problem solving.", "Science Students"),
  course("Chemistry", "Organic, inorganic, and physical chemistry support.", "Classes 11-12"),
  course("Biology", "Diagram practice, chapter revision, and exam preparation.", "Biology Students"),
  course("Board Exam Preparation", "Structured revision and mock-test support for board students.", "Board Students"),
  course("Foundation Batch", "Foundation support for students building stronger science basics.", "Foundation Students"),
];

const shivaneeCourses = [
  course("+2 Arts", "Subject support for arts stream students with regular revision.", "Class 11-12"),
  course("History", "Timeline-based learning, notes, and answer-writing practice.", "Arts Students"),
  course("Political Science", "Clear explanation of concepts, chapters, and important questions.", "Arts Students"),
  course("Geography", "Map work, theory support, and exam-focused preparation.", "Arts Students"),
  course("Odia / English", "Language support, writing practice, and literature revision.", "Arts Students"),
  course("Exam Writing Practice", "Answer-writing practice and revision support for exams.", "Arts Students"),
];

export const institutes = {
  "lalan-commerce": {
    name: "Lalan Commerce Coaching",
    niche: "Commerce Coaching",
    area: "Modipada",
    city: "Sambalpur",
    rating: "4.9",
    reviews: "471+",
    phone: "+91 93482 97994",
    whatsapp: "919348297994",
    address:
      "LALAN COMMERCE COACHING, Infront of Church Gate, near G.M University, Christian Para, Modipada, Sambalpur, Odisha 768001",
    landmark: "Near GM University",
    mapUrl:
      "https://www.google.com/maps/place/?q=place_id:ChIJeaYEaIkWIToR131sXBFgeNk",
    theme: "commerce",
    admissionStatus: "Admissions Open 2026",
    headline: "Trusted Commerce Coaching in Sambalpur",
    subheadline:
      "Build strong concepts in Accountancy, Business Studies, Economics and commerce subjects with regular practice and personal guidance.",
    courses: lalanCourses,
    images: demoImages,
  },
  "ds-tutorials": {
    name: "D.s.tutorials Commerce Coaching",
    niche: "Commerce Coaching",
    area: "Hans Nagar",
    city: "Sambalpur",
    rating: "4.9",
    reviews: "342+",
    phone: "+91 80936 50596",
    whatsapp: "918093650596",
    address:
      "Opposite Pipalini Sweets Gali, near Lions Club, SDA Colony, Hans Nagar, Sambalpur, Odisha 768001",
    landmark: "Near Lions Club",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=D.s.tutorials%20Commerce%20Coaching%20Hans%20Nagar%20Sambalpur",
    theme: "commerce",
    admissionStatus: "Admissions Open 2026",
    headline: "Commerce Coaching That Helps Students Build Strong Concepts",
    subheadline:
      "Prepare for commerce subjects with regular classes, practice support, and clear guidance for school and college students.",
    courses: dsTutorialsCourses,
    images: demoImages,
  },
  "yash-commerce": {
    name: "Yash CommerceCoaching",
    niche: "Commerce Coaching",
    area: "GM University Road",
    city: "Sambalpur",
    rating: "4.9",
    reviews: "145+",
    phone: "+91 93387 37711",
    whatsapp: "919338737711",
    address: "GM University Road, Modipada, Sambalpur, Odisha 768001",
    landmark: "Near GM University Road",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Yash%20CommerceCoaching%20GM%20University%20Road%20Sambalpur",
    theme: "commerce",
    admissionStatus: "Admissions Open 2026",
    headline: "Focused Commerce Coaching Near GM University Road",
    subheadline:
      "Build strong commerce concepts with regular practice, revision support, and admission guidance for students in Sambalpur.",
    courses: yashCourses,
    images: demoImages,
  },
  "bigyan-academy": {
    name: "Bigyan Academy",
    niche: "Science Coaching",
    area: "Budharaja",
    city: "Sambalpur",
    rating: "4.9",
    reviews: "154+",
    phone: "+91 87636 62143",
    whatsapp: "918763662143",
    address:
      "Infront of High School, near ATC Learning Centre, S.R.I.T. Colony, Budharaja, Sambalpur, Odisha 768004",
    landmark: "Near ATC Learning Centre",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Bigyan%20Academy%20Budharaja%20Sambalpur",
    theme: "science",
    admissionStatus: "Admissions Open 2026",
    headline: "Science Coaching for Strong Concepts and Better Results",
    subheadline:
      "Build stronger science concepts with regular practice, tests, and exam-oriented preparation.",
    courses: bigyanCourses,
    images: demoImages,
  },
  "shivanee-classes": {
    name: "Shivanee Sir’s Coaching Classes",
    niche: "Arts Specialist Coaching",
    area: "Modipada",
    city: "Sambalpur",
    rating: "4.9",
    reviews: "100+",
    phone: "+91 77889 41611",
    whatsapp: "917788941611",
    address: "Modipada, Sambalpur, Odisha 768003",
    landmark: "Modipada, Sambalpur",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Shivanee%20Sir%E2%80%99s%20Coaching%20Classes%20Modipada%20Sambalpur",
    theme: "arts",
    admissionStatus: "Admissions Open 2026",
    headline: "Arts Specialist Coaching for Serious Students",
    subheadline:
      "Support for arts subjects with notes, revision, answer-writing practice, and local classroom guidance.",
    courses: shivaneeCourses,
    images: demoImages,
  },
} satisfies Record<string, Institute>;

export type InstituteSlug = keyof typeof institutes;

export const instituteSlugs = Object.keys(institutes) as InstituteSlug[];
