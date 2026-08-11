(function bootstrapGoogleAnalytics() {
  var measurementIdElement = document.querySelector('meta[name="ga4-measurement-id"]');
  var measurementId = measurementIdElement ? measurementIdElement.content.trim() : '';

  if (!/^G-[A-Z0-9]+$/.test(measurementId)) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });

  window.gtag('js', new Date());
  window.gtag('config', measurementId, { send_page_view: false });
  window.optimoGa4Configured = true;

  var googleTagScript = document.createElement('script');
  googleTagScript.id = 'optimo-google-tag';
  googleTagScript.async = true;
  googleTagScript.src =
    'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
  document.head.appendChild(googleTagScript);
})();
