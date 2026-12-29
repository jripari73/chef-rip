import { ContactForm } from "@/components/ContactForm";

export function Contact() {
  return (
    <main id="main" className="contact-page">
      <section className="contact-section">
        <div className="section-wrap">
          <div className="section-label">
            <span>SAY HELLO</span>
            <span>YOUR SEAT IS WAITING</span>
          </div>
          <div className="contact-layout">
            <div>
              <p className="eyebrow">PARLIAMONE</p>
              <h1>
                Have something
                <br />
                <em>in mind?</em>
              </h1>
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
  );
}
