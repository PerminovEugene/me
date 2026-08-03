"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeaderConfig, HeaderConfigItem } from "./config";
import classNames from "classnames";
import { Connector, Pane } from "./design";

/**
 * One level of the navigation tree. Each level is a pane; the selected row
 * carries the amber marker, and an arrow drops to the pane for whatever
 * that row opened up.
 */
export const HeaderLevel = ({
  headerConfig,
  text,
  level,
  onSelected,
}: {
  headerConfig: HeaderConfig;
  level: number;
  text: string;
  onSelected: (item: HeaderConfigItem) => void;
}) => {
  const path = usePathname();
  const pathParts = path.split("/");
  const levelPath = pathParts[level];
  const subHeaderConfig = headerConfig.find((item) => item.path === levelPath);

  return (
    <div className="w-full">
      <Pane title={text} className="paint w-full py-3">
        <nav>
          <ul className="flex flex-col">
            {headerConfig.map((item) => {
              const isSelected =
                item.path === levelPath || item.link === `/${levelPath}`;

              return (
                <li key={item.link}>
                  <Link
                    href={item.link}
                    aria-current={isSelected ? "page" : undefined}
                    onClick={() => onSelected(item)}
                    className={classNames(
                      // Roomy enough to hit with a thumb in the drawer; back
                      // to a tight tree row once it is a pointer target.
                      "group flex min-h-[44px] items-center gap-2 border-l-2 py-2.5 pl-3 pr-3",
                      "lg:min-h-0 lg:py-1.5",
                      "font-mono text-[13px] transition-colors duration-150",
                      isSelected
                        ? "border-amber bg-pane-2 text-amber"
                        : "border-transparent text-fg hover:border-teal hover:bg-pane-2 hover:text-teal"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={classNames(
                        "transition-opacity duration-150",
                        isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      )}
                    >
                      ▸
                    </span>
                    {item.text}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Pane>

      {subHeaderConfig?.subHeaderComponent && (
        <div className="animate-fadeIn">
          <Connector />
          {subHeaderConfig.subHeaderComponent({ onSelected })}
        </div>
      )}
    </div>
  );
};
