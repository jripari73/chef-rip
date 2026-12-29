import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/data/portfolio";

export function Services() {
  return (
    <main id="main" className="services-main">
      <section className="services-page">
        <div className="section-wrap">
          <p className="eyebrow">
            <span className="eyebrow-line" /> A TAVOLA, INSIEME
          </p>
          <h1>
            Made for the moment.
            <br />
            <em>Made to share.</em>
          </h1>
          <p className="section-description">
            Thoughtful Italian-inspired cooking and American favorites for
            private meals, family celebrations, and gatherings around the table.
          </p>

          <div className="services-grid">
            {services.map((service) => (
              <article key={service.number}>
                <span>{service.number}</span>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
