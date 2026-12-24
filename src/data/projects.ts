import bixicashImg from "../assets/projects/bixicash.jpg";
import certifymeImg from "../assets/projects/certifyme.jpg";
import hiveFoodsImg from "../assets/projects/hive-foods.jpg";
import islamicashImg from "../assets/projects/islamicash.jpg";
import loomsightImg from "../assets/projects/loomsight.jpg";
import mommshImg from "../assets/projects/mommsh.jpg";
import neubiansImg from "../assets/projects/neubians.jpg";
import smartParentImg from "../assets/projects/smart-parent.jpg";
import uDivineImg from "../assets/projects/u-divine.jpg";
import ubuildiqsImg from "../assets/projects/ubuildiqs.jpg";
import virtualzImg from "../assets/projects/virtualz.jpg";
import xpanzaImg from "../assets/projects/xpanza.jpg";

export type Platform = "custom" | "wordpress" | "shopify" | "squarespace";
export type FilterValue = "all" | Platform;

export interface Project {
  id: string;
  name: string;
  domain: string;
  url: string;
  platform: Platform;
  category: string;
  description: string;
  story: string;
  image: string;
}

export const EMAIL = "work.annassaeed@gmail.com";

export const projects: Project[] = [
  {
    id: "xpanza",
    name: "Xpanza",
    domain: "xpanza.co.uk",
    url: "https://xpanza.co.uk/",
    platform: "wordpress",
    category: "Architecture & Planning",
    description:
      "Architectural design, planning and structural drawings in one place.",
    story:
      "A WordPress website for Xpanza, an architectural design and planning practice in Swansea serving homeowners, builders and developers across the UK, with an online project estimator and quote requests.",
    image: xpanzaImg,
  },
  {
    id: "certifyme",
    name: "CertifyMe.pk",
    domain: "certifyme.pk",
    url: "https://certifyme.pk/",
    platform: "custom",
    category: "IT Certification / Education",
    description:
      "Pakistan's IT certification centre: exams, training and career support.",
    story:
      "A website for Pakistan's IT certification centre, guiding students through certifications, training and exams, and helping them get hired.",
    image: certifymeImg,
  },
  {
    id: "islamicash",
    name: "IslamiCash",
    domain: "islamicash.com",
    url: "https://islamicash.com/",
    platform: "custom",
    category: "Banking Software / Islamic Finance",
    description:
      "Islamic banking and financial software platform built as a React web app.",
    story:
      "A React web application presenting a banking software platform for Islamic finance, covering lending, payments, member finance and institutional workflows.",
    image: islamicashImg,
  },
  {
    id: "bixicash",
    name: "BixiCash",
    domain: "bixicash.com",
    url: "https://bixicash.com/pk/",
    platform: "custom",
    category: "Business Software / POS",
    description:
      "Business software and POS hardware for shops, from one bill to one dashboard.",
    story:
      "A website for BixiCash, presenting point-of-sale software and hardware that lets shops manage accounts, billing and every machine on the counter from one place.",
    image: bixicashImg,
  },
  {
    id: "loomsight",
    name: "LoomSight",
    domain: "loomsight.vercel.app",
    url: "https://loomsight.vercel.app/",
    platform: "custom",
    category: "React App / Production & Supply Chain",
    description:
      "Production tracking & grey-cloth inventory system built with React.",
    story:
      "A fast, responsive React web application tracking grey-cloth production from yarn lot purchase through loom shift tracking, quality grading, and final dispatch.",
    image: loomsightImg,
  },
  {
    id: "ubuildiqs",
    name: "UBuildIQS",
    domain: "buildiqs.co.uk",
    url: "https://www.buildiqs.co.uk/",
    platform: "custom",
    category: "AI Web App / Construction",
    description: "AI-powered cost estimator for UK home projects.",
    story:
      "An AI-powered cost estimator for UK home projects. A custom web experience makes the planning journey feel clear and approachable.",
    image: ubuildiqsImg,
  },
  {
    id: "mommsh",
    name: "MOMM sh:HQ",
    domain: "mommsh.com",
    url: "https://mommsh.com/",
    platform: "custom",
    category: "Community / Education",
    description: "Peer-working community that makes practical AI human.",
    story:
      "A digital home for a peer-working community focused on making practical AI feel more human and more accessible.",
    image: mommshImg,
  },
  {
    id: "virtualz",
    name: "The Virtualz",
    domain: "thevirtualz.vercel.app",
    url: "https://thevirtualz.vercel.app/",
    platform: "custom",
    category: "Virtual Assistant Agency",
    description:
      "A global virtual workforce partner, matched to your business.",
    story:
      "A web presence for a global virtual workforce partner, helping businesses discover the right support for the way they work.",
    image: virtualzImg,
  },
  {
    id: "hive-foods",
    name: "Hive Foods Group",
    domain: "hivefoodsgroup.com",
    url: "https://hivefoodsgroup.com/",
    platform: "shopify",
    category: "E-commerce / Food & Beverage",
    description: "Freshly squeezed happiness: premium lemonades & desserts.",
    story:
      "A Shopify storefront for premium lemonades and homemade desserts, built to turn a delicious first impression into an easy way to shop.",
    image: hiveFoodsImg,
  },
  {
    id: "neubians",
    name: "Neubians Queen Crown & Glory",
    domain: "neubiansqueencrownandglory.org",
    url: "https://neubiansqueencrownandglory.org/",
    platform: "wordpress",
    category: "Non-profit / Healthcare Support",
    description: "No-cost cranial prostheses for women and little girls.",
    story:
      "A WordPress website for a mission that provides no-cost cranial prostheses to women and little girls, making support easier to find.",
    image: neubiansImg,
  },
  {
    id: "smart-parent",
    name: "Smart Parent Resources",
    domain: "smartparentresources.org",
    url: "https://smartparentresources.org/",
    platform: "wordpress",
    category: "Non-profit / Family Education",
    description: "Single Mothers of America Resource Team (S.M.A.R.T.).",
    story:
      "A resource-led WordPress site for the Single Mothers of America Resource Team, connecting families to the information they need.",
    image: smartParentImg,
  },
  {
    id: "u-divine",
    name: "U-Divine Enterprises",
    domain: "udivineenterprises.com",
    url: "https://www.udivineenterprises.com/",
    platform: "squarespace",
    category: "Transportation & Facility Services",
    description: "Reliable transportation. Professional cleaning.",
    story:
      "A straightforward Squarespace home for transportation and facility services, with the essentials easy to find and easy to understand.",
    image: uDivineImg,
  },
];

export const platformLabels: Record<Platform, string> = {
  custom: "React · Web App",
  wordpress: "WordPress",
  shopify: "Shopify",
  squarespace: "Squarespace",
};

export const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All projects" },
  { value: "custom", label: "React / Custom Web" },
  { value: "wordpress", label: "WordPress" },
  { value: "shopify", label: "Shopify" },
  { value: "squarespace", label: "Squarespace" },
];

export const platformGroups: {
  platform: Platform;
  title: string;
  description: string;
  projects: string[];
}[] = [
  {
    platform: "custom",
    title: "React & Custom Web",
    description:
      "Hand-coded, fast and fully tailored in React and modern JavaScript. No page-builder limits.",
    projects: [
      "LoomSight",
      "IslamiCash",
      "BixiCash",
      "CertifyMe.pk",
      "UBuildIQS",
      "MOMM sh:HQ",
      "The Virtualz",
    ],
  },
  {
    platform: "wordpress",
    title: "WordPress",
    description: "Easy-to-edit sites that clients can manage on their own.",
    projects: ["Xpanza", "Neubians Queen Crown & Glory", "Smart Parent Resources"],
  },
  {
    platform: "shopify",
    title: "Shopify",
    description: "Branded storefronts built to sell and ready to scale.",
    projects: ["Hive Foods Group"],
  },
  {
    platform: "squarespace",
    title: "Squarespace",
    description: "Clean, polished business sites live in record time.",
    projects: ["U-Divine Enterprises"],
  },
];

export type ServiceIconName = "code" | "edit" | "shop" | "design";

export const services: {
  icon: ServiceIconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "code",
    title: "Custom websites & web apps",
    description:
      "Hand-coded HTML, CSS and JavaScript: lightning fast, pixel-perfect and with zero page-builder bloat.",
  },
  {
    icon: "edit",
    title: "WordPress sites",
    description:
      "Flexible, SEO-friendly sites with an editing experience your team will actually enjoy.",
  },
  {
    icon: "shop",
    title: "Shopify stores",
    description:
      "Branded storefronts, collections and rewards that turn browsers into buyers.",
  },
  {
    icon: "design",
    title: "Squarespace design",
    description:
      "Elegant, professional sites that go live quickly and stay easy to maintain.",
  },
];

export const processSteps: {
  number: string;
  title: string;
  description: string;
}[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We talk goals, audience and what success looks like, so every page has a job to do.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Layout, typography and brand come together in a look that's unmistakably yours.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Clean, fast, mobile-first development on the platform that fits your needs and budget.",
  },
  {
    number: "04",
    title: "Launch & Support",
    description:
      "Testing, SEO basics, go-live and a hand-over so you're never left guessing.",
  },
];

export const navItems: { id: string; label: string }[] = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "platforms", label: "Platforms" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];
