import React from 'react'
import LegalDocument, { LegalBlock } from './LegalDocument'

export default function Terms() {
  return (
    <LegalDocument title="Terms &" highlight="Conditions" updated="28 November 2026">
      <p>
        These terms apply to the use of the Advanced Tooling Systems UK Ltd website. By browsing
        this site you agree to them. Separate written terms apply to any contract for equipment,
        tooling, or consultation work.
      </p>

      <LegalBlock title="Using this website">
        <p>
          Content is provided for general information about ATS products and services. It is not a
          binding offer. Specifications, images, and descriptions may change. Always confirm
          details with us before relying on them for a purchase or project.
        </p>
      </LegalBlock>

      <LegalBlock title="Intellectual property">
        <p>
          Site design, text, logos, photographs, and videos belong to ATS or our licensors. You may
          not copy, republish, or commercially reuse them without our written permission.
        </p>
      </LegalBlock>

      <LegalBlock title="Liability">
        <p>
          We take care to keep this site accurate and available, but we do not warrant that it is
          error-free or uninterrupted. To the fullest extent permitted by law, ATS is not liable
          for loss arising from use of this website. Nothing in these terms limits liability for
          death, personal injury caused by negligence, or fraud.
        </p>
      </LegalBlock>

      <LegalBlock title="Governing law">
        <p>
          These terms are governed by the laws of England and Wales. The courts of England and
          Wales have exclusive jurisdiction, except that we may pursue injunctive relief in any
          jurisdiction.
        </p>
      </LegalBlock>
    </LegalDocument>
  )
}
