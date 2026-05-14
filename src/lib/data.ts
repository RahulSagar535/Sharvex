// Data used by ImmersiveScrollWorld

export type Project = {
  title: string;
  type: string;
  shortLocation: string;
  image: string;
};

export type ConsultingService = {
  title: string;
  image: string;
};

export const projects: Project[] = [
  {
    title: "Global Formats.\nBrands.",
    type: "RETAIL & BRAND",
    shortLocation: "Store design, flagship formats, and retail experience strategy for some of the world's most recognized brands.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Digital Ecosystem.\nExperiences.",
    type: "DIGITAL PRODUCT",
    shortLocation: "End-to-end digital product design, defining user journeys and interfaces for modern web applications.",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Intelligent Systems.\nAI Models.",
    type: "AI & ML",
    shortLocation: "Developing robust conversational interfaces and predictive analytics for the future of enterprise.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Financial Platforms.\nAnalytics.",
    type: "FINTECH",
    shortLocation: "Streamlining complex financial data into intuitive, predictive dashboards for global institutions.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
  },
];

export const consultingServices: ConsultingService[] = [
  {
    title: "Brand Identity Systems",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Digital Product Design",
    image: "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Motion & Interaction",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Web Architecture",
    image: "https://images.unsplash.com/photo-1555066931-4365d14431b9?q=80&w=800&auto=format&fit=crop",
  },
];
