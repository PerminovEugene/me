import { routes } from "@/routing/routing";
import CareerSubHeader from "../career/subheader/career-sub-header.component";
import ArticlesSubHeader from "../articles/subheader/articles-sub-header.component";
import LearningSubHeader from "../learning/subheader/learning-sub-header.component";
import ContactsSubHeader from "../contacts/subheader/contacts-sub-header.component";
// import HobbiesSubHeader from "../hobbies/subheader/sub-header.component";

export type HeaderConfigItem = {
  path?: string;
  /**
   * Extra path segments this row owns. A row that opens a pane of siblings
   * — CV, whose versions all live at the same depth — stays selected while
   * any one of them is the current page.
   */
  matchPaths?: string[];
  link: string;
  text: string;
  subHeaderComponent:
    | (({
        onSelected,
      }: {
        onSelected: (item: HeaderConfigItem) => void;
      }) => React.JSX.Element)
    | null;
};

export type HeaderConfig = HeaderConfigItem[];

export const headerConfig: HeaderConfig = [
  {
    path: "/",
    link: routes.main.link,
    text: routes.main.text,
    subHeaderComponent: null,
  },
  {
    path: "career",
    link: routes.career.next.cv.link,
    text: "Career",
    subHeaderComponent: CareerSubHeader,
  },
  {
    path: "learning",
    link: routes.learning.link,
    text: "Learning",
    subHeaderComponent: LearningSubHeader,
  },
  {
    path: "articles",
    link: routes.articles.link,
    // The section is named for what it is; the route stays `/articles`
    // because the published URLs are already out in the world.
    text: "Blog",
    subHeaderComponent: ArticlesSubHeader,
  },
  // {
  //   path: "hobbies",
  //   link: routes.hobbies.next.music.link,
  //   text: "Hobbies",
  //   subHeaderComponent: HobbiesSubHeader,
  // },
  {
    path: "contacts",
    link: routes.contacts.link,
    text: "Contacts",
    subHeaderComponent: ContactsSubHeader,
  },
];
