export const SITE = {
  url: "https://corp.wmars.live",
  name: "wmars",
  mission: "Industrialize Africa.",
  title: "wmars | Let's industrialize Africa, together",
  description:
    "wmars is an early-stage company in Lagos, Nigeria building fintech, agritech, food preservation, gaming and social products to industrialize Africa. We build in the open, and everyone is welcome to test, review and shape what we make.",
  shareTitle: "wmars | Let's industrialize Africa, together",
  shareDescription: "Early-stage, building in the open from Lagos. Join the community: test our products, drop a problem, suggest a solution.",
  founder: { name: "Martins Oyedele", url: "https://martins.wmars.live" },
  portfolio: "https://wmars.live",
  email: "oyedelemartins65@gmail.com",
  whatsapp: "https://wa.link/85guw9",
  github: "https://github.com/oyedelemartins480-lab",
} as const;

/** Community group link. Every Join button points here. To change it, edit this line or set NEXT_PUBLIC_COMMUNITY_URL in Vercel. */
export const COMMUNITY_URL = process.env.NEXT_PUBLIC_COMMUNITY_URL || "https://chat.whatsapp.com/FuvLj3MYdhx4tjZ0rF5pEK";
export const COMMUNITY_HREF = COMMUNITY_URL || "/#community";

export type Focus = { slug: string; name: string; color: string; line: string; projects: string[]; note?: { label: string; href: string } };
export const FOCUS: Focus[] = [
  { slug: "fintech", name: "Fintech", color: "#0A0A0A", line: "Payments, invoicing and safety tools that people can trust with their money.", projects: ["billam", "checkam"] },
  { slug: "agritech", name: "Agritech", color: "#3D3D3D", line: "Africa has vast farmable land, yet food scarcity persists. We want that land feeding people and paying farmers.", projects: [], note: { label: "Exploring: Arvest", href: "https://arvest-ten.vercel.app" } },
  { slug: "preservation", name: "Food preservation", color: "#737373", line: "Too much food is lost after harvest. Better storage and processing keeps the value at home.", projects: [] },
  { slug: "gaming", name: "Gaming", color: "#A8A8A8", line: "Games and competitions that bring people together.", projects: [] },
  { slug: "socials", name: "Socials", color: "#D4D4D4", line: "Spaces where people connect, share ideas and build together.", projects: [] },
  { slug: "entertainment", name: "Entertainment", color: "#EDEDED", line: "Stories, music and play that carry African culture further.", projects: [] },
];

export type Project = {
  slug: string; name: string; status: string; color: string; tagline: string; summary: string;
  problem: string; who: string; approach: string; sector: string; href: string; repo: string;
};
export const PROJECTS: Project[] = [
  {
    slug: "checkam", name: "Checkam", status: "Live MVP", color: "#D4D4D4", sector: "Trust and safety",
    tagline: "Know if it's a scam before you tap.",
    summary: "Paste a link or a text message and find out if it's a scam and why, in English or Nigerian Pidgin.",
    problem: "Scam links and messages spread quickly on phones, and most people have no fast way to check one before they tap, reply or pay.",
    who: "Anyone who receives links and messages on their phone.",
    approach: "Paste the link or message. Checkam tells you whether it looks like a scam and explains the reason in plain English or Nigerian Pidgin, so you learn to spot the next one yourself.",
    href: "https://checkam.wmars.live", repo: "checkam",
  },
  {
    slug: "billam", name: "Billam", status: "Early-stage", color: "#EDEDED", sector: "Fintech",
    tagline: "Send an invoice in about 60 seconds.",
    summary: "Invoicing for Nigerian small businesses. Customers pay through the same link.",
    problem: "Small businesses lose time and money chasing payments when invoicing is slow, manual or buried in chat threads.",
    who: "Small and medium businesses in Nigeria.",
    approach: "Create an invoice in about a minute and send it as a link. The customer pays through that same link, so the invoice and the payment live in one place.",
    href: "https://billam-six.vercel.app", repo: "billam",
  },
  {
    slug: "runway", name: "Runway", status: "Live", color: "#A8A8A8", sector: "Access to opportunity",
    tagline: "Never miss a deadline again.",
    summary: "A countdown board for scholarships, grants, fellowships and hackathons.",
    problem: "Talent is everywhere in Africa, but opportunities and their deadlines are scattered, so capable people miss them without ever seeing the date.",
    who: "Students and early-career builders looking for scholarships, grants, fellowships, hackathons and internships.",
    approach: "Put every opportunity on one board with a live countdown, so the next deadline is always in front of you.",
    href: "https://runway-tau-bay.vercel.app", repo: "runway",
  },
  {
    slug: "problemradar", name: "ProblemRadar", status: "Live tracker", color: "#737373", sector: "Builder tools",
    tagline: "Find problems worth solving.",
    summary: "Aggregates sector and company blogs to surface real problems worth solving.",
    problem: "Real problems are scattered across company blogs, sector posts and founder writing, which makes them slow to find and easy to miss.",
    who: "Builders and founders deciding what to build next.",
    approach: "Pull blogs from sources such as YC, Anthropic and other company and sector blogs into one live tracker, so patterns and pain points surface faster.",
    href: "https://github.com/oyedelemartins480-lab/problemradar", repo: "problemradar",
  },
];

export const ROADMAP = [
  { when: "Now", title: "Early stage, in the open", color: "#0A0A0A", points: ["Four products out in the world, from a live MVP to early-stage", "Sharing what we learn and get wrong as we go", "A community group open to testers and problem-spotters"] },
  { when: "2027", title: "Get seen. Ship our first startups.", color: "#737373", points: ["Grow our visibility by building publicly", "Release our first lines of startup products", "Learn from a community that tests and reviews everything"] },
  { when: "2028", title: "Expand. Bring in manufacturing.", color: "#D4D4D4", points: ["Expand into more markets and sectors", "Ship better, deeper solutions from what we learned", "Bring manufacturing companies to Africa"] },
];

export const PRINCIPLES = [
  { t: "Name the pain", d: "Who does it hurt, and how often? Every product starts with a real person's problem.", color: "#0A0A0A" },
  { t: "Find the cheapest, safest fix", d: "Affordable, safe and built for real conditions, not ideal ones.", color: "#3D3D3D" },
  { t: "Ship", d: "Real users beat perfect plans. We release early and improve fast.", color: "#737373" },
  { t: "Build together, in the open", d: "No problem is too big when people cooperate. We share the wins and the misses, and invite you in.", color: "#A8A8A8" },
];

export const UPDATES = [
  { date: "2026-12-21", tag: "Announcement", title: "wmars is building in the open", body: "We're an early-stage company in Lagos with one mission: industrialize Africa. This is where we'll share what we ship, what we learn and what we get wrong. Our community group is open, and everyone is welcome." },
  { date: "2026-12-21", tag: "Products", title: "Four products, one direction", body: "Checkam, Billam, Runway and ProblemRadar are out in the world, from a live MVP to early-stage. Each has its own story page, with the problem it tackles and how." },
];

export type Member = { slug: string; name: string; role: string; bio: string; color: string; photo?: string; links?: { label: string; href: string }[] };
/** To add a photo: drop the image in /public/team/ and set `photo: "/team/martins.jpg"` below. */
export const TEAM: Member[] = [
  { slug: "martins", name: "Martins Oyedele", role: "Founder", color: "#0A0A0A", photo: "/team/martins.webp", bio: "A computer science student at the University of Lagos who builds technology for Africa's biggest pain points. Martins sets the direction and ships the products.", links: [{ label: "Portfolio", href: "https://wmars.live" }, { label: "Personal site", href: "https://martins.wmars.live" }, { label: "Links", href: "https://connect.wmars.live" }, { label: "GitHub", href: "https://github.com/oyedelemartins480-lab" }, { label: "X", href: "https://x.com/martinsoyedele_" }] },
  { slug: "albert", name: "Albert Jeremiah", role: "Co-builder", color: "#737373", photo: "/team/albert.webp", bio: "Coming soon." },
];

/** Text colour that stays readable on a flat tone. */
export const INK = "#0A0A0A";
export const fg = (c: string) => { const n = parseInt(c.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) > 140 ? INK : "#FFFFFF"; };
