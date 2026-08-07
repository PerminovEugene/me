/* eslint-disable @typescript-eslint/no-explicit-any */
export type Route = {
  link: string;
  text: string;
};

export type SubRoute = {
  next?: Routes;
};

export type Routes = {
  [key: string]: Route | SubRoute;
};

export const isRoute = (obj: any): obj is Route => {
  return obj && typeof obj.link === "string" && typeof obj.text === "string";
};

export const isSubRoute = (obj: any): obj is SubRoute => {
  return obj && typeof obj.next === "object";
};

export const routes = {
  main: {
    link: "/",
    text: "Main",
  },
  career: {
    next: {
      // The three CVs are versions of one document, so they are named by the
      // reader they are written for, not by a revision number.
      cv: {
        link: "/career/cv/hand-crafted",
        text: "Hand-crafted",
      },
      cvV2: {
        link: "/career/cv/full-stack-engineer",
        text: "Full-stack Engineer",
      },
      cvV3: {
        link: "/career/cv/ai-engineer",
        text: "AI Engineer",
      },
      techStack: {
        link: "/career/tech-stack",
        text: "Tech Stack",
      },
      // resources: {
      //   link: "/career/resources",
      //   text: "Resources",
      // },
    },
  },
  // The four media under Learning are not spelled out here: they are derived
  // from the media config in `src/components/learning/learning.data.ts`, so a
  // new medium never needs a slug typed in two places.
  learning: {
    link: "/learning",
    text: "Learning",
  },
  blog: {
    link: "/blog",
    text: "Blog",
    next: {
      solidityGasOptimizationArticleData: {
        link: "/blog/solidity-gas-optimization-1",
        text: "Solidity Gas Optimization: Part 1",
      },
      howToCreatePetProjects: {
        link: "/blog/how-to-create-pet-projects",
        text: "How to create pet projects and not give up",
      },
    },
  },
  // hobbies
  hobbies: {
    next: {
      music: {
        link: "/hobbies/music",
        text: "Music",
      },
      traveling: {
        link: "/hobbies/traveling",
        text: "Traveling",
      },
      healthyLifestyle: {
        link: "/hobbies/healthy-lifestyle",
        text: "Healthy Lifestyle",
      },
    },
  },
  // contacts
  contacts: {
    link: "/contacts",
    text: "Contacts",
    next: {
      thankYou: {
        link: "/contacts/thank-you",
        text: "Thank you",
      },
    },
  },
};
