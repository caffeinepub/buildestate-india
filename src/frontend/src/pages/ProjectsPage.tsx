import { Layout } from "@/components/Layout";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { projects } from "@/data";
import { useSEO } from "@/hooks/useSEO";
import type { Project } from "@/types";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

const CITIES = [
  "All",
  "Mumbai",
  "Bangalore",
  "Hyderabad",
  "Gurugram",
  "Pune",
  "Kolkata",
] as const;
const PROPERTY_TYPES = [
  "All",
  "Apartment",
  "Villa",
  "Plots",
  "Commercial",
] as const;

type City = (typeof CITIES)[number];
type PropertyType = (typeof PROPERTY_TYPES)[number];
type SortOption = "default" | "price-asc" | "price-desc";

function matchesPropertyType(project: Project, type: PropertyType): boolean {
  if (type === "All") return true;
  const pt = project.propertyType.toLowerCase();
  if (type === "Apartment")
    return (
      pt.includes("apartment") ||
      pt.includes("bhk") ||
      pt.includes("penthouse") ||
      pt.includes("studio") ||
      pt.includes("suite")
    );
  if (type === "Villa") return pt.includes("villa");
  if (type === "Plots") return pt.includes("plot") || pt.includes("land");
  if (type === "Commercial")
    return (
      pt.includes("commercial") ||
      pt.includes("office") ||
      pt.includes("retail")
    );
  return true;
}

export default function ProjectsPage() {
  useSEO({
    title: "All Projects | BuildEstate India",
    description:
      "Browse all 8 residential and commercial projects by BuildEstate India across Bangalore, Mumbai, Hyderabad.",
  });

  const [selectedCity, setSelectedCity] = useState<City>("All");
  const [selectedType, setSelectedType] = useState<PropertyType>("All");
  const [sortOption, setSortOption] = useState<SortOption>("default");

  const filtered = useMemo(() => {
    let result = projects.filter((p) => {
      const cityMatch = selectedCity === "All" || p.city === selectedCity;
      const typeMatch = matchesPropertyType(p, selectedType);
      return cityMatch && typeMatch;
    });

    if (sortOption === "price-asc") {
      result = [...result].sort((a, b) => a.priceRangeMin - b.priceRangeMin);
    } else if (sortOption === "price-desc") {
      result = [...result].sort((a, b) => b.priceRangeMin - a.priceRangeMin);
    }

    return result;
  }, [selectedCity, selectedType, sortOption]);

  const hasFilters = selectedCity !== "All" || selectedType !== "All";

  function resetFilters() {
    setSelectedCity("All");
    setSelectedType("All");
    setSortOption("default");
  }

  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-card border-b border-border/60 py-12">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
              <span>Home</span>
              <span>/</span>
              <span className="text-accent font-medium">Our Projects</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              Our Projects
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl">
              Explore our premium portfolio spanning{" "}
              <span className="text-accent font-semibold">
                8 landmark projects
              </span>{" "}
              across 6 major Indian cities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Sort Bar */}
      <section className="bg-muted/40 border-b border-border/60 sticky top-0 z-20 shadow-card">
        <div className="container max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* City Filter */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                City
              </span>
              <div className="flex flex-wrap gap-2" data-ocid="filter-city">
                {CITIES.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setSelectedCity(city)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-smooth ${
                      selectedCity === city
                        ? "bg-accent text-accent-foreground border-accent shadow-sm"
                        : "bg-card text-foreground border-border hover:border-accent hover:text-accent"
                    }`}
                    data-ocid={`city-filter-${city.toLowerCase()}`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Type Filter */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Property Type
              </span>
              <div className="flex flex-wrap gap-2" data-ocid="filter-type">
                {PROPERTY_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-smooth ${
                      selectedType === type
                        ? "bg-primary text-primary-foreground border-primary shadow-sm"
                        : "bg-card text-foreground border-border hover:border-primary hover:text-primary"
                    }`}
                    data-ocid={`type-filter-${type.toLowerCase()}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div className="flex flex-col gap-1.5 min-w-[160px]">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Sort By
              </span>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                className="bg-card border border-border text-foreground text-sm rounded px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent transition-smooth"
                data-ocid="sort-select"
              >
                <option value="default">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="bg-background py-10">
        <div className="container max-w-7xl mx-auto px-4">
          {/* Count + Reset */}
          <div className="flex items-center justify-between mb-6">
            <p
              className="text-sm text-muted-foreground"
              data-ocid="project-count"
            >
              Showing{" "}
              <span className="font-semibold text-foreground">
                {filtered.length}
              </span>{" "}
              {filtered.length === 1 ? "project" : "projects"}
              {hasFilters && (
                <span className="text-muted-foreground">
                  {" "}
                  for your selection
                </span>
              )}
            </p>
            {hasFilters && (
              <Button
                variant="outline"
                size="sm"
                onClick={resetFilters}
                className="text-xs border-border hover:border-accent hover:text-accent transition-smooth"
                data-ocid="reset-filters"
              >
                Clear Filters
              </Button>
            )}
          </div>

          {/* Empty State */}
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="text-center py-20 bg-card rounded-lg border border-border/60"
              data-ocid="empty-state"
            >
              <div className="text-5xl mb-4">🏘️</div>
              <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
                No projects found
              </h2>
              <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                No projects found for your selection. Try different filters.
              </p>
              <Button
                onClick={resetFilters}
                className="bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth"
                data-ocid="empty-state-reset"
              >
                Reset Filters
              </Button>
            </motion.div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              data-ocid="projects-grid"
            >
              {filtered.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                >
                  <ProjectCard project={project} featured={project.featured} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* WhatsApp CTA Banner */}
      <section className="bg-muted/40 border-t border-border/60 py-12">
        <div className="container max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
              Can't find what you're looking for?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Our property experts are available on WhatsApp to help you find
              the perfect home across all 8 cities.
            </p>
            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent("Hi! I'm looking for a property. Can you help me explore available options?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex"
              data-ocid="whatsapp-cta-footer"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 fill-current"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat With Our Expert
            </a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
