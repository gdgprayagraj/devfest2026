import SkipLink from '@/components/SkipLink';
import ScrollProgress from '@/components/ScrollProgress';
import SvgSprite from '@/components/SvgSprite';
import SiteHeader from '@/components/SiteHeader';
import MobileMenu from '@/components/MobileMenu';
import SiteFooter from '@/components/SiteFooter';
import ToTop from '@/components/ToTop';
import './speakers.css';
import { CONFIRMED_SPEAKERS, EVENT_LEADERS, KEY_THEMES } from '@/lib/speakers';
import { PREVIOUS_SPEAKERS } from '@/lib/previousSpeakers';
import { registerLinkProps } from '@/lib/registration';
import { GDG_EVENT_URL, SITE_URL, breadcrumbJsonLd } from '@/lib/siteConfig';

export const metadata = {
  title: {
    absolute: 'Speakers — DevFest Prayagraj 2026',
  },
  description:
    'Meet the confirmed Google Developer Experts, engineering leaders, and community facilitators speaking at DevFest Prayagraj 2026 on 19 December at NCZCC.',
  alternates: {
    canonical: '/speakers',
  },
  openGraph: {
    title: 'Speakers — DevFest Prayagraj 2026',
    description:
      'Meet the confirmed speakers and facilitators for DevFest Prayagraj 2026 on 19 December at NCZCC, Civil Lines.',
    type: 'website',
    url: '/speakers',
    images: [
      {
        url: '/assets/img/og.png',
        width: 1200,
        height: 630,
        alt: 'Speakers — DevFest Prayagraj 2026',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Speakers — DevFest Prayagraj 2026',
    description:
      'Meet the confirmed speakers and facilitators for DevFest Prayagraj 2026 on 19 December at NCZCC, Civil Lines.',
    images: ['/assets/img/og.png'],
  },
};

const speakersJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Speakers', path: '/speakers' },
    ]),
    {
      '@type': 'ItemList',
      name: 'DevFest Prayagraj 2026 Speakers',
      itemListElement: CONFIRMED_SPEAKERS.map((sp, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Person',
          name: sp.name,
          jobTitle: sp.role,
          image: `${SITE_URL}${encodeURI(sp.photo)}`,
          ...(sp.linkedin ? { sameAs: [sp.linkedin] } : {}),
        },
      })),
    },
  ],
};

export default function SpeakersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakersJsonLd) }}
      />
      <SkipLink />
      <ScrollProgress />
      <SvgSprite />
      <SiteHeader current="speakers" />
      <MobileMenu />
      <main id="main">
        {/* ================= HERO ================= */}
        <section className="speakers-page-hero">
          <div className="container">
            <a className="back-btn" href="/">
              <svg className="ic" style={{ transform: 'rotate(180deg)' }}>
                <use href="#i-arrow" />
              </svg>{' '}
              Back to Home
            </a>
            <div>
              <span className="speakers-tag mono">
                SATURDAY · 19 DECEMBER 2026 · 10:00 AM – 5:30 PM IST · NCZCC
              </span>
            </div>
            <h1 className="section-title">
              Voices on the <em>Stage.</em>
            </h1>
            <p className="section-intro" style={{ maxWidth: '700px', margin: '0 auto' }}>
              Google Developer Experts, product leaders, and builders converging in Prayagraj for talks on Gemini, Flutter, Firebase, Cloud AI, Android, and Web.
            </p>
            <div className="speakers-themes" aria-label="Event key themes">
              {KEY_THEMES.map((theme) => (
                <span key={theme} className="speakers-theme-chip">
                  {theme}
                </span>
              ))}
            </div>
            <div className="speakers-hero-actions">
              <a className="btn btn--ink magnetic" {...registerLinkProps()}>
                <span>Register for DevFest ’26</span>
                <svg className="ic">
                  <use href="#i-arrow" />
                </svg>
              </a>
              <a className="btn btn--light magnetic" href="/agenda">
                <span>View Programme &amp; Agenda</span>
              </a>
              <a
                className="btn btn--ghost magnetic"
                href={GDG_EVENT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>GDG Event Page</span>
                <svg className="ic">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* ================= CONFIRMED SPEAKERS ================= */}
        <section className="section speakers" id="lineup">
          <div className="container">
            <div className="speaker-wall__head" data-reveal="">
              <div>
                <div className="section-label" style={{ marginBottom: '8px' }}>
                  <span>01</span> Confirmed Line-up
                </div>
                <h3>
                  2026 <em>Speakers.</em>
                </h3>
              </div>
              <span className="speaker-wall__badge">
                {CONFIRMED_SPEAKERS.length} Confirmed Speakers
              </span>
            </div>
            <div className="speaker-roster-grid">
              {CONFIRMED_SPEAKERS.map((sp, idx) => (
                <article
                  key={sp.name}
                  className={`speaker-card speaker-card--${sp.color} tilt`}
                  data-reveal=""
                  style={{ '--d': `${idx * 60}ms` }}
                >
                  <div className="speaker-card__top">
                    <div className="speaker-card__avatar">
                      <img
                        src={sp.photo}
                        alt={sp.name}
                        className="speaker-card__img"
                        width="78"
                        height="78"
                        loading="lazy"
                      />
                    </div>
                    <span className="speaker-card__track">{sp.track}</span>
                  </div>
                  <h4>{sp.name}</h4>
                  <p className="speaker-card__role">
                    {sp.role} · {sp.company}
                  </p>
                  <p className="speaker-card__bio">{sp.bio}</p>
                  <div className="speaker-card__links">
                    <span className="speaker-card__foot" style={{ marginTop: 0 }}>
                      Speaker · DevFest ’26
                    </span>
                    {sp.linkedin ? (
                      <a
                        className="speaker-card__social"
                        href={sp.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${sp.name} on LinkedIn`}
                      >
                        <svg className="ic" style={{ width: '13px', height: '13px' }}>
                          <use href="#i-linkedin" />
                        </svg>
                        <span>LinkedIn</span>
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FACILITATOR & ORGANIZERS ================= */}
        <section className="section previous-speakers" id="facilitators">
          <div className="container">
            <div className="speaker-wall__head" data-reveal="">
              <div>
                <div className="section-label" style={{ marginBottom: '8px' }}>
                  <span>02</span> Host &amp; Organizers
                </div>
                <h3>
                  Facilitators &amp; <em>Hosts.</em>
                </h3>
              </div>
              <a className="speaker-wall__badge" href="/team">
                Meet Full Crew
              </a>
            </div>
            <div className="speakers-leaders-grid">
              {EVENT_LEADERS.map((leader, idx) => (
                <article
                  key={leader.name}
                  className={`speaker-card speaker-card--${leader.color} tilt`}
                  data-reveal=""
                  style={{ '--d': `${idx * 80}ms` }}
                >
                  <div className="speaker-card__top">
                    <div className="speaker-card__avatar">
                      <img
                        src={leader.photo}
                        alt={leader.name}
                        className="speaker-card__img"
                        width="78"
                        height="78"
                        loading="lazy"
                      />
                    </div>
                    <span className="speaker-card__track">{leader.eventRole}</span>
                  </div>
                  <h4>{leader.name}</h4>
                  <p className="speaker-card__role">{leader.role}</p>
                  <p className="speaker-card__bio">{leader.affiliation}</p>
                  <div className="speaker-card__links">
                    <span className="speaker-card__foot" style={{ marginTop: 0 }}>
                      GDG Prayagraj
                    </span>
                    {leader.twitter ? (
                      <a
                        className="speaker-card__social"
                        href={leader.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${leader.name} on X / Twitter`}
                      >
                        <span>@hridyesh__hg</span>
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PREVIOUS SPEAKERS ================= */}
        <section className="section" id="previous-speakers">
          <div className="container">
            <div className="speaker-wall__head" data-reveal="">
              <div>
                <div className="section-label" style={{ marginBottom: '8px' }}>
                  <span>03</span> Past editions
                </div>
                <h3>
                  Previous <em>Speakers.</em>
                </h3>
              </div>
              <span className="speaker-wall__badge">DevFest Alumni</span>
            </div>
            <div className="speaker-wall__grid">
              {PREVIOUS_SPEAKERS.map((sp, idx) => (
                <article
                  key={sp.name}
                  className={`speaker-card speaker-card--${sp.color || 'blue'} tilt`}
                  data-reveal=""
                  style={{ '--d': `${idx * 70}ms` }}
                >
                  <div className="speaker-card__top">
                    <div className="speaker-card__avatar">
                      <img
                        src={sp.photo}
                        alt={sp.name}
                        className="speaker-card__img"
                        width="78"
                        height="78"
                        loading="lazy"
                      />
                    </div>
                    <span className="speaker-card__track">{sp.organization}</span>
                  </div>
                  <h4>{sp.name}</h4>
                  <p className="speaker-card__role">{sp.title}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ToTop />
    </>
  );
}
