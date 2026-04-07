import { j as jsxRuntimeExports, f as formatPrice, L as Link } from "./index-B0EdjmQM.js";
import { c as createLucideIcon, C as Card, M as MapPin } from "./useSEO-C56KedX0.js";
import { W as WhatsAppButton } from "./WhatsAppButton-DVQV0m_O.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 3h12", key: "ggurg9" }],
  ["path", { d: "M6 8h12", key: "6g4wlu" }],
  ["path", { d: "m6 13 8.5 8", key: "u1kupk" }],
  ["path", { d: "M6 13h3", key: "wdp6ag" }],
  ["path", { d: "M9 13c6.667 0 6.667-10 0-10", key: "1nkvk2" }]
];
const IndianRupee = createLucideIcon("indian-rupee", __iconNode);
function ProjectCard({ project, featured = false }) {
  const statusColor = project.status === "Ready to Move" ? "bg-green-100/60 text-green-700" : "bg-secondary/20 text-secondary-foreground";
  const waMessage = `Hi! I'm interested in ${project.name} in ${project.city}. Please share more details about availability and pricing.`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: `overflow-hidden shadow-card hover:shadow-elevated transition-smooth group border-border/60 ${featured ? "ring-1 ring-accent/30" : ""}`,
      "data-ocid": `project-card-${project.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden aspect-[16/10]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: project.images[0],
              alt: project.name,
              className: "w-full h-full object-cover transition-smooth group-hover:scale-105",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 left-3 flex gap-2 flex-wrap", children: [
            featured && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2.5 py-1 rounded-full text-xs font-semibold bg-accent text-accent-foreground shadow-sm", children: "Featured" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `px-2.5 py-1 rounded-full text-xs font-semibold shadow-sm ${statusColor}`,
                children: project.status
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-3 left-3 text-white", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs opacity-80 mb-0.5", children: "Starting from" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold text-lg leading-tight", children: formatPrice(project.priceRangeMin) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold leading-snug text-foreground group-hover:text-accent transition-smooth line-clamp-1", children: project.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground mt-1 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 13, className: "shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate", children: [
                project.location,
                ", ",
                project.city
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 12, className: "shrink-0 text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: project.propertyType })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { size: 12, className: "shrink-0 text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                formatPrice(project.priceRangeMin),
                " –",
                " ",
                formatPrice(project.priceRangeMax)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 12, className: "shrink-0 text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: project.possessionDate })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 text-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-rera truncate", children: "RERA ✓" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: project.areaRangeSqft }),
            " ",
            "• ",
            project.availableUnits,
            " units available"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/projects/$id",
                params: { id: String(project.id) },
                className: "flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold border border-border text-foreground hover:border-accent hover:text-accent transition-smooth",
                "data-ocid": `view-details-${project.id}`,
                children: "View Details"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              WhatsAppButton,
              {
                message: waMessage,
                label: "Enquire",
                size: "sm",
                className: "flex-1",
                "data-ocid": `whatsapp-card-${project.id}`
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  Calendar as C,
  House as H,
  ProjectCard as P
};
