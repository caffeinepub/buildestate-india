import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatPrice, getWhatsAppLink } from "@/data";
import type { Project } from "@/types";
import { Link } from "@tanstack/react-router";
import { Calendar, Home, IndianRupee, MapPin } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const statusColor =
    project.status === "Ready to Move"
      ? "bg-green-100/60 text-green-700"
      : "bg-secondary/20 text-secondary-foreground";

  const waMessage = `Hi! I'm interested in ${project.name} in ${project.city}. Please share more details about availability and pricing.`;

  return (
    <Card
      className={`overflow-hidden shadow-card hover:shadow-elevated transition-smooth group border-border/60 ${featured ? "ring-1 ring-accent/30" : ""}`}
      data-ocid={`project-card-${project.id}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={project.images[0]}
          alt={project.name}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        {/* Badges over image */}
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          {featured && (
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-accent text-accent-foreground shadow-sm">
              Featured
            </span>
          )}
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-semibold shadow-sm ${statusColor}`}
          >
            {project.status}
          </span>
        </div>

        {/* Price overlay */}
        <div className="absolute bottom-3 left-3 text-white">
          <div className="text-xs opacity-80 mb-0.5">Starting from</div>
          <div className="font-display font-semibold text-lg leading-tight">
            {formatPrice(project.priceRangeMin)}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-display text-lg font-semibold leading-snug text-foreground group-hover:text-accent transition-smooth line-clamp-1">
            {project.name}
          </h3>
          <div className="flex items-center gap-1 text-muted-foreground mt-1 text-sm">
            <MapPin size={13} className="shrink-0" />
            <span className="truncate">
              {project.location}, {project.city}
            </span>
          </div>
        </div>

        {/* Meta grid */}
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Home size={12} className="shrink-0 text-accent" />
            <span className="truncate">{project.propertyType}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <IndianRupee size={12} className="shrink-0 text-accent" />
            <span>
              {formatPrice(project.priceRangeMin)} –{" "}
              {formatPrice(project.priceRangeMax)}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar size={12} className="shrink-0 text-accent" />
            <span className="truncate">{project.possessionDate}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <span className="badge-rera truncate">RERA ✓</span>
          </div>
        </div>

        {/* Area */}
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">
            {project.areaRangeSqft}
          </span>{" "}
          • {project.availableUnits} units available
        </p>

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          <Link
            to="/projects/$id"
            params={{ id: String(project.id) }}
            className="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold border border-border text-foreground hover:border-accent hover:text-accent transition-smooth"
            data-ocid={`view-details-${project.id}`}
          >
            View Details
          </Link>
          <WhatsAppButton
            message={waMessage}
            label="Enquire"
            size="sm"
            className="flex-1"
            data-ocid={`whatsapp-card-${project.id}`}
          />
        </div>
      </div>
    </Card>
  );
}
