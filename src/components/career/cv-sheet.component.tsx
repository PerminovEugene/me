import { ReactNode } from "react";

/**
 * One physical sheet of a CV.
 *
 * The whole point is that the screen is not an approximation of the PDF — it
 * is the PDF. The box is a hard 794 x 1123 px (A4 at 96dpi), the print page
 * box is declared at exactly the same pixel size with zero margin, so a sheet
 * maps 1:1 onto a page: what does not fit inside this rectangle on screen is
 * exactly what would not fit on paper.
 */
export const SHEET_WIDTH_PX = 794;
export const SHEET_HEIGHT_PX = 1123;

/** Print page box. Must stay in sync with the sheet size above. */
export const sheetPageRule = `@page { size: ${SHEET_WIDTH_PX}px ${SHEET_HEIGHT_PX}px; margin: 0; }`;

export const SheetPageRule = () => (
  <style dangerouslySetInnerHTML={{ __html: sheetPageRule }} />
);

const Sheet = ({
  children,
  className = "",
  last,
}: {
  children: ReactNode;
  /** Per-CV padding — the sheet's own margin, since @page has none. */
  className?: string;
  last?: boolean;
}) => (
  <div
    className={[
      "cv-sheet relative mx-auto box-border overflow-hidden bg-white",
      "h-[1123px] w-[794px] shrink-0",
      // On screen the sheet reads as paper; in print the shell is the page.
      "shadow-md print:shadow-none",
      last ? "" : "mb-8 print:mb-0 print:break-after-page",
      className,
    ].join(" ")}
  >
    {children}
  </div>
);

export default Sheet;
