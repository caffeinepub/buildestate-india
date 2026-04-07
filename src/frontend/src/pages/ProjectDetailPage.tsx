import { Layout } from "@/components/Layout";
import { ProjectCard } from "@/components/ProjectCard";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { formatPrice, getWhatsAppLink, projects } from "@/data";
import { useSEO } from "@/hooks/useSEO";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  Home,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { SiWhatsapp } from "react-icons/si";

// City → approximate Google Maps coordinates for iframe embed
const CITY_COORDS: Record<string, string> = {
  Mumbai: "19.0760,72.8777",
  Bangalore: "12.9716,77.5946",
  Hyderabad: "17.3850,78.4867",
  Pune: "18.5204,73.8567",
  Gurugram: "28.4595,77.0266",
  Kolkata: "22.5726,88.3639",
};

function getStatusStyle(status: string): string {
  if (status === "Ready to Move")
    return "bg-green-100/70 text-green-700 border border-green-200";
  if (status === "New Launch")
    return "bg-blue-100/70 text-blue-700 border border-blue-200";
  return "bg-secondary/30 text-secondary-foreground border border-secondary/40";
}

export default function ProjectDetailPage() {
  const { id } = useParams({ from: "/projects/$id" });
  const project = projects.find((p) => String(p.id) === id);

  useSEO(
    project
      ? {
          title: project.name,
          description: `${project.name} in ${project.location}, ${project.city}. ${project.propertyType}. Price from ${formatPrice(project.priceRangeMin)}. Possession: ${project.possessionDate}. RERA: ${project.reraNumber}.`,
          keywords: `${project.name}, ${project.city} real estate, ${project.propertyType}, RERA, buy flat ${project.city}`,
        }
      : { title: "Project Not Found" },
  );

  if (!project) {
    return (
      <Layout>
        <div className="container max-w-4xl mx-auto px-4 py-24 text-center">
          <h1 className="font-display text-4xl font-semibold text-foreground mb-4">
            Project Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The project you are looking for does not exist or may have been
            removed.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-accent font-semibold hover:underline"
          >
            <ArrowLeft size={16} />
            Back to All Projects
          </Link>
        </div>
      </Layout>
    );
  }

  const relatedProjects = projects
    .filter((p) => p.city === project.city && p.id !== project.id)
    .slice(0, 3);

  const coords = CITY_COORDS[project.city] ?? "20.5937,78.9629";
  const mapSrc = `https://maps.google.com/maps?q=${coords}&z=14&output=embed`;

  const waEnquiry = `Hi! I'm interested in ${project.name} in ${project.location}, ${project.city}. Please share availability, pricing details and schedule a site visit. RERA: ${project.reraNumber}`;

  return (
    <Layout>
      {/* Back link */}
      <div className="bg-muted/30 border-b border-border/50">
        <div className="container max-w-7xl mx-auto px-4 py-3">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-smooth font-medium"
            data-ocid="back-to-projects"
          >
            <ArrowLeft size={15} />
            Back to All Projects
          </Link>
        </div>
      </div>

      {/* Project header */}
      <section className="bg-card border-b border-border/50 py-8">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(project.status)}`}
                  data-ocid="status-badge"
                >
                  {project.status}
                </span>
                <span className="badge-rera" data-ocid="rera-badge">
                  <ShieldCheck size={13} />
                  RERA: {project.reraNumber}
                </span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-semibold text-foreground leading-tight">
                {project.name}
              </h1>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin size={15} className="text-accent shrink-0" />
                <span>
                  {project.location},{" "}
                  <Badge
                    variant="secondary"
                    className="text-xs ml-0.5 font-semibold"
                  >
                    {project.city}
                  </Badge>
                </span>
              </div>
            </div>

            {/* Price card */}
            <div
              className="bg-muted/60 border border-border rounded-lg px-6 py-4 text-center min-w-[220px]"
              data-ocid="price-banner"
            >
              <p className="text-xs text-muted-foreground mb-1">Price Range</p>
              <p className="font-display text-2xl font-semibold text-foreground">
                {formatPrice(project.priceRangeMin)}
                <span className="text-muted-foreground text-base font-normal mx-1">
                  –
                </span>
                {formatPrice(project.priceRangeMax)}
              </p>
              <a
                href={getWhatsAppLink(waEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 btn-whatsapp w-full rounded-md justify-center"
                data-ocid="enquire-now-header"
              >
                <SiWhatsapp size={16} />
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery + Specs */}
      <section className="bg-background py-10">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Gallery */}
            <div className="lg:col-span-3 space-y-4">
              <ImageGallery images={project.images} name={project.name} />
            </div>

            {/* Key specs + description */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-5 shadow-card border-border/60">
                <h2 className="font-display text-xl font-semibold text-foreground mb-4 pb-3 border-b border-border/50">
                  Project Overview
                </h2>
                <div className="space-y-0">
                  {[
                    {
                      icon: Building2,
                      label: "Total Units",
                      value: `${project.totalUnits} Units`,
                    },
                    {
                      icon: Users,
                      label: "Available Units",
                      value: `${project.availableUnits} Units`,
                    },
                    {
                      icon: Home,
                      label: "Area Range",
                      value: project.areaRangeSqft,
                    },
                    {
                      icon: Calendar,
                      label: "Possession",
                      value: project.possessionDate,
                    },
                    {
                      icon: CheckCircle2,
                      label: "Property Type",
                      value: project.propertyType,
                    },
                  ].map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 py-2.5 border-b border-border/30 last:border-0"
                    >
                      <Icon size={16} className="text-accent shrink-0" />
                      <div className="min-w-0 flex-1 flex justify-between gap-2">
                        <span className="text-sm text-muted-foreground">
                          {label}
                        </span>
                        <span className="text-sm font-semibold text-foreground text-right">
                          {value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5 shadow-card border-border/60">
                <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                  About This Project
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-muted/30 border-y border-border/50 py-10">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-6">
            Amenities &amp; Features
          </h2>
          <div className="flex flex-wrap gap-3" data-ocid="amenities-grid">
            {project.amenities.map((amenity) => (
              <span
                key={amenity}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-card border border-border/60 text-sm font-medium text-foreground shadow-card hover:border-accent/50 hover:text-accent transition-smooth"
              >
                <CheckCircle2 size={14} className="text-accent shrink-0" />
                {amenity}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-background py-10">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
            Project Location
          </h2>
          <p className="text-sm text-muted-foreground mb-6 flex items-center gap-1.5">
            <MapPin size={14} className="text-accent" />
            {project.location}, {project.city}
          </p>
          <div className="rounded-xl overflow-hidden border border-border/60 shadow-card h-72 md:h-96">
            <iframe
              title={`Map of ${project.name}`}
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              data-ocid="location-map"
            />
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="cta-gradient py-14">
        <div className="container max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-accent-foreground mb-3 leading-tight">
            Interested in {project.name}?
          </h2>
          <p className="text-accent-foreground/80 mb-8 text-base">
            Connect with our property experts on WhatsApp. Get instant answers,
            brochures, and schedule a site visit — all in a single chat.
          </p>
          <a
            href={getWhatsAppLink(waEnquiry)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-none bg-white/95 text-accent font-bold text-base shadow-elevated hover:scale-105 hover:shadow-2xl active:scale-95 transition-smooth"
            data-ocid="enquire-cta-bottom"
          >
            <SiWhatsapp size={22} />
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* Related projects */}
      {relatedProjects.length > 0 && (
        <section className="bg-muted/30 border-t border-border/50 py-12">
          <div className="container max-w-7xl mx-auto px-4">
            <h2 className="font-display text-2xl font-semibold text-foreground mb-8">
              More Projects in {project.city}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((related) => (
                <ProjectCard key={related.id} project={related} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}

// Image gallery sub-component with carousel + thumbnail strip
function ImageGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Pad to 5 images by cycling through available ones, give each a unique id
  const slides = Array.from({ length: 5 }, (_, i) => ({
    id: `slide-${i}`,
    src: images[i % images.length],
    pos: i,
  }));

  return (
    <div className="space-y-3" data-ocid="image-gallery">
      <Carousel
        opts={{ loop: true }}
        className="w-full rounded-xl overflow-hidden border border-border/50 shadow-card"
      >
        <CarouselContent>
          {slides.map(({ id, src, pos }) => (
            <CarouselItem key={id}>
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={src}
                  alt={`${name} — view ${pos + 1}`}
                  className="w-full h-full object-cover"
                  loading={pos === 0 ? "eager" : "lazy"}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-3" />
        <CarouselNext className="right-3" />
      </Carousel>

      {/* Thumbnail strip */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {slides.map(({ id, src, pos }) => (
          <button
            key={`thumb-${id}`}
            type="button"
            onClick={() => setActiveIndex(pos)}
            aria-label={`View image ${pos + 1}`}
            className={`shrink-0 w-20 h-14 rounded-md overflow-hidden border-2 transition-smooth ${
              activeIndex === pos
                ? "border-accent shadow-card"
                : "border-border/40 opacity-70 hover:opacity-100 hover:border-accent/50"
            }`}
            data-ocid={`thumbnail-${pos}`}
          >
            <img
              src={src}
              alt={`Thumbnail ${pos + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
