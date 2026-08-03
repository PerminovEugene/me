import React, { ReactNode } from "react";

const MainComponent = ({ children }: { children: ReactNode }) => {
  return (
    // The nav is a fixed 15rem pane, so it only earns its keep once the
    // viewport can spare it: below lg it collapses to the drawer and the
    // content takes the full width instead of a squeezed column.
    // `bg-bg` is near-black: on paper it prints as a slab wherever the page
    // content is shorter than the shell, so print gets white back.
    <main className="grow bg-bg pb-16 pt-20 text-fg lg:ml-nav lg:pt-10 print:ml-0 print:bg-white print:pb-0 print:pt-0 print:text-black">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
        {children}
      </div>
    </main>
  );
};

export default MainComponent;
