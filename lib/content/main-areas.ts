import {
  BuildingIcon,
  CpuIcon,
  GraduationCapIcon,
  LeafIcon,
} from "@/components/icons";
import type { ComponentType, SVGProps } from "react";

export type MainArea = {
  id: string;
  title: string;
  promise: string;
  description: string;
  topics: readonly string[];
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const MAIN_AREAS: MainArea[] = [
  {
    id: "local-governance",
    title: "Local Governance & Sustainable Development",
    promise: "Stronger local institutions, better public decisions.",
    description:
      "We help local governments translate development goals into practical plans, budgets, services, and accountable action.",
    topics: ["Decentralisation", "Localising the SDGs", "Data-driven governance", "AI-enabled local leadership"],
    Icon: BuildingIcon,
  },
  {
    id: "education-skills-leadership",
    title: "Education, Skills & Leadership",
    promise: "Learning that builds confidence and capability.",
    description:
      "We create learning experiences for public leaders, students, professionals, and institutions navigating a changing world.",
    topics: ["Capacity building", "Life skills", "Employability", "Development leadership"],
    Icon: GraduationCapIcon,
  },
  {
    id: "technology-innovation",
    title: "Technology & Innovation",
    promise: "Useful technology, grounded in real needs.",
    description:
      "We explore and build practical applications of AI, data, and emerging technologies for governance and development.",
    topics: ["Artificial intelligence", "Digital governance", "Data systems", "Innovation & incubation"],
    Icon: CpuIcon,
  },
  {
    id: "climate-disaster",
    title: "Climate Resilience & Disaster Management",
    promise: "Prepared institutions and resilient communities.",
    description:
      "We strengthen the leadership, planning, and decision-making needed to respond to climate and disaster risk.",
    topics: ["Climate-proof development", "Environmental sustainability", "Disaster preparedness", "Crisis leadership"],
    Icon: LeafIcon,
  },
];

export const MAIN_AREA_IDS = MAIN_AREAS.map((area) => area.id);
