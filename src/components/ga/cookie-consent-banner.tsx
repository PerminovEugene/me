"use client";

import React, { useState, useEffect } from "react";

const CookieConsentBanner = () => {
  const [showBanner, setShowBanner] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, setConsentGiven] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (consent === null) {
      setShowBanner(true);
    } else {
      setConsentGiven(consent === "true");
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "true");
    setConsentGiven(true);
    setShowBanner(false);
  };

  const handleRefuse = () => {
    localStorage.setItem("cookieConsent", "false");
    setConsentGiven(false);
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-bar right-0 z-50 m-3 max-w-sm border border-rule bg-pane p-4 shadow-2xl print:hidden"
    >
      <p className="font-mono text-[12px] leading-relaxed text-fg">
        <span className="text-muted">analytics:</span> I use cookies to count
        visitors. Nothing is sold or shared.
      </p>
      <div className="mt-3 flex gap-2">
        <button
          onClick={handleAccept}
          className="flex-1 border border-teal/50 bg-teal/10 min-h-[40px] px-3 py-2 font-mono text-[12px] text-teal transition-colors hover:bg-teal hover:text-bg"
        >
          Accept
        </button>
        <button
          onClick={handleRefuse}
          className="flex-1 border border-rule min-h-[40px] px-3 py-2 font-mono text-[12px] text-muted transition-colors hover:border-fg hover:text-fg"
        >
          Decline
        </button>
      </div>
    </div>
  );
};

export default CookieConsentBanner;
