import { Link, Outlet } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function SiteLayout() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header id="top" className="site-header">
        <div className="header-inner">
          <a className="brand" href="/#top" aria-label="Chef Rips home"><span className="brand-mark">cr<span>.</span></span><span className="brand-name">CHEF RIPS<small>ITALIAN-INSPIRED COOKING</small></span></a>
          <nav aria-label="Main navigation">
            <a href="/#about">About</a><Link to="/portfolio">Portfolio</Link><Link to="/ingredients">Ingredients</Link><a href="/#services">Services</a>
          </nav>
          <Button asChild variant="outline" className="header-contact"><a href="/#contact">Let's connect <ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
      </header>
      <Outlet />
      <footer><div className="section-wrap footer-inner"><a className="footer-brand" href="/#top">chef rips<span>.</span></a><p>ITALIAN-INSPIRED. MADE TO SHARE.</p><a href="#top">BACK TO TOP ↑</a></div></footer>
    </>
  )
}
