import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Leaf } from 'lucide-react'

export function About() {
  return (
    <main id="main">
      <section className="ingredients-hero">
        <div className="about-hero-inner section-wrap">
          <div className="ingredients-hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> A LITTLE ABOUT CHEF RIPS</p>
            <h1>Good food. <em>Even better company.</em></h1>
            <p>For me, cooking is about bringing people together over food made with care. Pull up a chair, share a plate, and make yourself at home.</p>
            <a className="underlined-link" href="/#contact">Let's make something together <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="ingredients-section section-wrap">
        <div className="section-label"><span>THE CHEF RIPS APPROACH</span><Leaf size={17} aria-hidden="true" /></div>
        <div className="ingredients-intro">
          <div><p className="eyebrow">FRESH FROM THE START</p><h2>Fresh, not frozen.<br /><em>Always worth sharing.</em></h2></div>
          <p>Great meals begin with fresh, not frozen ingredients. From vibrant vegetables to thoughtfully prepared meats, I believe the best flavors come from keeping things fresh and giving each ingredient the care it deserves.</p>
        </div>
        <div className="about-menus">
          <article>
            <p className="eyebrow">A TASTE OF ITALY</p>
            <h3>Italian-inspired favorites.</h3>
            <p>Comforting Italian flavors, generous portions, and dishes made for gathering around the table.</p>
          </article>
          <article>
            <p className="eyebrow">SOMETHING FOR EVERYONE</p>
            <h3>American classics.</h3>
            <p>From steak to chicken and pork chops, familiar favorites bring even more variety to the table.</p>
          </article>
          <article>
            <p className="eyebrow">MORE TO COME</p>
            <h3>The menu keeps growing.</h3>
            <p>There's always something new to look forward to, with more options and ideas on the way.</p>
          </article>
        </div>
        <div className="intro-links">
          <Link className="underlined-link" to="/portfolio">Explore the portfolio <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link className="underlined-link" to="/ingredients">Our fresh ingredients <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  )
}
