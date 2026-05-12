import {
  Droplet,
  Flame,
  Wrench,
  AlertTriangle,
  ShowerHead,
  Pipette,
  Search,
  Hammer,
  Building2,
  Bath,
  Gauge,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  blurb: string;
  icon: LucideIcon;
  highlight?: boolean;
};

export const SERVICES: Service[] = [
  {
    slug: "emergency",
    title: "24/7 Emergency Plumbing",
    blurb: "Burst pipes, flooding, no water? We dispatch within the hour, day or night.",
    icon: AlertTriangle,
    highlight: true,
  },
  {
    slug: "geysers",
    title: "Geyser Repair & Install",
    blurb:
      "Element, thermostat, valve replacements & full geyser installations — solar and electric.",
    icon: Flame,
  },
  {
    slug: "leak-detection",
    title: "Leak Detection",
    blurb: "Acoustic & thermal scanning to find hidden leaks without breaking walls.",
    icon: Search,
  },
  {
    slug: "drains",
    title: "Drain Cleaning & Unblocking",
    blurb: "High-pressure jetting and CCTV surveys for sinks, toilets and sewers.",
    icon: Droplet,
  },
  {
    slug: "pipes",
    title: "Pipe Repair & Repiping",
    blurb: "From a single joint to a full re-pipe in copper, PEX or PVC.",
    icon: Pipette,
  },
  {
    slug: "fixtures",
    title: "Fixture Installation",
    blurb: "Taps, basins, toilets, showers — supplied or installed.",
    icon: ShowerHead,
  },
  {
    slug: "renovations",
    title: "Bathroom & Kitchen Renos",
    blurb: "Plumbing for full or partial renovations, on-spec and on-time.",
    icon: Bath,
  },
  {
    slug: "commercial",
    title: "Commercial Plumbing",
    blurb: "Maintenance contracts and fit-outs for offices, retail and estates.",
    icon: Building2,
  },
  {
    slug: "burst-pipes",
    title: "Burst Pipes & Flooding",
    blurb: "Rapid containment, water-off, repair and clean-up.",
    icon: AlertTriangle,
  },
  {
    slug: "sewer",
    title: "Sewer Line Services",
    blurb: "Blockage clearing, root removal, line repair and replacement.",
    icon: Wrench,
  },
  {
    slug: "maintenance",
    title: "Preventive Maintenance",
    blurb: "Annual plumbing health checks to stop problems before they start.",
    icon: ShieldCheck,
  },
  {
    slug: "pressure",
    title: "Water Pressure & PRVs",
    blurb: "Diagnose low pressure, install pressure-reducing valves.",
    icon: Gauge,
  },
];

export const STATS = [
  { value: "15+", label: "Years experience" },
  { value: "10k+", label: "Jobs completed" },
  { value: "4.9★", label: "Average rating" },
  { value: "60min", label: "Avg response" },
];

export const TESTIMONIALS = [
  {
    name: "Sarah van der Merwe",
    area: "Waterfall Estate",
    rating: 5,
    quote:
      "Replaced our burst geyser within 4 hours on a Sunday. Clean, professional and no surprise costs.",
  },
  {
    name: "Thabo Mokoena",
    area: "Centurion",
    rating: 5,
    quote:
      "Found a hidden leak under our slab using thermal imaging. Saved us thousands in damage.",
  },
  {
    name: "Linda Pretorius",
    area: "Bryanston",
    rating: 5,
    quote: "Full bathroom renovation. On time, on budget, beautifully finished. Highly recommend.",
  },
];

export const POSTS = [
  {
    slug: "prevent-blocked-drains",
    title: "5 Ways to Prevent Blocked Drains in Your Home",
    excerpt: "Simple habits that keep kitchen and bathroom drains flowing freely all year.",
    date: "2025-04-12",
  },
  {
    slug: "signs-of-leaking-pipe",
    title: "7 Hidden Signs You Have a Leaking Pipe",
    excerpt: "Spotting these early can save you tens of thousands in water bills and damage.",
    date: "2025-03-28",
  },
  {
    slug: "geyser-buying-guide",
    title: "Geyser Buying Guide: Solar vs Electric vs Heat Pump",
    excerpt: "Which water heater is right for your South African home? We break it down.",
    date: "2025-03-10",
  },
  {
    slug: "burst-pipe-emergency",
    title: "Burst Pipe? Do These 4 Things Before the Plumber Arrives",
    excerpt: "Limit the damage with this quick emergency checklist.",
    date: "2025-02-21",
  },
];
