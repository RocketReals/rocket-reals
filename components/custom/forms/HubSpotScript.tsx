/**
 * HubSpotScript — load once in <head> via layout.tsx
 *
 * Portal: 244114429
 * hs-form-frame (iframe embed) → forms/embed/244114429.js
 * hs-form-html  (HTML embed)   → forms/embed/developer/244114429.js
 */
import Script from "next/script";

export default function HubSpotScript() {
  return (
    <>
      {/* iframe embed — used by the Book Your Call modal */}
      <Script
        src="https://js-na2.hsforms.net/forms/embed/244114429.js"
        strategy="afterInteractive"
      />
      {/* HTML embed — used by newsletter + footer forms */}
      <Script
        src="https://js-na2.hsforms.net/forms/embed/developer/244114429.js"
        strategy="afterInteractive"
        defer
      />
    </>
  );
}
