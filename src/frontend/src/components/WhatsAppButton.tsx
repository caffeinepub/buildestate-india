import { getWhatsAppLink } from "@/data";
import { cn } from "@/lib/utils";
import { SiWhatsapp } from "react-icons/si";

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  size?: "sm" | "md" | "lg";
  "data-ocid"?: string;
}

export function WhatsAppButton({
  message = "Hello! I'm interested in your properties. Please share more details.",
  label = "Enquire on WhatsApp",
  variant = "primary",
  className,
  size = "md",
  "data-ocid": dataOcid,
}: WhatsAppButtonProps) {
  const href = getWhatsAppLink(message);

  const base =
    "inline-flex items-center justify-center gap-2 font-semibold transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  const variants = {
    primary:
      "bg-accent text-accent-foreground hover:shadow-elevated hover:scale-[1.03] active:scale-95",
    outline:
      "border-2 border-accent text-accent bg-transparent hover:bg-accent hover:text-accent-foreground hover:shadow-card",
    ghost: "text-accent hover:bg-accent/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(base, variants[variant], sizes[size], className)}
      data-ocid={dataOcid}
      aria-label={label}
    >
      <SiWhatsapp className="shrink-0" size={size === "sm" ? 16 : 18} />
      {label}
    </a>
  );
}
