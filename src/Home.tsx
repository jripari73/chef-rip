import { Link } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChefHat,
  Leaf,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/ContactForm";
import {
  featuredImage,
  featuredImageAlt,
  services,
} from "@/data/portfolio";

const ItalyMap = lazy(() =>
  import("@/components/ItalyMap").then((module) => ({ default: module.ItalyMap })),
);

export function Home() {
  return (
    <>
      <main id="main">
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-line" /> ITALIAN AT HEART
              </p>
              <h1>
                Italian flavors.
                <br />
                <em>Made to share.</em>
                <br />
                Made with heart<span className="period">.</span>
              </h1>
              <p className="hero-description">
                Italian-inspired cooking and American favorites, made with
                seasonal ingredients and meant to bring everyone to the table.
                Benvenuti.
              </p>
              <div className="hero-actions">
                <Button asChild className="primary-button">
                  <Link to="/portfolio">
                    Explore the creations <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Link className="text-link" to="/about">
                  A little about me{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
              {/* <div className="hero-footnote">
                <span className="mini-star">✳</span>
                <span>
                  FRESH, SEASONAL
                  <br />
                  <strong>ALWAYS MEANT TO SHARE</strong>
                </span>
              </div> */}
            </div>
            <div className="hero-art">
              <div className="hero-art-inner">
                <div className="hero-plate">
                  {featuredImage ? (
                    <img
                      src={featuredImage}
                      alt={featuredImageAlt}
                      className="hero-featured-image"
                    />
                  ) : (
                    <>
                      <ChefHat size={42} strokeWidth={0.8} aria-hidden="true" />
                      <span>
                        YOUR FEATURED
                        <br />
                        PHOTO HERE
                      </span>
                    </>
                  )}
                </div>
              </div>
              <div className="hero-badge">
                <Sparkles size={16} aria-hidden="true" />
                <span>
                  CHICKEN
                  <br />
                  <strong>PARMESAN</strong>
                </span>
              </div>
              <span className="hero-art-caption">
                A TASTE OF ITALY, MADE FOR YOUR TABLE
              </span>
            </div>
          </div>
        </section>

        <section className="intro-section section-wrap" id="about">
          <div className="section-label">
            <span>THE STORY</span>
            <Leaf size={17} aria-hidden="true" />
          </div>
          <div className="intro-content">
            <div>
              <p className="eyebrow">BENVENUTI A TAVOLA</p>
              <h2>
                A little Italy,
                <br />
                <em>around the table.</em>
              </h2>
            </div>
            <div className="intro-text">
              <p>
                Chef Rips brings Italian-inspired cooking to the table, along
                with American favorites like steak, chicken, and pork chops.
                Expect fresh ingredients and generous hospitality for every
                gathering.
              </p>
              <p className="muted">
                A personal story is coming soon. This is just the beginning.
              </p>
              <div className="intro-links">
                <Link className="underlined-link" to="/about">
                  More about Chef Rips{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link className="underlined-link" to="/ingredients">
                  Our fresh ingredients{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <a className="underlined-link" href="#contact">
                  Get in touch <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="portfolio-promo" id="creations">
          <div className="section-wrap">
            <div className="section-label">
              <span>THE PORTFOLIO</span>
              <span>MADE TO BE ENJOYED</span>
            </div>
            <div className="portfolio-promo-content">
              <div>
                <p className="eyebrow">DALLA CUCINA</p>
                <h2>
                  A little inspiration
                  <br />
                  <em>for your table.</em>
                </h2>
                <p className="section-description">
                  Explore Italian-inspired dishes and American favorites, made
                  for sharing.
                </p>
              </div>
              <Button asChild className="primary-button">
                <Link to="/portfolio">
                  Explore the portfolio <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <div className="section-wrap">
          <Suspense fallback={<p>Loading Italy map...</p>}>
            <ItalyMap />
          </Suspense>
        </div>

        <section className="services-section section-wrap" id="services">
          <div className="services-panel">
            <div className="section-label">
              <span>WORK TOGETHER</span>
              <span>LET'S MAKE IT SPECIAL</span>
            </div>
            <div className="services-layout">
              <div>
                <p className="eyebrow">A TAVOLA, INSIEME</p>
                <h2>
                  Something worth
                  <br />
                  <em>gathering for.</em>
                </h2>
                <p className="section-description">
                  Italian-inspired menus and American favorites for long
                  lunches, lively celebrations, and evenings around the table.
                </p>
                <Link className="underlined-link" to="/services">
                  Explore services <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <div className="services-summary" aria-label="Services summary">
                {services.map((service) => (
                  <div className="service-summary-row" key={service.number}>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                  </div>
                ))}
                <Link className="underlined-link" to="/services">
                  View all services{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap">
            <div className="section-label">
              <span>SAY HELLO</span>
              <span>YOUR SEAT IS WAITING</span>
            </div>
            <div className="contact-layout">
              <div>
                <p className="eyebrow">PARLIAMONE</p>
                <h2>
                  Have something
                  <br />
                  <em>in mind?</em>
                </h2>
                <p>
                  Planning a celebration or craving Italian or American
                  favorites? Tell me what you're dreaming up, and let's bring
                  everyone to the table.
                </p>
                <div className="contact-signoff">
                  <span className="mini-star">✳</span> EVERY GOOD MEAL STARTS
                  WITH A CONVERSATION.
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
