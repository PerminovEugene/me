import classNames from "classnames";

const HiddenArea = ({
  onClick,
  isVisible,
}: {
  onClick: () => void;
  isVisible: boolean;
}) => (
  <div
    aria-hidden="true"
    className={classNames(
      "fixed inset-0 z-30 bg-bg/80 backdrop-blur-sm transition-opacity duration-200",
      "lg:hidden print:hidden",
      { "opacity-0 pointer-events-none": !isVisible }
    )}
    onClick={onClick}
  />
);

export default HiddenArea;
