'use client'

import Script from 'next/script'
import { GA_ID } from '@/lib/analytics'

/**
 * GA4 via gtag.js. Rendered by ConsentAnalytics only after the visitor
 * accepted analytics cookies, so nothing loads before consent. Page views on
 * client-side navigation come from GA4's enhanced measurement (history events).
 */
export default function GoogleAnalytics() {
  if (!GA_ID) return null
  return <>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive"/>
    <Script id="ga4-init" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      window.gtag = gtag;
      gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
      gtag('js', new Date());
      gtag('config', '${GA_ID}', { anonymize_ip: true });
    `}</Script>
  </>
}
