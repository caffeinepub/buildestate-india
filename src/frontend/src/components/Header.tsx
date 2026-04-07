import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { getWhatsAppLink } from "@/data";
import { Link, useRouter } from "@tanstack/react-router";
import { Menu, Phone, Shield, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close sheet on navigation
  useEffect(() => {
    const unsub = router.subscribe("onLoad", () => setOpen(false));
    return unsub;
  }, [router]);

  const waHref = getWhatsAppLink(
    "Hello! I'd like to enquire about your properties.",
  );

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-card border-b transition-smooth ${
        scrolled ? "shadow-elevated border-border/80" : "border-transparent"
      }`}
    >
      {/* Top bar */}
      <div className="hidden lg:flex items-center justify-between bg-primary text-primary-foreground px-6 py-1.5 text-xs">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Shield size={10} />
            RERA Registered Consultant
          </span>
          <span>25 Years of Excellence</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="tel:+919876543210"
            className="flex items-center gap-1.5 hover:opacity-80 transition-smooth"
          >
            <Phone size={10} />
            +91 98765 43210
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:opacity-80 transition-smooth"
          >
            <SiWhatsapp size={11} />
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2"
          data-ocid="header-logo"
        >
          <div className="w-8 h-8 bg-accent flex items-center justify-center">
            <span className="text-accent-foreground font-bold text-sm font-display">
              BE
            </span>
          </div>
          <span className="font-display text-xl font-bold text-primary leading-none">
            BuildEstate
            <span className="text-accent italic"> India</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-muted-foreground hover:text-accent transition-smooth relative group"
              activeProps={{ className: "text-accent" }}
              data-ocid={`nav-${link.label.toLowerCase().replace(" ", "-")}`}
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="header-whatsapp"
            className="btn-whatsapp text-xs px-4 py-2"
          >
            <SiWhatsapp size={14} />
            WhatsApp
          </a>
        </div>

        {/* Mobile menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open navigation menu"
              data-ocid="mobile-menu-trigger"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 bg-card">
            <div className="flex flex-col h-full pt-4">
              <div className="mb-6 px-2">
                <span className="font-display text-xl font-bold text-primary">
                  BuildEstate
                  <span className="text-accent italic"> India</span>
                </span>
              </div>

              <nav className="flex flex-col gap-1 flex-1">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.to}>
                    <Link
                      to={link.to}
                      className="px-3 py-3 text-base font-medium text-foreground hover:bg-muted hover:text-accent rounded-lg transition-smooth"
                      activeProps={{ className: "bg-muted text-accent" }}
                      data-ocid={`mobile-nav-${link.label.toLowerCase().replace(" ", "-")}`}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              <div className="border-t border-border/60 pt-4 space-y-3 pb-4">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-accent transition-smooth"
                >
                  <Phone size={14} />
                  +91 98765 43210
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="mobile-whatsapp"
                  className="btn-whatsapp w-full justify-center text-sm py-3"
                >
                  <SiWhatsapp size={16} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
