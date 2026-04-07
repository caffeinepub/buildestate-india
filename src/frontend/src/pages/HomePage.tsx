import { Layout } from "@/components/Layout";
import { ProjectCard } from "@/components/ProjectCard";
import { StarRating } from "@/components/StarRating";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getWhatsAppLink, projects, testimonials } from "@/data";
import { useSEO } from "@/hooks/useSEO";
import { Link } from "@tanstack/react-router";
import {
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SiWhatsapp } from "react-icons/si";

// ----- Data -----
const featuredProjects = projects.filter((p) => p.featured);

const whyChooseUs = [
  {
    icon: Award,
    title: "Trusted Builder",
    subtitle: "25+ Years of Legacy",
    desc: "Three generations of trust built on promises kept. Every project we deliver is a testament to our unwavering commitment to quality.",
  },
  {
    icon: ShieldCheck,
    title: "RERA Compliant",
    subtitle: "100% Transparency",
    desc: "All our projects are RERA registered. We maintain full transparency in legal documentation, payment schedules, and possession timelines.",
  },
  {
    icon: MapPin,
    title: "Prime Locations",
    subtitle: "8 Cities Across India",
    desc: "Strategically located projects in Mumbai, Bangalore, Gurugram, Pune, Hyderabad, Chennai, Kolkata, and Ahmedabad.",
  },
  {
    icon: Star,
    title: "Excellent Amenities",
    subtitle: "World-Class Living",
    desc: "From infinity pools and smart home automation to co-working spaces — every amenity is thoughtfully curated for modern families.",
  },
];

const stats = [
  { value: 42, suffix: "+", label: "Projects Completed" },
  { value: 25, suffix: "+", label: "Years in Business" },
  { value: 8500, suffix: "+", label: "Happy Families" },
  { value: 8, suffix: "", label: "Cities" },
];

// ----- Animated Counter -----
function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

// ----- Enquiry Form -----
function EnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [projectId, setProjectId] = useState("");

  const selectedProject = projects.find((p) => String(p.id) === projectId);

  const handleWhatsApp = () => {
    const msg = [
      "Hi! I'd like to enquire about a property at BuildEstate India.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `City of Interest: ${city}`,
      selectedProject
        ? `Interested Project: ${selectedProject.name} (${selectedProject.city})`
        : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(getWhatsAppLink(msg), "_blank", "noopener,noreferrer");
  };

  const isValid = name.trim() && phone.trim() && city.trim();

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="enq-name" className="text-sm font-medium">
            Your Name
          </Label>
          <Input
            id="enq-name"
            placeholder="Rajesh Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-background border-border/60"
            data-ocid="enq-name-input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="enq-phone" className="text-sm font-medium">
            Phone Number
          </Label>
          <Input
            id="enq-phone"
            placeholder="+91 98765 43210"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="bg-background border-border/60"
            data-ocid="enq-phone-input"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="enq-city" className="text-sm font-medium">
          City of Interest
        </Label>
        <Input
          id="enq-city"
          placeholder="Mumbai, Bangalore, Pune…"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="bg-background border-border/60"
          data-ocid="enq-city-input"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="enq-project" className="text-sm font-medium">
          Select Project (Optional)
        </Label>
        <select
          id="enq-project"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-border/60 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring rounded-md"
          data-ocid="enq-project-select"
        >
          <option value="">— Any Project —</option>
          {projects.map((p) => (
            <option key={p.id} value={String(p.id)}>
              {p.name} — {p.city}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="button"
          onClick={handleWhatsApp}
          disabled={!isValid}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold text-sm transition-smooth hover:shadow-elevated hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:pointer-events-none rounded-sm"
          data-ocid="enq-submit-whatsapp"
        >
          <SiWhatsapp size={18} />
          Send via WhatsApp
        </button>
        <a
          href="tel:+919876543210"
          className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-border text-foreground font-semibold text-sm transition-smooth hover:border-accent hover:text-accent rounded-sm"
          data-ocid="enq-call-btn"
        >
          <Phone size={16} />
          Call Us
        </a>
      </div>
      {!isValid && (
        <p className="text-xs text-muted-foreground">
          * Please fill in name, phone and city to enable WhatsApp.
        </p>
      )}
    </div>
  );
}

// ----- Main Page -----
export default function HomePage() {
  useSEO({
    title: "BuildEstate India | Trusted Real Estate Developer",
    description:
      "BuildEstate India offers premium residential and commercial projects across 8 cities. 42+ projects, 8500+ happy families.",
  });

  const scrollToFeatured = () => {
    document
      .getElementById("featured-projects")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Layout>
      {/* ============ HERO ============ */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://picsum.photos/seed/hero/1600/900"
            alt="BuildEstate India luxury development"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
          <div className="max-w-2xl">
            {/* Since badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 border border-white/30 text-white/90 text-xs font-semibold tracking-widest uppercase backdrop-blur-sm bg-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Trusted Since 1999 · RERA Registered
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.05] mb-6"
            >
              Building Dreams,
              <br />
              <span className="italic">Creating Homes</span>
              <br />
              <span className="text-3xl sm:text-4xl lg:text-5xl text-white/70 font-normal">
                Since 1999
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-white/80 text-lg sm:text-xl leading-relaxed mb-10 max-w-lg"
            >
              Premium residential &amp; commercial projects across 8 Indian
              cities. Trusted by 8,500+ families. Every project RERA registered.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                onClick={scrollToFeatured}
                className="px-8 py-4 text-base font-semibold bg-accent text-accent-foreground hover:shadow-elevated hover:scale-[1.02] transition-smooth rounded-sm h-auto"
                data-ocid="hero-explore-cta"
              >
                <Building2 size={18} className="mr-2" />
                Explore Projects
              </Button>
              <WhatsAppButton
                message="Hi BuildEstate India! I found you on your website and I'd like to know more about your residential projects. Please share details."
                label="WhatsApp Us"
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-foreground rounded-sm"
                data-ocid="hero-whatsapp-cta"
              />
            </motion.div>

            {/* Quick stats strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-14 grid grid-cols-3 gap-6 max-w-sm"
            >
              {[
                { n: "42+", l: "Projects" },
                { n: "8500+", l: "Families" },
                { n: "8", l: "Cities" },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <div className="text-2xl font-display font-bold text-white">
                    {s.n}
                  </div>
                  <div className="text-xs text-white/60 mt-0.5">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          type="button"
          onClick={scrollToFeatured}
          aria-label="Scroll to featured projects"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-smooth animate-bounce"
          data-ocid="hero-scroll-down"
        >
          <ChevronDown size={32} />
        </button>
      </section>

      {/* ============ STATS BANNER ============ */}
      <section id="stats" className="bg-primary py-14">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="space-y-1"
                data-ocid={`stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="text-4xl font-display font-bold text-primary-foreground">
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <div className="text-sm font-medium text-primary-foreground/70 tracking-wide uppercase">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURED PROJECTS ============ */}
      <section
        id="featured-projects"
        className="bg-background py-20"
        data-ocid="featured-section"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <Badge
              variant="outline"
              className="mb-4 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase border-accent/40 text-accent"
            >
              Flagship Developments
            </Badge>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-foreground mb-4">
              Our Flagship Projects
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Handpicked developments that define excellence in architecture,
              amenities, and location across India's top cities.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <ProjectCard project={project} featured />
              </motion.div>
            ))}
          </div>

          {/* All Projects CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-10 py-4 border-2 border-foreground text-foreground font-semibold text-sm tracking-wide hover:bg-foreground hover:text-background transition-smooth"
              data-ocid="all-projects-cta"
            >
              <Building2 size={18} />
              View All 8 Projects
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section
        id="why-choose-us"
        className="bg-muted/30 py-20"
        data-ocid="why-choose-section"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <Badge
              variant="outline"
              className="mb-4 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase border-accent/40 text-accent"
            >
              Our Strengths
            </Badge>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-foreground mb-4">
              Why Choose BuildEstate India?
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              For over two decades, we've stood behind every brick we've laid
              and every family we've served.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="p-6 h-full bg-card border-border/40 shadow-card hover:shadow-elevated transition-smooth hover:-translate-y-1 group">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-smooth">
                      <Icon size={22} className="text-accent" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-3">
                      {item.subtitle}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* RERA & Trust Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 flex flex-wrap justify-center items-center gap-6"
          >
            {[
              "MahaRERA Registered",
              "RERA Haryana Approved",
              "Karnataka RERA",
              "West Bengal HIRA",
              "Telangana RERA",
            ].map((label) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 bg-card border border-border/40 shadow-card text-xs font-medium text-muted-foreground"
              >
                <CheckCircle2 size={14} className="text-green-600 shrink-0" />
                {label}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section
        id="testimonials"
        className="bg-background py-20"
        data-ocid="testimonials-section"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <Badge
              variant="outline"
              className="mb-4 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase border-accent/40 text-accent"
            >
              Client Stories
            </Badge>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-foreground mb-4">
              What Our Homeowners Say
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Real stories from real families who found their dream homes
              through BuildEstate India.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card
                  className="p-6 h-full bg-card border-border/40 shadow-card flex flex-col"
                  data-ocid={`testimonial-${t.id}`}
                >
                  <StarRating rating={t.rating} size={16} className="mb-4" />
                  <blockquote className="text-sm text-muted-foreground leading-relaxed flex-1 italic mb-5">
                    &ldquo;{t.comment}&rdquo;
                  </blockquote>
                  <div className="border-t border-border/40 pt-4">
                    <div className="font-semibold text-foreground text-sm">
                      {t.name}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                      <MapPin size={11} className="shrink-0" />
                      {t.location} · {t.project}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ENQUIRY FORM ============ */}
      <section
        id="enquiry"
        className="bg-muted/30 py-20"
        data-ocid="enquiry-section"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            {/* Left: info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge
                variant="outline"
                className="mb-4 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase border-accent/40 text-accent"
              >
                Contact Us
              </Badge>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-foreground mb-5 leading-tight">
                Get in Touch
                <br />
                <span className="italic text-accent">with Our Team</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Have questions about a project? Our expert advisors are ready to
                guide you — from site visits to registration. Fill the form and
                we'll respond on WhatsApp within minutes.
              </p>

              {/* Contact details */}
              <div className="space-y-4">
                {[
                  {
                    icon: Phone,
                    label: "Call Us Directly",
                    value: "+91 98765 43210",
                    href: "tel:+919876543210",
                  },
                  {
                    icon: SiWhatsapp,
                    label: "WhatsApp Support",
                    value: "Chat on WhatsApp",
                    href: "https://wa.me/919876543210",
                  },
                  {
                    icon: MapPin,
                    label: "Corporate Office",
                    value:
                      "BuildEstate House, Bandra Kurla Complex, Mumbai 400 051",
                    href: undefined as string | undefined,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  const inner = (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={18} className="text-accent" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
                          {item.label}
                        </div>
                        <div className="font-semibold text-foreground text-sm mt-0.5">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  );
                  if (item.href) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={
                          item.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel="noopener noreferrer"
                        className="block hover:opacity-80 transition-smooth"
                      >
                        {inner}
                      </a>
                    );
                  }
                  return <div key={item.label}>{inner}</div>;
                })}
              </div>

              {/* Trust badges */}
              <div className="mt-10 flex flex-wrap gap-3">
                {[
                  { icon: Users, label: "8500+ Families" },
                  { icon: ShieldCheck, label: "RERA Registered" },
                  { icon: Award, label: "25+ Years" },
                ].map((b) => {
                  const BIcon = b.icon;
                  return (
                    <div
                      key={b.label}
                      className="flex items-center gap-2 px-3 py-2 bg-card border border-border/40 text-xs font-medium text-muted-foreground"
                    >
                      <BIcon size={13} className="text-accent" />
                      {b.label}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Right: form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-card border-border/40 shadow-elevated">
                <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                  Send an Enquiry
                </h3>
                <EnquiryForm />
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA BANNER ============ */}
      <section className="cta-gradient py-16" data-ocid="final-cta-section">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-4">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
              Browse all 8 projects across India or connect with our team on
              WhatsApp — we respond in minutes.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-foreground font-semibold text-sm hover:shadow-elevated hover:scale-[1.02] transition-smooth"
                data-ocid="final-all-projects-cta"
              >
                <Building2 size={18} />
                View All Projects
              </Link>
              <WhatsAppButton
                message="Hi BuildEstate India! I'd like to schedule a site visit for one of your projects. Please share available slots."
                label="Book a Site Visit"
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-foreground"
                data-ocid="final-whatsapp-cta"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
