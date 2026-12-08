import React from 'react';
import { Container } from '../common/Container';
import { SectionTitle } from '../common/SectionTitle';
import { FAQS } from '../../data/seo';

// Visible FAQ that mirrors the FAQPage structured data emitted for the home page.
export const FAQ: React.FC = () => {
  return (
    <section id="faq" className="section-py" style={{ backgroundColor: 'var(--ce-bg-main)' }}>
      <Container>
        <SectionTitle
          badge="FAQ"
          title="Frequently Asked Questions"
          subtitle="Quick answers about our inspection, training and instrumentation services in Dubai and across the UAE."
          align="center"
        />

        <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {FAQS.map((faq, i) => (
            <details
              key={faq.question}
              className="ce-card"
              open={i === 0}
              style={{ padding: '1.25rem 1.5rem', backgroundColor: 'var(--ce-white)' }}
            >
              <summary
                style={{
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: 'var(--ce-navy-primary)',
                  lineHeight: 1.5,
                }}
              >
                <h3 style={{ display: 'inline', fontSize: 'inherit', color: 'inherit' }}>{faq.question}</h3>
              </summary>
              <p
                style={{
                  marginTop: '0.85rem',
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  color: 'var(--ce-text-secondary)',
                }}
              >
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
};
