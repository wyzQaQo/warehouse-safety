import Script from "next/script";

/**
 * GA4 tracking component for 100guards.com (G-6VTDQH748K).
 * Reads the edge-issued `ga_internal` cookie (if present) and forwards it as
 * GA4 `traffic_type` so internal office traffic can be filtered cleanly.
 */
const MEASUREMENT_ID = "G-6VTDQH748K";

const INIT_SCRIPT = `
(function () {
  var m = document.cookie.match(/(?:^|; )ga_internal=([^;]*)/);
  var tt = m ? decodeURIComponent(m[1]) : '';
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  var cfg = { send_page_view: true };
  if (tt) { cfg.traffic_type = tt; }
  gtag('config', '${MEASUREMENT_ID}', cfg);
})();`;

export default function GoogleAnalytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script
        id="ga4-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: INIT_SCRIPT }}
      />
    </>
  );
}
