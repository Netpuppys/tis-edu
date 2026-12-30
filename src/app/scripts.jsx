import Script from "next/script";

// Google Tag Manager containers + GA4. IDs live here only.
const GTM_HEAD_ID = "GTM-NQH8GTV3";
const GTM_BODY_ID = "GTM-KR9HW9RM";
const GA_ID = "G-ZL190LFCTT";

/** Goes inside <head>. */
export function AnalyticsHead() {
  return (
    <Script
      id="gtm-nqh8gtv3"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_HEAD_ID}');`,
      }}
    />
  );
}

/** First thing in <body>: GTM fallbacks for visitors without JavaScript. */
export function AnalyticsNoScript() {
  return (
    <>
      {[GTM_HEAD_ID, GTM_BODY_ID].map((id) => (
        <noscript key={id}>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${id}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
      ))}
    </>
  );
}

/** End of <body>. */
export function AnalyticsScripts() {
  return (
    <>
      <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_BODY_ID}`} />
      <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
      <Script
        id="gtag-config"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `,
        }}
      />
    </>
  );
}
