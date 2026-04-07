import { Layout } from "@/components/Layout";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { companyStats } from "@/data";
import { useSEO } from "@/hooks/useSEO";
import {
  Award,
  Building2,
  CheckCircle2,
  MapPin,
  Shield,
  Star,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const milestones = [
  {
    year: "1999",
    title: "Founded",
    desc: "BuildEstate India established in Pune with a vision to transform Indian real estate.",
  },
  {
    year: "2004",
    title: "First Major Residential Project",
    desc: "Launched 'Heritage Greens' — a 200-unit township in Pune, setting quality benchmarks.",
  },
  {
    year: "2008",
    title: "Expanded to Mumbai",
    desc: "Entered Mumbai with premium luxury residences in Bandra and Andheri West.",
  },
  {
    year: "2014",
    title: "5,000+ Happy Families",
    desc: "Crossed a landmark milestone — 5,000 families trusted us with their dream homes.",
  },
  {
    year: "2019",
    title: "Expanded to Hyderabad",
    desc: "Forayed into Hyderabad's booming IT corridors with modern smart residences.",
  },
  {
    year: "2024",
    title: "42+ Projects Completed",
    desc: "Now operating across 8 cities with ₹2,400 Cr+ in completed project value.",
  },
];

const leadership = [
  {
    name: "Rajesh Kumar",
    title: "Chairman & Managing Director",
    bio: "With 30+ years in Indian real estate, Rajesh has built BuildEstate from a single project to a pan-India brand. An IIT Bombay alumnus and CREDAI National Executive Committee member.",
    image: "https://picsum.photos/seed/person1/300/300",
  },
  {
    name: "Priya Sharma",
    title: "Chief Executive Officer",
    bio: "Priya brings 20 years of operations leadership from global consulting. She spearheads BuildEstate's customer-first strategy and digital transformation initiatives.",
    image: "https://picsum.photos/seed/person2/300/300",
  },
  {
    name: "Arjun Mehta",
    title: "VP — Projects & Engineering",
    bio: "A structural engineer turned project visionary, Arjun ensures every BuildEstate project meets RERA norms, green building standards, and on-time delivery commitments.",
    image: "https://picsum.photos/seed/person3/300/300",
  },
];

const awards = [
  {
    icon: Trophy,
    title: "Best Builder of the Year 2023",
    body: "Awarded by CREDAI National Summit for excellence in residential construction and customer satisfaction.",
    year: "2023",
  },
  {
    icon: Shield,
    title: "RERA Excellence Award 2022",
    body: "Recognised by Maharashtra RERA for 100% compliance, transparent disclosures, and timely possession records.",
    year: "2022",
  },
  {
    icon: Star,
    title: "Customer Choice Award 2021",
    body: "Voted India's Most Trusted Builder by HomeOwners Association survey across 10 metro cities.",
    year: "2021",
  },
  {
    icon: CheckCircle2,
    title: "Green Building Award 2020",
    body: "Honoured by Indian Green Building Council for IGBC Gold-certified projects and eco-conscious construction practices.",
    year: "2020",
  },
];

const stats = [
  {
    label: "Projects Completed",
    value: `${companyStats.projectsCompleted}+`,
    icon: Building2,
  },
  {
    label: "Years of Legacy",
    value: `${companyStats.yearsInBusiness}+`,
    icon: Award,
  },
  {
    label: "Happy Families",
    value: `${(companyStats.happyFamilies / 1000).toFixed(1)}K+`,
    icon: Users,
  },
  {
    label: "Cities Present",
    value: `${companyStats.citiesPresent}+`,
    icon: MapPin,
  },
];

export default function AboutPage() {
  useSEO({
    title: "About Us | BuildEstate India",
    description:
      "Learn about BuildEstate India, a trusted real estate developer with 25+ years of experience across 8 cities.",
  });

  return (
    <Layout>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://picsum.photos/seed/about/1200/500"
            alt="BuildEstate India headquarters"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <div className="relative container max-w-7xl mx-auto px-4 py-24 md:py-32 text-center text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-accent text-accent-foreground border-0 px-4 py-1 text-sm font-semibold">
              Trusted Since 1999
            </Badge>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4 leading-tight">
              About BuildEstate India
            </h1>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
              Building Dreams Since 1999 — crafting premium homes across India's
              finest locations with trust, transparency, and timeless quality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Mission & Vision ──────────────────────────────────── */}
      <section className="bg-background py-16 md:py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Mission &amp; Vision
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Two pillars that guide every brick we lay and every family we
              serve.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Target,
                label: "Our Mission",
                color: "bg-accent/10 text-accent",
                text: "To deliver quality homes on time, every time — with complete RERA transparency, ethical business practices, and after-sales care that lasts a lifetime. We exist to make homeownership accessible, aspiration-worthy, and stress-free for every Indian family.",
              },
              {
                icon: Star,
                label: "Our Vision",
                color: "bg-primary/10 text-primary",
                text: "To be India's most trusted real estate brand, recognised for building not just homes but thriving communities. We envision a future where every BuildEstate address is synonymous with security, sustainability, and pride of ownership.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: i === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <Card className="h-full shadow-card hover:shadow-elevated transition-smooth border-border">
                  <CardContent className="p-8">
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-5 ${item.color}`}
                    >
                      <item.icon size={22} />
                    </div>
                    <h3 className="font-display text-2xl font-bold mb-4 text-foreground">
                      {item.label}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────── */}
      <section className="bg-primary py-16">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center text-primary-foreground"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-foreground/10 mb-3">
                  <s.icon size={22} className="text-primary-foreground" />
                </div>
                <div className="font-display text-4xl font-bold mb-1">
                  {s.value}
                </div>
                <div className="text-sm opacity-80">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Journey / Timeline ────────────────────────────────── */}
      <section className="bg-muted/40 py-16 md:py-20">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Our Journey
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Two and a half decades of milestones, growth, and gratitude.
            </p>
          </motion.div>

          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

            <div className="space-y-10">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-2 border-card z-10 shrink-0 mt-1" />

                  {/* card */}
                  <div
                    className={`ml-14 md:ml-0 md:w-[45%] ${
                      i % 2 === 0 ? "md:pr-12" : "md:pl-12"
                    }`}
                  >
                    <Card className="shadow-card hover:shadow-elevated transition-smooth border-border">
                      <CardContent className="p-5">
                        <Badge className="mb-2 bg-accent/10 text-accent border-0 font-bold">
                          {m.year}
                        </Badge>
                        <h3 className="font-semibold text-foreground mb-1">
                          {m.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {m.desc}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Leadership ────────────────────────────────────────── */}
      <section className="bg-background py-16 md:py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Leadership Team
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Experienced leaders who combine industry depth with a people-first
              ethos.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((person, i) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <Card className="text-center shadow-card hover:shadow-elevated transition-smooth border-border overflow-hidden">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-56 object-cover"
                        data-ocid={`leader-photo-${i + 1}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold text-foreground mb-1">
                        {person.name}
                      </h3>
                      <p className="text-accent text-sm font-semibold mb-3">
                        {person.title}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {person.bio}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Awards ────────────────────────────────────────────── */}
      <section className="bg-muted/40 py-16 md:py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Awards &amp; Recognition
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Industry recognition that reflects our unwavering commitment to
              quality.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, i) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full shadow-card hover:shadow-elevated transition-smooth border-border">
                  <CardContent className="p-6 flex flex-col gap-3">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent shrink-0">
                      <award.icon size={22} />
                    </div>
                    <Badge className="w-fit bg-primary/10 text-primary border-0 text-xs font-bold">
                      {award.year}
                    </Badge>
                    <h3 className="font-semibold text-foreground leading-snug">
                      {award.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                      {award.body}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="cta-gradient py-16 md:py-20">
        <div className="container max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-accent-foreground mb-4">
              Partner with BuildEstate
            </h2>
            <p className="text-accent-foreground/85 text-lg mb-8 max-w-xl mx-auto">
              Whether you're a first-time homebuyer or a seasoned investor, our
              team is ready to help you find the perfect property. Reach out on
              WhatsApp for a no-obligation consultation.
            </p>
            <WhatsAppButton
              message="Hello! I'd like to learn more about partnering with BuildEstate India. Please share details."
              label="Chat with Our Team"
              size="lg"
              data-ocid="about-cta-whatsapp"
              className="mx-auto"
            />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
