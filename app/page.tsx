import React from 'react';

const services = [
  {
    title: 'Market Entry Strategy',
    description:
      'Define the right path to launch in high-value agricultural markets with clear positioning, channel strategy and commercial focus.',
  },
  {
    title: 'Commercial Representation',
    description:
      'Build trusted market presence through local relationships, strategic introductions and commercial execution.',
  },
  {
    title: 'Business Development',
    description:
      'Open doors with growers, distributors, agribusiness leaders and ecosystem partners across Latin America.',
  },
  {
    title: 'Go-to-Market Strategy',
    description:
      'Translate innovation into adoption with practical commercialization plans designed for real agricultural markets.',
  },
  {
    title: 'AgTech Scouting',
    description:
      'Identify emerging technologies with strong regional fit, strategic relevance and measurable growth potential.',
  },
  {
    title: 'International Expansion',
    description:
      'Support cross-border growth for agricultural technologies entering Latin America and global markets.',
  },
  {
    title: 'Strategic Partnerships',
    description:
      'Create high-value alliances that accelerate credibility, distribution and market access.',
  },
  {
    title: 'Sales Acceleration',
    description:
      'Shorten validation cycles and strengthen traction with a sharper commercial approach.',
  },
];

const industries = [
  'Fruit Production',
  'Row Crops',
  'Livestock',
  'Dairy Farms',
  'Viticulture',
  'Precision Farming',
  'Digital Agriculture',
  'Biotech & Soil Health',
];

const technologies = [
  'BioTech & Biological Solutions',
  'Data-Driven Tools',
  'AgTech',
  'Robotics & Automation',
  'Digital Platforms',
  'Sensors',
  '+',
];

const trustPoints = [
  'Deep Agricultural Expertise',
  'International Network',
  'Commercial Experience',
  'Innovation Focus',
  'Fast Market Validation',
  'Trusted Partnerships',
  'Long-term Relationships',
  'Collaboration with Multidisciplinary Teams',
];

const regions = ['Europe', 'Latam', 'North America', 'Oceania'];

const successStories = [
  'Biotech Company from Germany',
  'AgTech Company from the USA',
  'Biotech Company from Spain',
];

export default function SeminibusLandingPage() {
  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#2A2F35] antialiased selection:bg-[#6ECAD3]/30">
      <style>{`
        :root {
          --navy: #102B46;
          --midnight: #173854;
          --warm-white: #F7F5EF;
          --ivory: #F3EBDD;
          --graphite: #2A2F35;
          --forest: #1E5A43;
          --emerald: #2F7A5B;
          --cyan: #6ECAD3;
          --gold: #CBB79A;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
  margin: 0;
  font-family: var(--font-inter), ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: var(--warm-white);
  color: var(--graphite);
}

       .font-brand {
  font-family: var(--font-montserrat), Inter, ui-sans-serif, system-ui, sans-serif;
}
.font-display {
  font-family: var(--font-montserrat), Inter, ui-sans-serif, system-ui, sans-serif;
}

        .grid-overlay {
          background-image:
            linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        .radial-glow {
          background: radial-gradient(circle at center, rgba(110, 202, 211, 0.18), transparent 45%);
        }

        .section-line {
          background: linear-gradient(90deg, transparent, rgba(203, 183, 154, 0.8), transparent);
          height: 1px;
          width: 100%;
        }

        .glass-card {
          background: rgba(255,255,255,0.84);
          backdrop-filter: blur(14px);
        }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#102B46]/82 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#home" className="flex items-center gap-3 text-[#F3EBDD] no-underline">
            <img
              src="/logo-seminibus.png"
              alt="SEMINIBUS logo"
              className="h-11 w-11 rounded-full object-cover"
            />
            <div>
              <div className="font-brand text-2xl font-semibold leading-none tracking-[0.18em]">SEMINIBUS</div>
              <div className="text-[11px] uppercase tracking-[0.26em] text-[#CBB79A]">Agribusiness - Innovation - Growth</div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-[#F3EBDD]/92 md:flex">
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#services" className="transition hover:text-white">Services</a>
            <a href="#industries" className="transition hover:text-white">Industries</a>
            <a href="#technology" className="transition hover:text-white">Technologies</a>
            <a href="#global" className="transition hover:text-white">Global Reach</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>

          <a
            href="mailto:jorge@seminibus.org?subject=Schedule%20a%20Meeting"
            className="rounded-full border border-[#CBB79A]/70 px-5 py-2 text-sm font-medium text-[#F3EBDD] transition hover:bg-[#F3EBDD] hover:text-[#102B46]"
          >
            Schedule a Meeting
          </a>
        </div>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden bg-[#102B46] text-[#F3EBDD]">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=2200&q=90"
              alt="Premium agriculture landscape"
              className="h-full w-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,43,70,0.45),rgba(16,43,70,0.78))]" />
            <div className="absolute inset-0 grid-overlay" />
            <div className="absolute inset-0 radial-glow" />
          </div>

          <div className="relative mx-auto grid min-h-[92vh] max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex rounded-full border border-[#CBB79A]/50 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#F3EBDD]">
                Global Agribusiness Innovation & AgTech Consulting
              </div>
              <h1 className="font-display text-6xl font-semibold leading-[0.94] tracking-tight md:text-7xl lg:text-8xl">
                Connecting Innovation with Agriculture
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#F3EBDD]/92 md:text-xl">
                Fostering innovative agricultural technologies across Latin America and international markets.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full bg-[#F3EBDD] px-7 py-3.5 text-sm font-semibold text-[#102B46] transition hover:bg-white"
                >
                  Explore Solutions
                </a>
                <a
                  href="mailto:jorge@seminibus.org?subject=Let's%20Talk%20About%20SEMINIBUS"
                  className="inline-flex items-center justify-center rounded-full border border-[#CBB79A]/80 px-7 py-3.5 text-sm font-semibold text-[#F3EBDD] transition hover:bg-white/10"
                >
                  Let's Talk
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-3 text-sm text-[#F3EBDD]/85">
                {['Latin America', 'International Expansion', 'AgTech Commercialization'].map((item) => (
                  <span key={item} className="rounded-full border border-white/15 bg-white/10 px-4 py-2">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="glass-card relative mx-auto max-w-xl rounded-[2rem] border border-white/20 p-8 shadow-2xl shadow-black/20">
                <div className="mb-6 relative">
  <img
    src="/logo-seminibus.png"
    alt="SEMINIBUS logo"
    className="absolute right-0 top-0 h-16 w-16 rounded-full object-cover"
  />
  <div>
    <div className="text-sm font-bold uppercase tracking-[0.22em] text-[#102B46]">Strategic Positioning</div>
    <div className="mt-2 font-display text-4xl font-semibold text-[#102B46]">Bridge to Growth</div>
  </div>
</div>

                <div className="space-y-4 text-sm leading-7 text-[#173854]">
                  <div className="rounded-2xl border border-[#CBB79A]/25 bg-white/80 p-4 font-medium">
                    SEMINIBUS connects technology companies, agribusiness distributors, growers, researchers and investors.
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {['Market Validation', 'Commercialization', 'Strategic Partnerships', 'International Expansion'].map((item) => (
                      <div key={item} className="rounded-2xl border border-[#102B46]/10 bg-[#F7F5EF] p-4 font-semibold text-[#102B46]">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
  <div className="space-y-10">
    <div className="max-w-4xl">
      <div className="text-base font-bold uppercase tracking-[0.24em] text-[#1E5A43]">About Seminibus</div>
      <h2 className="mt-4 font-display text-5xl font-semibold leading-tight text-[#102B46] md:text-6xl">
        A Strategic Bridge for Agricultural Innovation
      </h2>
      <p className="mt-6 text-lg leading-8 text-[#49525A]">
        SEMINIBUS helps agricultural technology companies and agribusiness leaders discover, evaluate, commercialize and scale high-impact innovations across Latin America and international markets.
      </p>
      <p className="mt-5 text-lg leading-8 text-[#49525A]">
        More than consulting, SEMINIBUS creates commercial momentum through market intelligence, strategic partnerships, business development and practical go-to-market execution.
      </p>
    </div>
    <div className="overflow-hidden rounded-[2rem] shadow-[0_20px_50px_rgba(16,43,70,0.08)]">
      <img
  src="/about-agriculture.png"
  alt="Agricultural innovation"
  className="h-[320px] w-full object-cover"
/>
    </div>

    <div className="rounded-[2rem] bg-white p-8 shadow-[0_30px_80px_rgba(16,43,70,0.08)]">
      <div className="text-base font-bold uppercase tracking-[0.24em] text-[#102B46]">Ecosystem</div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          'Technology Companies',
          'Agribusiness Distributors',
          'Growers',
          'Researchers',
          'Investors',
          'Commercial Partners',
        ].map((item) => (
          <div key={item} className="rounded-2xl border border-[#102B46]/8 bg-[#F7F5EF] p-5 text-[#102B46]">
            <div className="text-sm font-semibold">{item}</div>
          </div>
        ))}
      </div>
      <div className="my-8 section-line" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {['Market Access', 'Validation', 'Commercial Success', 'Cross-Border Growth'].map((item) => (
          <div key={item} className="rounded-2xl bg-[#102B46] p-5 text-sm font-semibold text-[#F3EBDD]">
            {item}
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

        <section id="services" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <div className="text-sm font-bold uppercase tracking-[0.22em] text-[#1E5A43]">Our Services</div>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-tight text-[#102B46] md:text-6xl">
                Services Designed for Commercial Growth
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#49525A]">
                From market entry to sales acceleration, every service is built to help agricultural innovation gain traction, trust and scale.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="group rounded-[1.75rem] border border-[#102B46]/8 bg-[#F7F5EF] p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(16,43,70,0.08)]"
                >
                  <div className="mb-5 h-1.5 w-12 rounded-full bg-[#6ECAD3] transition duration-300 group-hover:w-20" />
                  <h3 className="text-xl font-semibold text-[#102B46]">{service.title}</h3>
                  <p className="mt-4 text-base leading-7 text-[#55606B]">{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="industries" className="py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <div className="text-sm font-bold uppercase tracking-[0.22em] text-[#1E5A43]">Industries</div>
                <h2 className="mt-4 font-display text-5xl font-semibold leading-tight text-[#102B46] md:text-6xl">
                  Where We Create Value
                </h2>
              </div>
              <p className="text-lg leading-8 text-[#49525A]">
                Building a bridge between farm needs and innovative solutions, considering each stage of the value chain.
              </p>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {industries.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-[#102B46]/8 bg-white px-6 py-8 text-center text-base font-semibold text-[#102B46] shadow-[0_10px_30px_rgba(16,43,70,0.04)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="technology" className="bg-[#102B46] py-24 text-[#F3EBDD]">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <div className="text-sm font-bold uppercase tracking-[0.22em] text-[#6ECAD3]">Featured Technologies</div>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-tight md:text-6xl">
                Innovation Areas We Help Scale
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#F3EBDD]/84">
                Technologies selected for relevance, adoption potential and commercial scalability across modern agriculture.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {technologies.map((item, index) => (
                <article
                  key={item}
                  className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-8"
                >
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[#6ECAD3]/10 blur-2xl" />
                  <div className="text-sm uppercase tracking-[0.22em] text-[#CBB79A]">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold">{item}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="global" className="py-24">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-10">
            <div>
              <div className="text-sm font-bold uppercase tracking-[0.22em] text-[#1E5A43]">Global Reach</div>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-tight text-[#102B46] md:text-6xl">
                Built for Cross-Border Growth
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#49525A]">
                SEMINIBUS connects agricultural innovation across Europe, Latam, North America and Oceania.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {regions.map((region) => (
                  <span key={region} className="rounded-full border border-[#102B46]/10 bg-white px-4 py-2 text-sm font-medium text-[#102B46] shadow-sm">
                    {region}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] bg-[#102B46] p-8 text-[#F3EBDD] shadow-[0_35px_80px_rgba(16,43,70,0.18)]">
              <div className="absolute inset-0 grid-overlay opacity-40" />
              <div className="relative">
                <div className="text-sm font-bold uppercase tracking-[0.22em] text-[#6ECAD3]">Global Reach</div>
                <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5">
                  <img
                    src="/global-reach-map.png"
                    alt="SEMINIBUS global reach map"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <div className="text-sm font-bold uppercase tracking-[0.22em] text-[#1E5A43]">Why Seminibus</div>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-tight text-[#102B46] md:text-6xl">
                Why Companies Trust SEMINIBUS
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#49525A]">
                Deep sector expertise, international perspective and close collaboration with multidisciplinary teams.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {trustPoints.map((point) => (
                <div key={point} className="rounded-[1.5rem] border border-[#102B46]/8 bg-[#F7F5EF] p-6">
                  <div className="mb-4 h-10 w-10 rounded-full bg-[#102B46]" />
                  <h3 className="text-lg font-semibold text-[#102B46]">{point}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="rounded-[2rem] border border-[#102B46]/8 bg-white p-10 shadow-[0_30px_60px_rgba(16,43,70,0.08)]">
              <div className="text-sm font-bold uppercase tracking-[0.22em] text-[#1E5A43]">Success Stories</div>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-tight text-[#102B46] md:text-6xl">
                Success Stories
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#49525A]">
                Illustrative examples of the types of innovative companies SEMINIBUS can support across international markets.
              </p>
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {successStories.map((item) => (
                  <div key={item} className="rounded-[1.5rem] bg-[#102B46] p-6 text-[#F3EBDD]">
                    <div className="text-2xl font-semibold leading-snug">{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden bg-[#102B46] py-24 text-[#F3EBDD]">
          <div className="absolute inset-0">
            <img
              src="/cta-agriculture.png"
  alt="Future of agriculture"
  className="h-full w-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,43,70,0.52),rgba(16,43,70,0.82))]" />
          </div>
          <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
            <div className="text-sm font-bold uppercase tracking-[0.22em] text-[#6ECAD3]">Call to Action</div>
            <h2 className="mt-4 font-display text-5xl font-semibold leading-tight md:text-7xl">
              Let's Build the Future of Agriculture Together.
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#F3EBDD]/86">
              Strategic insight, international vision and commercial execution for agricultural innovation built to scale.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:jorge@seminibus.org?subject=Schedule%20a%20Meeting"
                className="inline-flex items-center justify-center rounded-full bg-[#F3EBDD] px-8 py-4 text-sm font-semibold text-[#102B46] transition hover:bg-white"
              >
                Schedule a Meeting
              </a>
              <a
                href="mailto:jorge@seminibus.org"
                className="inline-flex items-center justify-center rounded-full border border-[#F3EBDD]/40 px-8 py-4 text-sm font-semibold text-[#F3EBDD] transition hover:bg-white/10"
              >
                Contact
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#102B46]/8 bg-[#F7F5EF]">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>
            <img
              src="/logo-seminibus.png"
              alt="SEMINIBUS logo"
              className="mb-3 h-12 w-12 rounded-full object-cover"
            />
            <div className="font-brand text-3xl font-semibold tracking-[0.18em] text-[#102B46]">SEMINIBUS</div>
            <div className="mt-2 text-sm text-[#5A646D]">Agribusiness Innovation & AgTech Consulting</div>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-[#102B46]">
            <a
              href="https://www.linkedin.com/company/128003899/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#1E5A43]"
            >
              LinkedIn
            </a>
            <a href="mailto:jorge@seminibus.org" className="hover:text-[#1E5A43]">
              Email
            </a>
            <a href="#contact" className="hover:text-[#1E5A43]">
              Contact
            </a>
          </div>
        </div>
        <div className="border-t border-[#102B46]/8 px-6 py-4 text-center text-sm text-[#6B737A] lg:px-10">
          © SEMINIBUS. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
