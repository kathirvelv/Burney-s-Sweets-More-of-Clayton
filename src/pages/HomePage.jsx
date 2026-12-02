import { Link } from "react-router-dom";
import { ArrowRight, Check, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import HolidayCountdown from "../components/HolidayCountdown";
import {
  BAKERY_INFO,
  CROISSANT_FLAVORS,
  FLAVORS_INTRO,
  HERO_CONTENT,
} from "../data/bakeryData";

export default function HomePage() {
  const scrollToFlavors = () => {
    document.getElementById("flavors")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Section 1: Hero Space */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              <span>{HERO_CONTENT.eyebrow}</span>
            </span>

            <h1>{HERO_CONTENT.headline}</h1>

            <p className="hero-subheadline">{HERO_CONTENT.subheadline}</p>

            <div className="hero-cta-row">
              <button type="button" className="btn btn-primary" onClick={scrollToFlavors}>
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <Link to="/catering" className="btn btn-secondary">
                <span>{HERO_CONTENT.secondaryCta}</span>
              </Link>
            </div>

            <div className="hero-meta-strip">
              <span className="hero-meta-item">
                <MapPin size={15} color="#A23845" aria-hidden="true" />
                <span>{BAKERY_INFO.address}</span>
              </span>
              <a href={BAKERY_INFO.phoneHref} className="hero-meta-item">
                <Phone size={15} color="#A23845" aria-hidden="true" />
                <span>{BAKERY_INFO.phoneDisplay}</span>
              </a>
              <span className="hero-meta-item">
                <Clock size={15} color="#A23845" aria-hidden="true" />
                <span>Tue–Fri 7–5 · Sat 7–4</span>
              </span>
            </div>
          </div>

          <div className="hero-media-wrap">
            <div className="hero-photo-card">
              <img
                src="/images/hero-croissants.jpg"
                alt="Freshly baked stuffed croissants on parchment paper at Burney's Sweets & More of Clayton"
              />
              <div className="hero-floating-badge">
                <div>
                  <div className="hero-floating-title">Baked Fresh Every Morning</div>
                  <div className="hero-floating-sub">
                    Chocolate · Strawberry Cream Cheese · Bavarian Cream · Apple
                  </div>
                </div>
                <span
                  className="eyebrow"
                  style={{
                    background: "rgba(243,210,153,0.16)",
                    color: "#F3D299",
                    borderColor: "rgba(243,210,153,0.35)",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  Clayton, NC
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Holiday Countdown Widget */}
      <HolidayCountdown />

      {/* Section 3: Digital Daily Showcase — Stuffed Croissant Flavors */}
      <section id="flavors" className="flavors-section section-pad">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{FLAVORS_INTRO.eyebrow}</span>
            <h2>{FLAVORS_INTRO.title}</h2>
            <p>{FLAVORS_INTRO.description}</p>
          </div>

          <div className="flavors-grid">
            {CROISSANT_FLAVORS.map((flavor) => (
              <article key={flavor.id} className="flavor-card">
                <div className="flavor-media">
                  <img src={flavor.image} alt={flavor.imageAlt} />
                  <span
                    className="flavor-badge"
                    style={{ backgroundColor: flavor.accent }}
                  >
                    {flavor.badge}
                  </span>
                </div>

                <div className="flavor-body">
                  <h3>{flavor.name}</h3>
                  <p className="flavor-desc">{flavor.description}</p>

                  <ul className="flavor-notes">
                    {flavor.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>

                  <div className="flavor-footer">
                    <span className="flavor-availability">
                      <Check size={15} aria-hidden="true" />
                      <span>Available in today&apos;s case</span>
                    </span>
                    <Link
                      to={`/catering?flavor=${encodeURIComponent(flavor.name)}#pre-order-form`}
                      className="flavor-link-action"
                    >
                      <span>Pre-Order Box</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Smooth Bridge CTA to Page 2 */}
      <section className="home-catering-cta">
        <div className="container">
          <div className="catering-callout-card">
            <div className="catering-callout-copy">
              <span className="eyebrow">Office Mornings &amp; Celebrations</span>
              <h2>Need a Dozen or an Elite Event Pastry Platter?</h2>
              <p>
                Skip last-minute morning errands. Reserve our Morning Routine Office Dozen or Elite
                Celebration Pastry Platter online and let our Clayton bakers handle the rest.
              </p>
              <Link to="/catering" className="btn btn-primary">
                <span>Explore Catering &amp; Pre-Orders</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <div className="catering-callout-image">
              <img
                src="/images/catering-platter.jpg"
                alt="Assorted Burney's stuffed croissants prepared for office catering and celebrations"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
