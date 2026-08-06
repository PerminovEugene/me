import { Technologies } from "./technologies";

export type UsedTechnology = {
  technology: Technologies;
};

/**
 * A named product shipped under one employer. It exists so a company that
 * ships more than one thing can say so on a single line.
 */
export type ExperienceProject = {
  name: string;
  link: string;
  /** What kind of thing it is, in two or three words — the line has no more room. */
  note: string;
};

export type Experience = {
  title: string;
  merged?: boolean;
  company: string | string[];
  location: string;
  startDate: string;
  endDate: string;
  stack?: UsedTechnology[];
  projects?: ExperienceProject[];
  responsibilities: string[];
  link: string | string[];
  months: number;
  type: ExperienceType;
  status?: ProductStatus;
  visibleOnCv?: boolean;
  items?: Experience[];
};

export enum ExperienceType {
  Commercial = "Commercial",
  PetProject = "PetProject",
}

export enum ProductStatus {
  InProgress = "In Progress",
  InProduction = "In Production",
  Unknown = "Unknown",
}

export type ExperiencePage = Experience;

export type AllExperience = ExperiencePage[];
