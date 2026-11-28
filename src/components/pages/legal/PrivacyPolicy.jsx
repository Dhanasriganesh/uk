import React from 'react'
import LegalDocument, { LegalBlock } from './LegalDocument'

export default function PrivacyPolicy() {
  return (
    <LegalDocument title="Privacy" highlight="Policy" updated="28 November 2026">
      <p>
        Advanced Tooling Systems UK Ltd (“ATS”, “we”, “us”) respects your privacy. This policy
        explains how we collect, use, and protect personal information when you use atsuk.com or
        contact us about our engineering, tooling, automation, and consultation services.
      </p>

      <LegalBlock title="Who we are">
        <p>
          Advanced Tooling Systems UK Ltd, Mfd House, Parkwood Industrial Estate, Coldred Road,
          Maidstone, Kent, ME15 9XX, United Kingdom. Email:{' '}
          <a className="font-medium text-[#dc2626] hover:underline" href="mailto:sales@atsuk.com">
            sales@atsuk.com
          </a>
          . Phone: +44 1622 678143.
        </p>
      </LegalBlock>

      <LegalBlock title="Information we collect">
        <p>We may collect:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Contact details you send us (name, email, phone, company, and message)</li>
          <li>Project or enquiry information needed to respond to a quote or consultation request</li>
          <li>Technical data such as browser type, pages visited, and approximate location from cookies or analytics</li>
        </ul>
      </LegalBlock>

      <LegalBlock title="How we use it">
        <p>
          We use personal data to respond to enquiries, prepare quotations, deliver services,
          improve this website, and meet legal obligations. We do not sell your information.
        </p>
      </LegalBlock>

      <LegalBlock title="Sharing">
        <p>
          We may share data with trusted providers who host this site, process email, or support
          our operations, and with authorities if the law requires it. Those parties may only use
          the information for the purpose we specify.
        </p>
      </LegalBlock>

      <LegalBlock title="Retention and your rights">
        <p>
          We keep enquiry records only as long as needed for the purpose collected or as required
          by law. Under UK GDPR you may request access, correction, deletion, or restriction of
          your data, and you may lodge a complaint with the ICO. Contact us using the details
          above to exercise these rights.
        </p>
      </LegalBlock>
    </LegalDocument>
  )
}
