export type WorkItem = {
  slug: string;
  name: string;
  category: string;
  industry: string;
  headline: string;
  summary: string;
  previewImage: string;
  demoUrl: string;
  caseStudyUrl: string;
  stack: string[];
  problem: string;
  direction: string;
  outcome: string;
  proof: string[];
};

export const workItems: WorkItem[] = [
  {
    slug: "aurum-atelier",
    name: "Aurum Atelier",
    category: "High-fidelity one-page website",
    industry: "Fine jewelry retail",
    headline: "A cinematic jewelry studio demo designed to make an SME feel premium online.",
    summary:
      "A luxury-leaning retail demo with editorial product sections, WhatsApp-led inquiry flow, scroll reveals, and polished mobile behavior.",
    previewImage: "/demos/aurum-atelier/images/aurum-hero.png",
    demoUrl: "/demos/aurum-atelier/index.html",
    caseStudyUrl: "/work/aurum-atelier/",
    stack: ["Astro", "GSAP", "ScrollTrigger", "Lenis", "Anime.js", "Cloudflare-ready static output"],
    problem:
      "Small retail brands often need a site that feels trustworthy and premium without taking on ecommerce complexity, inventory systems, or heavy monthly platform costs.",
    direction:
      "The design uses warm editorial imagery, compact proof points, clear collection sections, and a direct WhatsApp inquiry path so the business can start conversations quickly.",
    outcome:
      "The project shows how a small retail brand can present a premium identity, guide visitors through featured collections, and turn interest into direct inquiries.",
    proof: [
      "Premium first impression with clear collection storytelling.",
      "Mobile-friendly layout for shoppers discovering the brand from social or search.",
      "Direct inquiry path for customers who want help choosing a piece.",
    ],
  },
  {
    slug: "seri-wellness",
    name: "Seri Wellness Studio",
    category: "Flagship one-page website",
    industry: "Wellness and appointment-led services",
    headline: "A calm, conversion-focused wellness studio demo for a service business.",
    summary:
      "A Malaysia-first wellness concept with generated visuals, treatment sections, process content, FAQ, and a booking-oriented WhatsApp flow.",
    previewImage: "/demos/seri-wellness/images/seri-hero-v2.png",
    demoUrl: "/demos/seri-wellness/index.html",
    caseStudyUrl: "/work/seri-wellness/",
    stack: ["Astro", "GSAP", "ScrollTrigger", "Lenis", "Generated imagery", "Static deployment"],
    problem:
      "Appointment-led businesses need a site that establishes calm trust quickly, explains the offer, and makes the next action obvious without the overhead of a large CMS.",
    direction:
      "The design leans on warm photography, clear treatment grouping, a visible process, and motion that supports rather than distracts from the booking journey.",
    outcome:
      "The project shows how a service business can create trust, explain its experience, answer common questions, and move visitors toward booking a conversation.",
    proof: [
      "Calm visual direction that supports a wellness and appointment-led brand.",
      "Clear service sections that make the offer easy to understand.",
      "Booking-oriented flow with FAQs and reassurance before the final call to action.",
    ],
  },
];

export const getWorkItem = (slug: string) => workItems.find((item) => item.slug === slug);
