export type Project = {
  slug: string;
  category: string;
  title: string;
  image: string;
  color: string;
  subtitle?: string;
  year?: string;
};

export const navLinks = [
  { href: "/", label: "Homepage" },
  { href: "/works", label: "Works" },
  { href: "/archive", label: "Archive" },
  { href: "/contact", label: "Contact" },
];

export const projects: Project[] = [
  {
    slug: "big-run",
    category: "Branding / Digital",
    title: "BIG RUN",
    image: "https://framerusercontent.com/images/2eksW6XzZ5qQy9EdQEEwedS81uE.jpg",
    color: "#1a0505",
    subtitle: "REDEFINING STREETWEAR CULTURE IN SOUTHEAST ASIA",
    year: "2024",
  },
  {
    slug: "pango-cdp",
    category: "Technology / SaaS",
    title: "PANGO CDP",
    image: "https://framerusercontent.com/images/3woYe9xHcoR0LHVh95GpTML4DU.jpg",
    color: "#05101a",
    subtitle: "A CUSTOMER DATA PLATFORM FOR MODERN MARKETING",
    year: "2023",
  },
  {
    slug: "semtech",
    category: "Technology / News",
    title: "SEMTECH",
    image: "https://framerusercontent.com/images/YzJnfVqsxc8UguRjPEvxgwI1og.jpg",
    color: "#0a0a1a",
    subtitle: "INNOVATING SEMICONDUCTOR SOLUTIONS",
    year: "2024",
  },
  {
    slug: "eyes-on-design",
    category: "Exhibitions & Events",
    title: "EYES ON DESIGN",
    image: "https://framerusercontent.com/images/FmW9EUt1JY22AzmU0O8pr5bgo0.jpg",
    color: "#0f0f0f",
    subtitle: "CELEBRATING AUTOMOTIVE DESIGN EXCELLENCE",
    year: "2023",
  },
  {
    slug: "the-master-channel",
    category: "News & Media",
    title: "THE MASTER CHANNEL",
    image: "https://framerusercontent.com/images/fnz5j97kzMQnr9M7Q4hkFNzASZ0.jpg",
    color: "#111111",
    subtitle: "THE FUTURE OF COMMUNICATION",
    year: "2024",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
