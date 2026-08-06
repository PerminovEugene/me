import { Technologies } from "./technologies";

export type UsedTechnology = {
  technology: Technologies;
};

/**
 * A named product shipped under one employer. It exists so a company that
 * ships more than one thing can say so.
 *
 * With `bullets` the project becomes its own block under the role, so two
 * products under one employer read as two pieces of work; without them it
 * collapses back to a single naming line.
 */
export type ExperienceProject = {
  name: string;
  link: string;
  /** What kind of thing it is, in two or three words — the line has no more room. */
  note: string;
  /** The work done on this product specifically. */
  bullets?: string[];
  /**
   * How many of those bullets the printed CV shows (undefined or 0 = all).
   * The sheet is a fixed rectangle, so when a product knows more about itself
   * than fits, the surplus stays here and this number decides what prints -
   * the data is never cut to make the page work.
   */
  cvBulletLimit?: number;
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
  /** Optional: a company with no site of its own prints as plain text. */
  link?: string | string[];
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
