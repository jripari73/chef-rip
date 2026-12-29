import { ArrowUpRight, Leaf } from 'lucide-react'

export function Ingredients() {
  return (
    <main id="main">
      <section className="ingredients-hero">
        <div className="ingredients-hero-inner section-wrap">
          <div className="ingredients-hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> FRESH BY NATURE</p>
            <h1>Good food starts with <em>fresh ingredients.</em></h1>
            <p>From Italian favorites to American classics, every meal starts with fresh ingredients and the care they deserve.</p>
            <a className="underlined-link" href="/#contact">Let's make something together <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="ingredients-hero-photo">
            <img src="/ingredient-photos/vegetables.jpg" alt="A basket of red and green peppers" width="1280" height="854" />
            <span>FRESH INGREDIENTS, THOUGHTFULLY PREPARED</span>
          </div>
        </div>
      </section>

      <section className="ingredients-section section-wrap">
        <div className="section-label"><span>THE INGREDIENTS</span><Leaf size={17} aria-hidden="true" /></div>
        <div className="ingredients-intro">
          <div><p className="eyebrow">SIMPLY GOOD FOOD</p><h2>Freshness in <em>every bite.</em></h2></div>
          <p>Vibrant vegetables, fresh meats, and fish bring flavor to the table. Simple ingredients, prepared with care, make a meal worth sharing.</p>
        </div>
        <div className="ingredients-grid">
          <article>
            <img src="/ingredient-photos/meat.jpg" alt="Sliced roast beef served with greens" width="615" height="412" loading="lazy" />
            <p className="eyebrow">FROM THE KITCHEN</p>
            <h3>Meats, made with care.</h3>
            <p>From steak to chicken and pork chops, fresh ingredients are at the heart of every preparation.</p>
          </article>
          <article>
            <img src="/ingredient-photos/fish.jpg" alt="Fresh fish and salmon displayed on ice" width="1280" height="960" loading="lazy" />
            <p className="eyebrow">FROM THE SEA</p>
            <h3>Fresh fish, simply prepared.</h3>
            <p>Fresh fish brings another taste of the coast to the table, with flavors that let the ingredients shine.</p>
          </article>
        </div>
        <p className="photo-credits">
          Stock photos: <a href="https://commons.wikimedia.org/wiki/File:A_woven_basket_filled_with_an_assortment_of_colorful_vegetables.jpg">vegetables by Shixart1985</a> (<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>, resized and cropped);
          {' '}<a href="https://commons.wikimedia.org/wiki/File:A-chunk-of-beef-2.jpg">meat by Kondo Yukihiro</a> (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>);
          {' '}<a href="https://commons.wikimedia.org/wiki/File:2007_December_24,_fish_sold_in_Thouars,_France_2.jpg">fish by Syced</a> (<a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>, resized and cropped).
        </p>
      </section>
    </main>
  )
}
