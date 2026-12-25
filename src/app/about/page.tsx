import type { Metadata } from 'next';
import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CTASection } from '@/components/ui/CTASection';
import { AnimateOnScroll } from '@/components/ui/AnimateOnScroll';

const pageTitle = 'About Us';
const pageDescription =
  'Learn about Carpenter Pune — our Pune-based carpentry workshop, craftsmanship values, and custom wooden furniture approach for homes and offices.';

export const metadata: Metadata = {
  title: pageTitle, // layout template adds " | Carpenter Pune"
  description: pageDescription,
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.name,
    title: `${pageTitle} | ${siteConfig.name}`,
    description: pageDescription,
    url: '/about',
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${pageTitle} | ${siteConfig.name}`,
      },
    ],
  },
};

const values = [
  {
    title: 'Design with Purpose',
    text: 'Every design decision must serve a reason — aesthetic, functional, or both. We do not design for decoration alone.',
  },
  {
    title: 'Material Honesty',
    text: 'We respect materials for what they are. Wood should look like wood, metal like metal. Honest material choices create authentic furniture.',
  },
  {
    title: 'Client Collaboration',
    text: 'The best furniture comes from genuine collaboration. We listen carefully, ask the right questions, and design with your life in mind.',
  },
  {
    title: 'Lasting Quality',
    text: 'We design for longevity — both in aesthetics and construction. Furniture should serve you well for decades, not just seasons.',
  },
];

export default function AboutPage() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <Breadcrumbs items={[{ label: 'About' }]} />
          <h1 className="page-header-title">About {siteConfig.name}</h1>
          <p className="page-header-subtitle">
            A Pune-based carpentry and custom wooden furniture workshop built on
            the belief that thoughtful woodwork improves how people live and work.
          </p>
        </div>
      </div>

      {/* Designer Profile */}
      <section className="section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <AnimateOnScroll>
                <div style={{ position: 'relative', aspectRatio: '4/5', overflow: 'hidden' }}>
                  <Image
                    src="https://didstxzqjqqgyjxr.public.blob.vercel-storage.com/2c5e6066-777a-49cc-96fc-a9d68e106967.jpg"
                    alt="Furniture designer reviewing drawings and material samples in the studio workshop"
                    fill
                    sizes="(max-width: 992px) 100vw, 50vw"
                    style={{ objectFit: 'cover' }}
                    priority
                  />
                </div>
              </AnimateOnScroll>
            </div>
            <div className="col-lg-5 offset-lg-1">
              <AnimateOnScroll delay={0.2}>
                <span className="section-label">The Studio</span>
                <h2 className="section-title">
                  Furniture That Belongs.
                </h2>
                <p style={{ fontSize: 'var(--fs-md)', lineHeight: 'var(--lh-relaxed)', color: 'var(--color-secondary)' }}>
                  {siteConfig.name} is a dedicated carpentry and custom wooden
                  furniture workshop serving homes and businesses across Pune.
                  We work with clients who value thoughtful design — people who
                  understand that furniture is not just about filling a room, but
                  about shaping how a space feels and functions.
                </p>
                <p style={{ fontSize: 'var(--fs-md)', lineHeight: 'var(--lh-relaxed)', color: 'var(--color-secondary)' }}>
                  From the first conversation to the final specification, our
                  process is collaborative, detail-oriented, and focused on
                  creating furniture that genuinely serves its purpose — pieces
                  that feel like they were always meant to be there.
                </p>
                <p style={{ fontSize: 'var(--fs-md)', lineHeight: 'var(--lh-relaxed)', color: 'var(--color-secondary)' }}>
                  We believe in designing furniture around life, not the other
                  way around. Every piece we create balances proportion,
                  function, and materiality — resulting in furniture that is
                  practical, beautiful, and built to last.
                </p>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-alt">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <AnimateOnScroll>
                <span className="section-label">Our Values</span>
                <h2 className="section-title">What We Stand For</h2>
                <p className="section-subtitle">
                  These principles guide every project we take on and every
                  design decision we make.
                </p>
              </AnimateOnScroll>
            </div>
            <div className="col-lg-7 offset-lg-1">
              <div className="row g-5">
                {values.map((value, index) => (
                  <div key={value.title} className="col-sm-6">
                    <AnimateOnScroll delay={index * 0.1}>
                      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-lg)', marginBottom: 'var(--space-3)' }}>
                        {value.title}
                      </h3>
                      <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--color-secondary)', lineHeight: 'var(--lh-relaxed)', marginBottom: 0 }}>
                        {value.text}
                      </p>
                    </AnimateOnScroll>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="section">
        <div className="container">
          <div className="row text-center g-5">
            {[
              { number: '250+', label: 'Projects Completed' },
              { number: '16+', label: 'Years of Experience' },
              { number: '300+', label: 'Satisfied Clients' },
              { number: '100%', label: 'Custom Designed' },
            ].map((stat, index) => (
              <div key={stat.label} className="col-6 col-lg-3">
                <AnimateOnScroll delay={index * 0.1}>
                  <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-4xl)', color: 'var(--color-accent)', marginBottom: 'var(--space-2)', lineHeight: 1 }}>
                    {stat.number}
                  </p>
                  <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--color-secondary)', letterSpacing: 'var(--ls-wide)', textTransform: 'uppercase', marginBottom: 0 }}>
                    {stat.label}
                  </p>
                </AnimateOnScroll>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Let's work together."
        subtitle="If you have a furniture project in mind, we would love to hear about it."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="View Portfolio"
        secondaryHref="/portfolio"
      />
    </>
  );
}
