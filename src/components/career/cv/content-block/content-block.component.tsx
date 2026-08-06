import { ContentBlockProps } from "./content-block.types";

/**
 * Density here is load-bearing: the CV is laid out on fixed-size sheets, so
 * the padding decides whether a sheet holds. Same values on screen and paper.
 */
const ContentBlock = ({ title, children }: ContentBlockProps) => (
  <div className="pb-2">
    {/* The rule under the title is the section break. On a sheet this full the
        gap between blocks is only a few pixels, so the boundary has to be
        drawn rather than left as white space - and the tighter margin below
        pays for the rule's own height, which sheet two cannot spare. */}
    <h3 className="mb-1 border-b-2 border-green-600 pl-2 text-lg font-semibold text-green-600">
      {title}
    </h3>
    <div className="rounded border border-gray-300 bg-gray-100 p-3">
      {children}
    </div>
  </div>
);

export default ContentBlock;
