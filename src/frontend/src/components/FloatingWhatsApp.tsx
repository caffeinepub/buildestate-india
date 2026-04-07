import { getWhatsAppLink } from "@/data";
import { SiWhatsapp } from "react-icons/si";

export function FloatingWhatsApp() {
  const href = getWhatsAppLink(
    "Hello! I found your website and I'm interested in your real estate projects. Please get in touch.",
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      data-ocid="floating-whatsapp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-elevated transition-smooth hover:scale-110 active:scale-95 group"
      style={{ backgroundColor: "#25D366" }}
    >
      {/* Pulse ring */}
      <span
        className="absolute inset-0 rounded-full animate-ping opacity-30"
        style={{ backgroundColor: "#25D366" }}
      />
      <SiWhatsapp size={28} className="text-white relative z-10" />

      {/* Tooltip */}
      <span className="absolute right-16 whitespace-nowrap bg-foreground text-background text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none shadow-card">
        Chat with us
      </span>
    </a>
  );
}
