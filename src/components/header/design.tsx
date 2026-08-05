import { ReactNode } from "react";

/**
 * A pane: one hairline rectangle with its label sitting on the top border,
 * the way ncurses draws a titled window. This is the single structural
 * device on the site — the nav tree, the content frame and the diagram
 * nodes on the home page are all the same shape.
 */
export const Pane = ({
  title,
  meta,
  children,
  className = "",
}: {
  title: string;
  /**
   * Optional second label, notched into the top border on the right — where a
   * TUI puts the thing it is looking at (a file name, a host) as opposed to
   * what the pane is. Hidden on narrow panes so the two never collide.
   */
  meta?: string;
  children: ReactNode;
  className?: string;
}) => (
  <div className={`pane ${className}`}>
    <span className="pane-title">{title}</span>
    {meta && (
      <span className="pane-title pane-title--right hidden sm:block">
        {meta}
      </span>
    )}
    {children}
  </div>
);

/**
 * The connector between nav levels. Vertical hairline into a filled
 * arrowhead — a UML composition edge, and a tree branch in a file pane.
 */
export const Connector = ({ height = 34 }: { height?: number }) => (
  <div className="flex justify-center" aria-hidden="true">
    <svg
      width="16"
      height={height}
      viewBox={`0 0 16 ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <line
        x1="8"
        y1="0"
        x2="8"
        y2={height - 6}
        stroke="var(--rule)"
        strokeWidth="1"
      />
      <polygon
        points={`8,${height} 4,${height - 7} 12,${height - 7}`}
        fill="var(--rule)"
      />
    </svg>
  </div>
);

/**
 * Elbow connector used on mobile, where the tree hangs off the toggle
 * rather than sitting under it.
 */
export const ElbowConnector = () => (
  <div className="flex items-center" aria-hidden="true">
    <svg
      width="44"
      height="40"
      viewBox="0 0 44 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M2 2 H34 V32" stroke="var(--rule)" strokeWidth="1" fill="none" />
      <polygon points="34,40 30,32 38,32" fill="var(--rule)" />
    </svg>
  </div>
);
