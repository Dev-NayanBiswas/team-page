/**
 * Mock data for the Our Team page. Swap `image` for real photo URLs later —
 * everything else in the UI is driven by this file.
 */

export type TeamId = "developer" | "design" | "marketing" | "sales";

export interface Member {
  id: string;
  name: string;
  designation: string;
  /** Sub-department shown in the label box of the oval layout. */
  department: string;
  location: string;
  image: string;
  lead?: boolean;
}

export interface Team {
  id: TeamId;
  label: string;
  tagline: string;
  members: Member[];
}

export const brand = {
  name: "yourbrand",
  tagline: "creative studio",
  date: "28 NOV 2026",
} as const;

const portrait = (gender: "men" | "women", n: number) =>
  `https://randomuser.me/api/portraits/${gender}/${n}.jpg`;

type Row = [
  name: string,
  designation: string,
  department: string,
  location: string,
  gender: "men" | "women",
  photo: number,
];

function build(prefix: string, rows: Row[]): Member[] {
  return rows.map(([name, designation, department, location, gender, photo], i) => ({
    id: `${prefix}-${i + 1}`,
    name,
    designation,
    department,
    location,
    image: portrait(gender, photo),
    lead: i === 0 || undefined,
  }));
}

const developer = build("dev", [
  ["Daniel Carter", "Lead Engineer", "Platform", "Dhaka", "men", 32],
  ["Yuna Park", "Engineering Manager", "Platform", "Bengaluru", "women", 44],
  ["Marcus Webb", "Staff Engineer", "Platform", "London", "men", 75],
  ["Elena Rossi", "Senior Frontend Developer", "Web", "Milan", "women", 65],
  ["Tomás Herrera", "Frontend Developer", "Web", "Madrid", "men", 18],
  ["Aiko Mori", "Frontend Developer", "Web", "Tokyo", "women", 12],
  ["Kai Anderson", "Full-Stack Developer", "Web", "Tokyo", "men", 33],
  ["Sofia Lindqvist", "Full-Stack Developer", "Web", "Stockholm", "women", 26],
  ["Omar Haddad", "Backend Developer", "Platform", "Dubai", "men", 11],
  ["Hannah Fischer", "Backend Developer", "Platform", "Berlin", "women", 33],
  ["Rafael Costa", "Mobile Developer", "Mobile", "Lisbon", "men", 63],
  ["Lena Cho", "Mobile Developer", "Mobile", "Seoul", "women", 51],
  ["Liam O’Brien", "DevOps Engineer", "Infrastructure", "Dublin", "men", 8],
  ["Rachel Adams", "Site Reliability Engineer", "Infrastructure", "Singapore", "women", 79],
  ["Viktor Novak", "Security Engineer", "Infrastructure", "Prague", "men", 22],
  ["Anika Sharma", "Data Engineer", "Data", "Accra", "women", 22],
  ["Ryan Fields", "ML Engineer", "Data", "Denver", "men", 85],
  ["Haruka Ito", "QA Engineer", "Quality", "Lyon", "women", 90],
  ["Yusuf Demir", "QA Automation Engineer", "Quality", "Istanbul", "men", 6],
  ["Joy Santos", "Junior Developer", "Web", "Paris", "women", 8],
]);

const design = build("des", [
  ["Amelia Brooks", "Head of Design", "Brand", "New York", "women", 68],
  ["Adrian Lowe", "Senior Product Designer", "Product", "Melbourne", "men", 46],
  ["Mika Chen", "UI Designer", "Product", "Taipei", "women", 17],
  ["Noah Bennett", "UX Researcher", "Research", "Toronto", "men", 14],
  ["Zainab Okoye", "Motion Designer", "Brand", "Lagos", "women", 36],
  ["Ravi Kumar", "Brand Designer", "Brand", "Delhi", "men", 56],
  ["Jessica Ward", "Design Systems Engineer", "Product", "Osaka", "women", 3],
]);

const marketing = build("mkt", [
  ["Olivia Hart", "Head of Marketing", "Strategy", "Sydney", "women", 29],
  ["Ethan Brooks", "Growth Marketer", "Growth", "Austin", "men", 9],
  ["Megan Shaw", "Content Strategist", "Content", "Casablanca", "women", 55],
  ["Jonas Berg", "SEO Specialist", "Growth", "Oslo", "men", 71],
  ["Laura Bianchi", "Social Media Manager", "Social", "Dhaka", "women", 61],
  ["Mateo Silva", "Performance Marketer", "Growth", "Bogotá", "men", 27],
  ["Nina Park", "Email Marketing Lead", "Lifecycle", "Seoul", "women", 5],
  ["Tom Reeves", "Brand Manager", "Strategy", "Nairobi", "men", 36],
  ["Clara Jensen", "Copywriter", "Content", "Copenhagen", "women", 74],
  ["Idris Okafor", "PR & Community Lead", "Social", "Karachi", "men", 59],
]);

const sales = build("sal", [
  ["Victoria Hayes", "Head of Sales", "Enterprise", "Chicago", "women", 82],
  ["Kevin Tran", "Account Executive", "Enterprise", "Seattle", "men", 4],
  ["Carla Moreno", "Sales Executive", "SMB", "Madrid", "women", 47],
  ["Emeka Obi", "Business Development Rep", "SMB", "Lagos", "men", 91],
  ["Yumi Nakamura", "Customer Success Manager", "Success", "Tokyo", "women", 70],
]);

export const teams: Team[] = [
  { id: "developer", label: "Developer", tagline: "Engineers who ship fast, ship safe.", members: developer },
  { id: "design", label: "Design", tagline: "Designers who sweat every pixel.", members: design },
  { id: "marketing", label: "Marketing", tagline: "Storytellers who grow the brand.", members: marketing },
  { id: "sales", label: "Sales", tagline: "Closers who build lasting relationships.", members: sales },
];

export const teamById = (id: string | undefined): Team | undefined =>
  teams.find((t) => t.id === id);
