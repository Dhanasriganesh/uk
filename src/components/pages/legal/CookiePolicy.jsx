import React from 'react'
import LegalDocument, { LegalBlock } from './LegalDocument'

export default function CookiePolicy() {
  return (
    <LegalDocument title="Cookie" highlight="Policy" updated="28 November 2026">
      <p>
        This site may use cookies and similar technologies to operate, remember preferences, and
        understand how visitors use atsuk.com.
      </p>

      <LegalBlock title="What cookies are">
        <p>
          Cookies are small files stored on your device. They can be session cookies (deleted when
          you close the browser) or persistent cookies (stored until they expire or you remove
          them).
        </p>
      </LegalBlock>

      <LegalBlock title="How we use them">
        <ul className="list-disc space-y-1 pl-5">
          <li>Essential cookies — needed for the site to function, such as security and load balancing</li>
          <li>Preference cookies — remember choices such as cookie consent</li>
          <li>Analytics cookies — help us see which pages are useful, in aggregated form</li>
        </ul>
      </LegalBlock>

      <LegalBlock title="Managing cookies">
        <p>
          You can block or delete cookies in your browser settings. Blocking essential cookies may
          affect how the site works. For more about cookies in the UK, see the ICO guidance on
          cookies and similar technologies.
        </p>
      </LegalBlock>
    </LegalDocument>
  )
}
