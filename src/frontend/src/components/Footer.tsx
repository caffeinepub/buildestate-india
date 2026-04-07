import { Separator } from "@/components/ui/separator";
import { getWhatsAppLink } from "@/data";
import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Shield } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const cities = [
  "Mumbai",
  "Bangalore",
  "Pune",
  "Gurugram",
  "Hyderabad",
  "Kolkata",
];

export function Footer() {
  const year = new Date().getFullYear();
  const waHref = getWhatsAppLink(
    "Hello BuildEstate India! I'd like to know more about your projects.",
  );

  return (
    <footer className="bg-card border-t border-border/60">
      <div className="container max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-display text-2xl font-bold text-primary">
                BuildEstate
                <span className="text-accent"> India</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              18 years of transforming aspirations into addresses. India's most
              trusted real estate partner for premium residential projects.
            </p>
            <div className="flex items-center gap-2 badge-rera w-fit">
              <Shield size={12} />
              RERA Registered Consultant
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-accent transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wide">
              We Operate In
            </h4>
            <ul className="space-y-2.5">
              {cities.map((city) => (
                <li key={city}>
                  <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <MapPin size={11} className="text-accent shrink-0" />
                    {city}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wide">
              Get in Touch
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+919876543210"
                  className="text-sm text-muted-foreground hover:text-accent transition-smooth flex items-center gap-2"
                >
                  <Phone size={13} className="text-accent shrink-0" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@buildestateIndia.com"
                  className="text-sm text-muted-foreground hover:text-accent transition-smooth flex items-center gap-2"
                >
                  <Mail size={13} className="text-accent shrink-0" />
                  info@buildestateIndia.com
                </a>
              </li>
              <li className="text-sm text-muted-foreground flex items-start gap-2">
                <MapPin size={13} className="text-accent shrink-0 mt-0.5" />
                <span>
                  Office 12B, Maker Maxity,
                  <br />
                  BKC, Mumbai – 400051
                </span>
              </li>
            </ul>

            {/* WhatsApp CTA */}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer-whatsapp"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-none transition-smooth hover:shadow-elevated hover:scale-[1.03] active:scale-95"
              style={{ backgroundColor: "#25D366" }}
            >
              <SiWhatsapp size={16} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <Separator className="my-8 bg-border/50" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted-foreground">
          <p>
            &copy; {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
          <p>All RERA registrations are for demo purposes only.</p>
        </div>
      </div>
    </footer>
  );
}
