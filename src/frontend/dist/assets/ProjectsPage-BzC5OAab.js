import { r as reactExports, p as projects, j as jsxRuntimeExports } from "./index-B0EdjmQM.js";
import { u as useSEO, L as Layout, B as Button } from "./useSEO-C56KedX0.js";
import { P as ProjectCard } from "./ProjectCard-BM2iTEKR.js";
import { m as motion } from "./proxy-D8ZJiGLt.js";
import "./WhatsAppButton-DVQV0m_O.js";
const CITIES = [
  "All",
  "Mumbai",
  "Bangalore",
  "Hyderabad",
  "Gurugram",
  "Pune",
  "Kolkata"
];
const PROPERTY_TYPES = [
  "All",
  "Apartment",
  "Villa",
  "Plots",
  "Commercial"
];
function matchesPropertyType(project, type) {
  if (type === "All") return true;
  const pt = project.propertyType.toLowerCase();
  if (type === "Apartment")
    return pt.includes("apartment") || pt.includes("bhk") || pt.includes("penthouse") || pt.includes("studio") || pt.includes("suite");
  if (type === "Villa") return pt.includes("villa");
  if (type === "Plots") return pt.includes("plot") || pt.includes("land");
  if (type === "Commercial")
    return pt.includes("commercial") || pt.includes("office") || pt.includes("retail");
  return true;
}
function ProjectsPage() {
  useSEO({
    title: "All Projects | BuildEstate India",
    description: "Browse all 8 residential and commercial projects by BuildEstate India across Bangalore, Mumbai, Hyderabad."
  });
  const [selectedCity, setSelectedCity] = reactExports.useState("All");
  const [selectedType, setSelectedType] = reactExports.useState("All");
  const [sortOption, setSortOption] = reactExports.useState("default");
  const filtered = reactExports.useMemo(() => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border/60 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Home" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-medium", children: "Our Projects" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-5xl font-bold text-foreground mb-3", children: "Our Projects" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-lg max-w-xl", children: [
            "Explore our premium portfolio spanning",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold", children: "8 landmark projects" }),
            " ",
            "across 6 major Indian cities."
          ] })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 border-b border-border/60 sticky top-0 z-20 shadow-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 md:flex-row md:items-center md:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "City" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", "data-ocid": "filter-city", children: CITIES.map((city) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSelectedCity(city),
            className: `px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-smooth ${selectedCity === city ? "bg-accent text-accent-foreground border-accent shadow-sm" : "bg-card text-foreground border-border hover:border-accent hover:text-accent"}`,
            "data-ocid": `city-filter-${city.toLowerCase()}`,
            children: city
          },
          city
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Property Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", "data-ocid": "filter-type", children: PROPERTY_TYPES.map((type) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSelectedType(type),
            className: `px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-smooth ${selectedType === type ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-card text-foreground border-border hover:border-primary hover:text-primary"}`,
            "data-ocid": `type-filter-${type.toLowerCase()}`,
            children: type
          },
          type
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 min-w-[160px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Sort By" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: sortOption,
            onChange: (e) => setSortOption(e.target.value),
            className: "bg-card border border-border text-foreground text-sm rounded px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent transition-smooth",
            "data-ocid": "sort-select",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "default", children: "Default" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-asc", children: "Price: Low to High" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-desc", children: "Price: High to Low" })
            ]
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "text-sm text-muted-foreground",
            "data-ocid": "project-count",
            children: [
              "Showing",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filtered.length }),
              " ",
              filtered.length === 1 ? "project" : "projects",
              hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                " ",
                "for your selection"
              ] })
            ]
          }
        ),
        hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: resetFilters,
            className: "text-xs border-border hover:border-accent hover:text-accent transition-smooth",
            "data-ocid": "reset-filters",
            children: "Clear Filters"
          }
        )
      ] }),
      filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.97 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.35 },
          className: "text-center py-20 bg-card rounded-lg border border-border/60",
          "data-ocid": "empty-state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: "🏘️" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold text-foreground mb-2", children: "No projects found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 max-w-sm mx-auto", children: "No projects found for your selection. Try different filters." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: resetFilters,
                className: "bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth",
                "data-ocid": "empty-state-reset",
                children: "Reset Filters"
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
          "data-ocid": "projects-grid",
          children: filtered.map((project, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4, delay: index * 0.07 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectCard, { project, featured: project.featured })
            },
            project.id
          ))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 border-t border-border/60 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-3", children: "Can't find what you're looking for?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 max-w-md mx-auto", children: "Our property experts are available on WhatsApp to help you find the perfect home across all 8 cities." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: `https://wa.me/919876543210?text=${encodeURIComponent("Hi! I'm looking for a property. Can you help me explore available options?")}`,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "btn-whatsapp inline-flex",
              "data-ocid": "whatsapp-cta-footer",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "svg",
                  {
                    viewBox: "0 0 24 24",
                    className: "w-5 h-5 fill-current",
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" })
                  }
                ),
                "Chat With Our Expert"
              ]
            }
          )
        ]
      }
    ) }) })
  ] });
}
export {
  ProjectsPage as default
};
