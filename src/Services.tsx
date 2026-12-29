import { sampleMenus } from "@/data/portfolio";

export function Services() {
  const italianMenu = sampleMenus.find((menu) => menu.number === "01");
  if (!italianMenu) {
    throw new Error("The Italian sample menu is missing.");
  }

  return (
    <main id="main" className="services-main">
      <section className="services-page">
        <div className="section-wrap">
          <p className="eyebrow">
            <span className="eyebrow-line" /> A TAVOLA, INSIEME
          </p>
          <h1>
            <span className="text-6xl"> Made for the moment.</span>{" "}
            <em>Made to share.</em>
          </h1>
          <p className="section-description">
            Thoughtful Italian-inspired cooking and American favorites for
            intimate dinners, celebrations, and gatherings around the table.
          </p>

          <div className="services-content">
            <section
              className="services-menus"
              aria-labelledby="sample-menus-title"
            >
              <div className="services-menus-heading -mt-7">
                <div>
                  <p className="eyebrow">A MENU FOR EVERY GATHERING</p>
                  <h2 id="sample-menus-title">A taste of what's possible.</h2>
                </div>
              </div>
              <article className="services-menu-card">
                <div className="services-menu-details">
                  <span className="services-menu-cuisine">
                    {italianMenu.cuisine}
                  </span>
                  <h3>{italianMenu.title}</h3>
                  <ul>
                    {italianMenu.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <figure className="services-photo">
                  <img
                    src="/services-fine-dining.jpg"
                    alt="A dinner menu with wine glasses and flowers"
                    width="1000"
                    height="667"
                    loading="lazy"
                  />
                  <figcaption>
                    <a href="https://unsplash.com/photos/st50FSUGLRw">
                      Stock photo by FrontRowSociety via Unsplash
                    </a>
                  </figcaption>
                </figure>
              </article>
              <div className="services-options">
                {sampleMenus
                  .filter((menu) => menu.number !== italianMenu.number)
                  .map((menu) => (
                    <article className="services-option-card" key={menu.number}>
                      <span className="services-menu-cuisine">{menu.cuisine}</span>
                      <h3>{menu.title}</h3>
                      <ul>
                        {menu.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
