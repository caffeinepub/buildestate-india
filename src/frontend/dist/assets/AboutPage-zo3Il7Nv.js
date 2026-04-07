import { j as jsxRuntimeExports, a as companyStats } from "./index-B0EdjmQM.js";
import { c as createLucideIcon, u as useSEO, L as Layout, C as Card, a as CardContent, M as MapPin, S as Shield } from "./useSEO-C56KedX0.js";
import { W as WhatsAppButton } from "./WhatsAppButton-DVQV0m_O.js";
import { a as Badge, B as Building2, C as CircleCheck } from "./badge-BTPvktcH.js";
import { m as motion } from "./proxy-D8ZJiGLt.js";
import { S as Star, A as Award } from "./star-D6E5lusI.js";
import { U as Users } from "./users-D4hV6WZh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
];
const Target = createLucideIcon("target", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
];
const Trophy = createLucideIcon("trophy", __iconNode);
const milestones = [
  {
    year: "1999",
    title: "Founded",
    desc: "BuildEstate India established in Pune with a vision to transform Indian real estate."
  },
  {
    year: "2004",
    title: "First Major Residential Project",
    desc: "Launched 'Heritage Greens' — a 200-unit township in Pune, setting quality benchmarks."
  },
  {
    year: "2008",
    title: "Expanded to Mumbai",
    desc: "Entered Mumbai with premium luxury residences in Bandra and Andheri West."
  },
  {
    year: "2014",
    title: "5,000+ Happy Families",
    desc: "Crossed a landmark milestone — 5,000 families trusted us with their dream homes."
  },
  {
    year: "2019",
    title: "Expanded to Hyderabad",
    desc: "Forayed into Hyderabad's booming IT corridors with modern smart residences."
  },
  {
    year: "2024",
    title: "42+ Projects Completed",
    desc: "Now operating across 8 cities with ₹2,400 Cr+ in completed project value."
  }
];
const leadership = [
  {
    name: "Rajesh Kumar",
    title: "Chairman & Managing Director",
    bio: "With 30+ years in Indian real estate, Rajesh has built BuildEstate from a single project to a pan-India brand. An IIT Bombay alumnus and CREDAI National Executive Committee member.",
    image: "https://picsum.photos/seed/person1/300/300"
  },
  {
    name: "Priya Sharma",
    title: "Chief Executive Officer",
    bio: "Priya brings 20 years of operations leadership from global consulting. She spearheads BuildEstate's customer-first strategy and digital transformation initiatives.",
    image: "https://picsum.photos/seed/person2/300/300"
  },
  {
    name: "Arjun Mehta",
    title: "VP — Projects & Engineering",
    bio: "A structural engineer turned project visionary, Arjun ensures every BuildEstate project meets RERA norms, green building standards, and on-time delivery commitments.",
    image: "https://picsum.photos/seed/person3/300/300"
  }
];
const awards = [
  {
    icon: Trophy,
    title: "Best Builder of the Year 2023",
    body: "Awarded by CREDAI National Summit for excellence in residential construction and customer satisfaction.",
    year: "2023"
  },
  {
    icon: Shield,
    title: "RERA Excellence Award 2022",
    body: "Recognised by Maharashtra RERA for 100% compliance, transparent disclosures, and timely possession records.",
    year: "2022"
  },
  {
    icon: Star,
    title: "Customer Choice Award 2021",
    body: "Voted India's Most Trusted Builder by HomeOwners Association survey across 10 metro cities.",
    year: "2021"
  },
  {
    icon: CircleCheck,
    title: "Green Building Award 2020",
    body: "Honoured by Indian Green Building Council for IGBC Gold-certified projects and eco-conscious construction practices.",
    year: "2020"
  }
];
const stats = [
  {
    label: "Projects Completed",
    value: `${companyStats.projectsCompleted}+`,
    icon: Building2
  },
  {
    label: "Years of Legacy",
    value: `${companyStats.yearsInBusiness}+`,
    icon: Award
  },
  {
    label: "Happy Families",
    value: `${(companyStats.happyFamilies / 1e3).toFixed(1)}K+`,
    icon: Users
  },
  {
    label: "Cities Present",
    value: `${companyStats.citiesPresent}+`,
    icon: MapPin
  }
];
function AboutPage() {
  useSEO({
    title: "About Us | BuildEstate India",
    description: "Learn about BuildEstate India, a trusted real estate developer with 25+ years of experience across 8 cities."
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "https://picsum.photos/seed/about/1200/500",
            alt: "BuildEstate India headquarters",
            className: "w-full h-full object-cover"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/70" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative container max-w-7xl mx-auto px-4 py-24 md:py-32 text-center text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-accent text-accent-foreground border-0 px-4 py-1 text-sm font-semibold", children: "Trusted Since 1999" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-6xl font-bold mb-4 leading-tight", children: "About BuildEstate India" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg md:text-xl opacity-90 max-w-2xl mx-auto", children: "Building Dreams Since 1999 — crafting premium homes across India's finest locations with trust, transparency, and timeless quality." })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground", children: "Mission & Vision" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 max-w-xl mx-auto", children: "Two pillars that guide every brick we lay and every family we serve." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-8", children: [
        {
          icon: Target,
          label: "Our Mission",
          color: "bg-accent/10 text-accent",
          text: "To deliver quality homes on time, every time — with complete RERA transparency, ethical business practices, and after-sales care that lasts a lifetime. We exist to make homeownership accessible, aspiration-worthy, and stress-free for every Indian family."
        },
        {
          icon: Star,
          label: "Our Vision",
          color: "bg-primary/10 text-primary",
          text: "To be India's most trusted real estate brand, recognised for building not just homes but thriving communities. We envision a future where every BuildEstate address is synonymous with security, sustainability, and pride of ownership."
        }
      ].map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: i === 0 ? -24 : 24 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.15 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "h-full shadow-card hover:shadow-elevated transition-smooth border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `inline-flex items-center justify-center w-12 h-12 rounded-full mb-5 ${item.color}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { size: 22 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-bold mb-4 text-foreground", children: item.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: item.text })
          ] }) })
        },
        item.label
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8", children: stats.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { delay: i * 0.1 },
        className: "text-center text-primary-foreground",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-foreground/10 mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { size: 22, className: "text-primary-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl font-bold mb-1", children: s.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm opacity-80", children: s.label })
        ]
      },
      s.label
    )) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 py-16 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-4xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground", children: "Our Journey" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 max-w-xl mx-auto", children: "Two and a half decades of milestones, growth, and gratitude." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-10", children: milestones.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: i % 2 === 0 ? -24 : 24 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.1 },
            className: `relative flex items-start gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-2 border-card z-10 shrink-0 mt-1" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `ml-14 md:ml-0 md:w-[45%] ${i % 2 === 0 ? "md:pr-12" : "md:pl-12"}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "shadow-card hover:shadow-elevated transition-smooth border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-2 bg-accent/10 text-accent border-0 font-bold", children: m.year }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-1", children: m.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: m.desc })
                  ] }) })
                }
              )
            ]
          },
          m.year
        )) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground", children: "Leadership Team" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 max-w-xl mx-auto", children: "Experienced leaders who combine industry depth with a people-first ethos." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-8", children: leadership.map((person, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.15 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "text-center shadow-card hover:shadow-elevated transition-smooth border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: person.image,
                  alt: person.name,
                  className: "w-full h-56 object-cover",
                  "data-ocid": `leader-photo-${i + 1}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground mb-1", children: person.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-sm font-semibold mb-3", children: person.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: person.bio })
            ] })
          ] }) })
        },
        person.name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 py-16 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground", children: "Awards & Recognition" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 max-w-xl mx-auto", children: "Industry recognition that reflects our unwavering commitment to quality." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: awards.map((award, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "h-full shadow-card hover:shadow-elevated transition-smooth border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(award.icon, { size: 22 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "w-fit bg-primary/10 text-primary border-0 text-xs font-bold", children: award.year }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground leading-snug", children: award.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed flex-1", children: award.body })
          ] }) })
        },
        award.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "cta-gradient py-16 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-3xl mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-accent-foreground mb-4", children: "Partner with BuildEstate" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent-foreground/85 text-lg mb-8 max-w-xl mx-auto", children: "Whether you're a first-time homebuyer or a seasoned investor, our team is ready to help you find the perfect property. Reach out on WhatsApp for a no-obligation consultation." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            WhatsAppButton,
            {
              message: "Hello! I'd like to learn more about partnering with BuildEstate India. Please share details.",
              label: "Chat with Our Team",
              size: "lg",
              "data-ocid": "about-cta-whatsapp",
              className: "mx-auto"
            }
          )
        ]
      }
    ) }) })
  ] });
}
export {
  AboutPage as default
};
