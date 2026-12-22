import Script from 'next/script'

export default function Analytics() {
  return (
    <>
      <Script
        id="google-tag-manager-script"
        src="https://www.googletagmanager.com/gtm.js?id=GTM-K9F3BP4Q"
        strategy="afterInteractive"
      />
      <Script id="google-tag-manager" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
      `}</Script>
    </>
  )
}
