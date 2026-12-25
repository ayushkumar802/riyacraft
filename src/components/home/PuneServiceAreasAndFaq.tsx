import { siteConfig } from '@/config/site';
import { puneFaqs } from '@/data/faqs';
import { generateFaqSchema } from '@/lib/structured-data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll';

const jsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, '\\u003c');

export function PuneServiceAreasAndFaq() {
  const faqSchema = generateFaqSchema(puneFaqs);

  return (
    <section className="section" aria-label="Service areas and frequently asked questions">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }}
      />

      <div className="container">
        <div className="row g-5">
          {/* Pune Service Areas */}
          <div className="col-lg-5">
            <AnimateOnScroll>
              <SectionHeading
                label="Service Areas"
                title="Serving Homes &amp; Offices Across Pune"
                subtitle="On-site measurements, custom carpentry, and furniture installation across Pune and Pimpri-Chinchwad."
              />
              <ul className="area-chip-list" aria-label="Pune service locations">
                {siteConfig.serviceAreas.map((area) => (
                  <li key={area} className="area-chip">
                    {area}
                  </li>
                ))}
              </ul>
            </AnimateOnScroll>
          </div>

          {/* Frequently Asked Questions */}
          <div className="col-lg-7">
            <AnimateOnScroll delay={0.1}>
              <span className="section-label">Common Questions</span>
              <h2 className="section-title mb-4">Frequently Asked Questions</h2>
              <div className="faq-list">
                {puneFaqs.map((faq) => (
                  <details key={faq.question} className="faq-item">
                    <summary className="faq-question">{faq.question}</summary>
                    <p className="faq-answer">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
