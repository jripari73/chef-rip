import { useEffect, useState } from "react";
import { Link, Outlet } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { Button } from "@/components/ui/button";

const navigation = [
  { to: "/portfolio", label: "Portfolio" },
  { to: "/ingredients", label: "Ingredients" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
] as const;

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 800px)");
    function handleChange(event: MediaQueryListEvent) {
      if (!event.matches) setMenuOpen(false);
    }
    mobile.addEventListener("change", handleChange);
    return () => mobile.removeEventListener("change", handleChange);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header id="top" className="site-header">
        <div className="header-inner">
          <a className="brand" href="/#top" aria-label="Chef Rips home">
            <span className="brand-mark">
              cr<span>.</span>
            </span>
            <span className="brand-name">
              CHEF RIPS<small>ITALIAN-INSPIRED COOKING</small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to}>{item.label}</Link>
            ))}
          </nav>
          <Button asChild variant="outline" className="header-contact">
            <Link to="/contact">
              Let's connect <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <button type="button" className="menu-trigger" aria-label="Open menu">
                <Menu size={24} aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="menu-overlay" />
              <Dialog.Content className="menu-sheet" aria-describedby={undefined}>
                <div className="menu-sheet-header">
                  <Dialog.Title className="menu-title">Menu</Dialog.Title>
                  <Dialog.Close asChild>
                    <button type="button" className="menu-close" aria-label="Close menu">
                      <X size={24} aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>
                <nav className="menu-nav" aria-label="Mobile navigation">
                  {navigation.map((item) => (
                    <Dialog.Close asChild key={item.to}>
                      <Link to={item.to}>{item.label}<ArrowUpRight size={18} aria-hidden="true" /></Link>
                    </Dialog.Close>
                  ))}
                  <Dialog.Close asChild>
                    <Link to="/contact">Let's connect <ArrowUpRight size={18} aria-hidden="true" /></Link>
                  </Dialog.Close>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </header>
      <Outlet />
      <footer>
        <div className="section-wrap footer-inner">
          <a className="footer-brand" href="/#top">
            chef rips<span>.</span>
          </a>
          <p>ITALIAN-INSPIRED. MADE TO SHARE.</p>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}
