"use client";

import { FiPrinter } from "react-icons/fi";

const PrintButton = () => {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
    >
      <FiPrinter className="text-base" />
      Save as PDF
    </button>
  );
};

export default PrintButton;
