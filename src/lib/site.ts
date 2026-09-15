export const site = {
  name: "The Cutting Edge Now, LLC",
  tagline: "Instructional Design & Leadership Development",
  description:
    "Cost-effective leadership development, organizational consulting, and advanced composite manufacturing expertise for businesses, churches, and government.",
  phone: "(909) 376-5521",
  fax: "(951) 213-6575",
  email: "fadams@cuttingedgenow.org",
  address: "5225 Canyon Crest Dr. Ste. 71-2011",
  city: "Riverside, CA 92507",
  linkedin: "https://www.linkedin.com/company/the-cutting-edge-now-llc",
} as const;

export const nav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Government", href: "/government" },
  { label: "Contact", href: "/contact" },
] as const;

export const services = [
  {
    slug: "business",
    title: "Business & Church Consulting",
    short:
      "Leadership development, organizational change, and tailored training for businesses and faith-based organizations.",
    href: "/services/business",
    icon: "users",
  },
  {
    slug: "manufacturing",
    title: "Manufacturing Consulting",
    short:
      "Advanced composite and adhesive bond training for aerospace, marine surface, and underwater vessel manufacturing.",
    href: "/services/manufacturing",
    icon: "factory",
  },
] as const;

export const credentials = [
  {
    title: "Qualified",
    description:
      "Bachelor's in Business Administration from California Baptist University. Master's in Consulting & Organizational Leadership from Regent University.",
    detail:
      "Forty years of organizational development, business and church administration, and aerospace and marine composite manufacturing experience.",
  },
  {
    title: "Certified Communicator",
    description: "Certified Facilitator of Dialogue & Communication Aptitude.",
    detail:
      "Expertise in servant leadership, situational leadership, conflict resolution, and team building.",
  },
  {
    title: "Academic & Industry",
    description:
      "Adjunct professor at Oak Valley College, with prior teaching at San Bernardino Valley College and UC Riverside Extension.",
    detail:
      "Retired Fortune 500 aerospace organization development and technical training specialist.",
  },
] as const;

export const governmentCodes = {
  cage: "8FQW0",
  duns: "117337831",
  naics: [
    { code: "611430", label: "Professional and Management Development Training" },
    { code: "336411", label: "Aircraft Manufacturing" },
    { code: "336412", label: "Aircraft Engine and Engine Parts Manufacturing" },
    { code: "336611", label: "Ship Building and Repairing" },
    { code: "336612", label: "Boat Building" },
    { code: "488190", label: "Other Support Activities for Air Transportation" },
    { code: "541611", label: "Administrative Management and General Management Consulting" },
    { code: "541612", label: "Human Resources Consulting Services" },
  ],
  psc: [
    { code: "R405", label: "Operations Research / Quantitative Analysis" },
    { code: "R406", label: "Policy Review / Development" },
    { code: "R410", label: "Program Evaluation / Review / Development" },
    { code: "R431", label: "Human Resources" },
    { code: "R699", label: "Administrative: Other" },
    { code: "R799", label: "Management: Other" },
    { code: "U001", label: "Education / Training – Lectures" },
  ],
} as const;

export const businessExpertise = [
  "Consulting & Organizational Leadership",
  "Servant Leadership",
  "Situational Leadership",
  "Leadership Communication & Dialogue",
  "Team Building",
  "Conflict Resolution",
  "Leader-Member Exchange",
  "Performance Appraisals",
  "Why Businesses Don't Grow",
] as const;

export const ministryExpertise = [
  "Church Systems, Policies & Procedures",
  "Personnel Administration",
  "Discipleship Programs",
  "Youth Ministry Policies",
  "Facilities Design & Management",
  "Financial Procedures",
  "Outreach & In-reach Events",
  "Security & Safety",
] as const;

export const manufacturingExpertise = [
  "Advanced Composites Lay-up and Assembly",
  "Advanced Composites Repair",
  "Adhesive Bond Lay-up and Assembly",
  "Adhesive Bond Repair",
  "Aerospace Component Manufacturing",
  "Marine Surface & Underwater Vessel Repair",
] as const;

export const homeStats = [
  {
    stat: "40+",
    title: "Years",
    description: "Of trusted leadership development experience",
    icon: "chart",
  },
  {
    stat: "2",
    title: "Practice areas",
    description: "Focused on impact where it matters most",
    icon: "target",
  },
  {
    stat: "100%",
    title: "Tailored",
    description: "Solutions designed for your mission and goals",
    icon: "person",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Consult & Analyze",
    description:
      "We start with a thorough consultation to understand your organization's challenges, culture, and goals.",
    icon: "search",
  },
  {
    step: "02",
    title: "Design & Develop",
    description:
      "Based on our analysis, we create individualized training and intervention designs tailored to your needs.",
    icon: "pencil",
  },
  {
    step: "03",
    title: "Deliver & Transform",
    description:
      "We guide participants through practical applications that foster internalized change and improved performance.",
    icon: "chart",
  },
] as const;

export const profileHighlights = [
  {
    title: "M.B.A., Consulting & Organizational Leadership",
    detail: "Regent University",
    icon: "graduation",
  },
  {
    title: "B.S., Business Administration",
    detail: "California Baptist University",
    icon: "graduation",
  },
  {
    title: "Honorary Doctorate, Biblical Studies",
    detail: "The Rock Bible College",
    icon: "ribbon",
  },
] as const;

export const manufacturingSectors = [
  {
    label: "Aerospace",
    detail: "Jet aircraft composites & adhesive bonds",
    icon: "plane",
  },
  {
    label: "Marine Surface",
    detail: "Boat building & repair",
    icon: "ship",
  },
  {
    label: "Underwater",
    detail: "Submarine vessel composites",
    icon: "submarine",
  },
] as const;

export const businessReasons = [
  "Individualized training based on your needs",
  "40+ years of organizational development experience",
  "Certified Facilitator of Dialogue & Communication",
  "Proven servant leadership methodology",
  "Experience with Fortune 500 and mega-church organizations",
] as const;
