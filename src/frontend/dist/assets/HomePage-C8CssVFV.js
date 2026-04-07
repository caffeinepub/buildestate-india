import { j as jsxRuntimeExports, c as cn, L as Link, t as testimonials, S as SiWhatsapp, r as reactExports, p as projects, g as getWhatsAppLink } from "./index-B0EdjmQM.js";
import { u as useSEO, L as Layout, B as Button, M as MapPin, C as Card, P as Phone } from "./useSEO-C56KedX0.js";
import { P as ProjectCard } from "./ProjectCard-BM2iTEKR.js";
import { S as Star, A as Award } from "./star-D6E5lusI.js";
import { W as WhatsAppButton } from "./WhatsAppButton-DVQV0m_O.js";
import { B as Building2, a as Badge, C as CircleCheck } from "./badge-BTPvktcH.js";
import { C as ChevronDown, L as Label, I as Input } from "./label-BEJ0mf1d.js";
import { m as motion } from "./proxy-D8ZJiGLt.js";
import { S as ShieldCheck } from "./shield-check-DVgsOsZW.js";
import { U as Users } from "./users-D4hV6WZh.js";
const STAR_POSITIONS = ["first", "second", "third", "fourth", "fifth"];
function StarRating({
  rating,
  max = 5,
  size = 16,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("flex items-center gap-0.5", className), children: STAR_POSITIONS.slice(0, max).map((pos, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Star,
    {
      size,
      className: i < rating ? "fill-secondary text-secondary" : "fill-muted text-muted-foreground/30"
    },
    pos
  )) });
}
const featuredProjects = projects.filter((p) => p.featured);
const whyChooseUs = [
  {
    icon: Award,
    title: "Trusted Builder",
    subtitle: "25+ Years of Legacy",
    desc: "Three generations of trust built on promises kept. Every project we deliver is a testament to our unwavering commitment to quality."
  },
  {
    icon: ShieldCheck,
    title: "RERA Compliant",
    subtitle: "100% Transparency",
    desc: "All our projects are RERA registered. We maintain full transparency in legal documentation, payment schedules, and possession timelines."
  },
  {
    icon: MapPin,
    title: "Prime Locations",
    subtitle: "8 Cities Across India",
    desc: "Strategically located projects in Mumbai, Bangalore, Gurugram, Pune, Hyderabad, Chennai, Kolkata, and Ahmedabad."
  },
  {
    icon: Star,
    title: "Excellent Amenities",
    subtitle: "World-Class Living",
    desc: "From infinity pools and smart home automation to co-working spaces — every amenity is thoughtfully curated for modern families."
  }
];
const stats = [
  { value: 42, suffix: "+", label: "Projects Completed" },
  { value: 25, suffix: "+", label: "Years in Business" },
  { value: 8500, suffix: "+", label: "Happy Families" },
  { value: 8, suffix: "", label: "Cities" }
];
function AnimatedCounter({
  target,
  suffix
}) {
  const [count, setCount] = reactExports.useState(0);
  const ref = reactExports.useRef(null);
  const started = reactExports.useRef(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2e3;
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
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { ref, className: "tabular-nums", children: [
    count.toLocaleString("en-IN"),
    suffix
  ] });
}
function EnquiryForm() {
  const [name, setName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [city, setCity] = reactExports.useState("");
  const [projectId, setProjectId] = reactExports.useState("");
  const selectedProject = projects.find((p) => String(p.id) === projectId);
  const handleWhatsApp = () => {
    const msg = [
      "Hi! I'd like to enquire about a property at BuildEstate India.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `City of Interest: ${city}`,
      selectedProject ? `Interested Project: ${selectedProject.name} (${selectedProject.city})` : ""
    ].filter(Boolean).join("\n");
    window.open(getWhatsAppLink(msg), "_blank", "noopener,noreferrer");
  };
  const isValid = name.trim() && phone.trim() && city.trim();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "enq-name", className: "text-sm font-medium", children: "Your Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "enq-name",
            placeholder: "Rajesh Sharma",
            value: name,
            onChange: (e) => setName(e.target.value),
            className: "bg-background border-border/60",
            "data-ocid": "enq-name-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "enq-phone", className: "text-sm font-medium", children: "Phone Number" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "enq-phone",
            placeholder: "+91 98765 43210",
            type: "tel",
            value: phone,
            onChange: (e) => setPhone(e.target.value),
            className: "bg-background border-border/60",
            "data-ocid": "enq-phone-input"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "enq-city", className: "text-sm font-medium", children: "City of Interest" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "enq-city",
          placeholder: "Mumbai, Bangalore, Pune…",
          value: city,
          onChange: (e) => setCity(e.target.value),
          className: "bg-background border-border/60",
          "data-ocid": "enq-city-input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "enq-project", className: "text-sm font-medium", children: "Select Project (Optional)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          id: "enq-project",
          value: projectId,
          onChange: (e) => setProjectId(e.target.value),
          className: "w-full px-3 py-2 text-sm border border-border/60 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring rounded-md",
          "data-ocid": "enq-project-select",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "— Any Project —" }),
            projects.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: String(p.id), children: [
              p.name,
              " — ",
              p.city
            ] }, p.id))
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: handleWhatsApp,
          disabled: !isValid,
          className: "flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold text-sm transition-smooth hover:shadow-elevated hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:pointer-events-none rounded-sm",
          "data-ocid": "enq-submit-whatsapp",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { size: 18 }),
            "Send via WhatsApp"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "a",
        {
          href: "tel:+919876543210",
          className: "flex items-center justify-center gap-2 px-6 py-3 border-2 border-border text-foreground font-semibold text-sm transition-smooth hover:border-accent hover:text-accent rounded-sm",
          "data-ocid": "enq-call-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16 }),
            "Call Us"
          ]
        }
      )
    ] }),
    !isValid && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "* Please fill in name, phone and city to enable WhatsApp." })
  ] });
}
function HomePage() {
  useSEO({
    title: "BuildEstate India | Trusted Real Estate Developer",
    description: "BuildEstate India offers premium residential and commercial projects across 8 cities. 42+ projects, 8500+ happy families."
  });
  const scrollToFeatured = () => {
    var _a;
    (_a = document.getElementById("featured-projects")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        id: "hero",
        className: "relative min-h-screen flex items-center overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: "https://picsum.photos/seed/hero/1600/900",
                alt: "BuildEstate India luxury development",
                className: "w-full h-full object-cover"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6 },
                className: "mb-6",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 px-4 py-2 border border-white/30 text-white/90 text-xs font-semibold tracking-widest uppercase backdrop-blur-sm bg-white/10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-accent animate-pulse" }),
                  "Trusted Since 1999 · RERA Registered"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h1,
              {
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7, delay: 0.15 },
                className: "font-display text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.05] mb-6",
                children: [
                  "Building Dreams,",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "Creating Homes" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl sm:text-4xl lg:text-5xl text-white/70 font-normal", children: "Since 1999" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.3 },
                className: "text-white/80 text-lg sm:text-xl leading-relaxed mb-10 max-w-lg",
                children: "Premium residential & commercial projects across 8 Indian cities. Trusted by 8,500+ families. Every project RERA registered."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.45 },
                className: "flex flex-wrap gap-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "lg",
                      onClick: scrollToFeatured,
                      className: "px-8 py-4 text-base font-semibold bg-accent text-accent-foreground hover:shadow-elevated hover:scale-[1.02] transition-smooth rounded-sm h-auto",
                      "data-ocid": "hero-explore-cta",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 18, className: "mr-2" }),
                        "Explore Projects"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    WhatsAppButton,
                    {
                      message: "Hi BuildEstate India! I found you on your website and I'd like to know more about your residential projects. Please share details.",
                      label: "WhatsApp Us",
                      size: "lg",
                      variant: "outline",
                      className: "border-white text-white hover:bg-white hover:text-foreground rounded-sm",
                      "data-ocid": "hero-whatsapp-cta"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.8, delay: 0.7 },
                className: "mt-14 grid grid-cols-3 gap-6 max-w-sm",
                children: [
                  { n: "42+", l: "Projects" },
                  { n: "8500+", l: "Families" },
                  { n: "8", l: "Cities" }
                ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl font-display font-bold text-white", children: s.n }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-white/60 mt-0.5", children: s.l })
                ] }, s.l))
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: scrollToFeatured,
              "aria-label": "Scroll to featured projects",
              className: "absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-smooth animate-bounce",
              "data-ocid": "hero-scroll-down",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 32 })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "stats", className: "bg-primary py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8 text-center", children: stats.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { delay: i * 0.1 },
        className: "space-y-1",
        "data-ocid": `stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl font-display font-bold text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedCounter, { target: s.value, suffix: s.suffix }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-primary-foreground/70 tracking-wide uppercase", children: s.label })
        ]
      },
      s.label
    )) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "featured-projects",
        className: "bg-background py-20",
        "data-ocid": "featured-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-14",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "mb-4 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase border-accent/40 text-accent",
                    children: "Flagship Developments"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl sm:text-5xl font-semibold text-foreground mb-4", children: "Our Flagship Projects" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg max-w-xl mx-auto", children: "Handpicked developments that define excellence in architecture, amenities, and location across India's top cities." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: featuredProjects.map((project, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.12 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectCard, { project, featured: true })
            },
            project.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "mt-12 text-center",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/projects",
                  className: "inline-flex items-center gap-2 px-10 py-4 border-2 border-foreground text-foreground font-semibold text-sm tracking-wide hover:bg-foreground hover:text-background transition-smooth",
                  "data-ocid": "all-projects-cta",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 18 }),
                    "View All 8 Projects"
                  ]
                }
              )
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "why-choose-us",
        className: "bg-muted/30 py-20",
        "data-ocid": "why-choose-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-14",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "mb-4 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase border-accent/40 text-accent",
                    children: "Our Strengths"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl sm:text-5xl font-semibold text-foreground mb-4", children: "Why Choose BuildEstate India?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg max-w-xl mx-auto", children: "For over two decades, we've stood behind every brick we've laid and every family we've served." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: whyChooseUs.map((item, i) => {
            const Icon = item.icon;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 30 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { delay: i * 0.1 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 h-full bg-card border-border/40 shadow-card hover:shadow-elevated transition-smooth hover:-translate-y-1 group", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22, className: "text-accent" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground mb-1", children: item.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-accent uppercase tracking-wide mb-3", children: item.subtitle }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: item.desc })
                ] })
              },
              item.title
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "mt-12 flex flex-wrap justify-center items-center gap-6",
              children: [
                "MahaRERA Registered",
                "RERA Haryana Approved",
                "Karnataka RERA",
                "West Bengal HIRA",
                "Telangana RERA"
              ].map((label) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-2 px-4 py-2 bg-card border border-border/40 shadow-card text-xs font-medium text-muted-foreground",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 14, className: "text-green-600 shrink-0" }),
                    label
                  ]
                },
                label
              ))
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "testimonials",
        className: "bg-background py-20",
        "data-ocid": "testimonials-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-14",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "mb-4 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase border-accent/40 text-accent",
                    children: "Client Stories"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl sm:text-5xl font-semibold text-foreground mb-4", children: "What Our Homeowners Say" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg max-w-xl mx-auto", children: "Real stories from real families who found their dream homes through BuildEstate India." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: testimonials.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.96 },
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: true },
              transition: { delay: i * 0.1 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Card,
                {
                  className: "p-6 h-full bg-card border-border/40 shadow-card flex flex-col",
                  "data-ocid": `testimonial-${t.id}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: t.rating, size: 16, className: "mb-4" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "text-sm text-muted-foreground leading-relaxed flex-1 italic mb-5", children: [
                      "“",
                      t.comment,
                      "”"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/40 pt-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground text-sm", children: t.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-0.5 flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 11, className: "shrink-0" }),
                        t.location,
                        " · ",
                        t.project
                      ] })
                    ] })
                  ]
                }
              )
            },
            t.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "enquiry",
        className: "bg-muted/30 py-20",
        "data-ocid": "enquiry-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-14 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -30 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "mb-4 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase border-accent/40 text-accent",
                    children: "Contact Us"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-4xl sm:text-5xl font-semibold text-foreground mb-5 leading-tight", children: [
                  "Get in Touch",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-accent", children: "with Our Team" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg leading-relaxed mb-8", children: "Have questions about a project? Our expert advisors are ready to guide you — from site visits to registration. Fill the form and we'll respond on WhatsApp within minutes." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [
                  {
                    icon: Phone,
                    label: "Call Us Directly",
                    value: "+91 98765 43210",
                    href: "tel:+919876543210"
                  },
                  {
                    icon: SiWhatsapp,
                    label: "WhatsApp Support",
                    value: "Chat on WhatsApp",
                    href: "https://wa.me/919876543210"
                  },
                  {
                    icon: MapPin,
                    label: "Corporate Office",
                    value: "BuildEstate House, Bandra Kurla Complex, Mumbai 400 051",
                    href: void 0
                  }
                ].map((item) => {
                  const Icon = item.icon;
                  const inner = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, className: "text-accent" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-wide font-medium", children: item.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground text-sm mt-0.5", children: item.value })
                    ] })
                  ] });
                  if (item.href) {
                    return /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: item.href,
                        target: item.href.startsWith("http") ? "_blank" : void 0,
                        rel: "noopener noreferrer",
                        className: "block hover:opacity-80 transition-smooth",
                        children: inner
                      },
                      item.label
                    );
                  }
                  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: inner }, item.label);
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 flex flex-wrap gap-3", children: [
                  { icon: Users, label: "8500+ Families" },
                  { icon: ShieldCheck, label: "RERA Registered" },
                  { icon: Award, label: "25+ Years" }
                ].map((b) => {
                  const BIcon = b.icon;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-2 px-3 py-2 bg-card border border-border/40 text-xs font-medium text-muted-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(BIcon, { size: 13, className: "text-accent" }),
                        b.label
                      ]
                    },
                    b.label
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, x: 30 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-8 bg-card border-border/40 shadow-elevated", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground mb-6", children: "Send an Enquiry" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(EnquiryForm, {})
              ] })
            }
          )
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "cta-gradient py-16", "data-ocid": "final-cta-section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl font-semibold text-white mb-4", children: "Ready to Find Your Dream Home?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-lg mb-8 max-w-lg mx-auto", children: "Browse all 8 projects across India or connect with our team on WhatsApp — we respond in minutes." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/projects",
                className: "inline-flex items-center gap-2 px-8 py-4 bg-white text-foreground font-semibold text-sm hover:shadow-elevated hover:scale-[1.02] transition-smooth",
                "data-ocid": "final-all-projects-cta",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 18 }),
                  "View All Projects"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              WhatsAppButton,
              {
                message: "Hi BuildEstate India! I'd like to schedule a site visit for one of your projects. Please share available slots.",
                label: "Book a Site Visit",
                size: "lg",
                variant: "outline",
                className: "border-white text-white hover:bg-white hover:text-foreground",
                "data-ocid": "final-whatsapp-cta"
              }
            )
          ] })
        ]
      }
    ) }) })
  ] });
}
export {
  HomePage as default
};
