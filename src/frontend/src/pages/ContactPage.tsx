import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { getWhatsAppLink, projects } from "@/data";
import { useSEO } from "@/hooks/useSEO";
import {
  Building2,
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from "lucide-react";
import { useState } from "react";

const PHONE_DISPLAY = "+91 98765 43210";
const PHONE_TEL = "tel:+919876543210";
const EMAIL = "info@buildestateindia.com";

const offices = [
  {
    city: "Bangalore",
    label: "Headquarters",
    address:
      "Level 12, Brigade Gateway, 26/1 Dr. Rajkumar Road, Rajajinagar, Bangalore – 560 055",
    landmark: "Near Orion Mall",
    phone: PHONE_DISPLAY,
  },
  {
    city: "Mumbai",
    label: "Mumbai Branch",
    address:
      "Office 402, Trade Centre, Bandra Kurla Complex, Bandra East, Mumbai – 400 051",
    landmark: "Near BKC Station",
    phone: "+91 98765 43211",
  },
  {
    city: "Hyderabad",
    label: "Hyderabad Branch",
    address:
      "Suite 305, Cybercity Towers, HITECH City, Madhapur, Hyderabad – 500 081",
    landmark: "Near HITECH City Metro",
    phone: "+91 98765 43212",
  },
];

const workingHours = [
  { day: "Monday – Saturday", hours: "9:00 AM – 7:00 PM" },
  { day: "Sunday", hours: "10:00 AM – 5:00 PM" },
];

const socialLinks = [
  {
    Icon: Facebook,
    label: "Facebook",
    href: "https://facebook.com",
    color: "hover:text-blue-600",
  },
  {
    Icon: Instagram,
    label: "Instagram",
    href: "https://instagram.com",
    color: "hover:text-pink-500",
  },
  {
    Icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com",
    color: "hover:text-blue-500",
  },
  {
    Icon: Youtube,
    label: "YouTube",
    href: "https://youtube.com",
    color: "hover:text-red-500",
  },
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  city: string;
  project: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  city: "",
  project: "",
  message: "",
};

export default function ContactPage() {
  useSEO({
    title: "Contact Us | BuildEstate India",
    description:
      "Contact BuildEstate India. Call, WhatsApp, or visit our offices in Bangalore, Mumbai, Hyderabad.",
  });

  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "🏠 *New Enquiry from BuildEstate India*",
      "",
      `👤 *Name:* ${form.name}`,
      `📞 *Phone:* ${form.phone}`,
      `📧 *Email:* ${form.email || "Not provided"}`,
      `📍 *City:* ${form.city || "Not specified"}`,
      `🏗️ *Project of Interest:* ${form.project || "Not specified"}`,
      `💬 *Message:* ${form.message || "No message"}`,
      "",
      "_Sent via BuildEstate India website_",
    ].join("\n");
    window.open(getWhatsAppLink(msg), "_blank");
    setSubmitted(true);
    setForm(initialForm);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const isFormValid = form.name.trim() && form.phone.trim();

  return (
    <Layout>
      {/* Page Header */}
      <section className="bg-card border-b py-16">
        <div className="container max-w-7xl mx-auto px-4 text-center">
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20 font-semibold px-4 py-1 rounded-full">
            Get In Touch
          </Badge>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Contact Us
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Get in touch with our team — we're here to guide you towards your
            dream home.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="bg-background py-16">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="font-display text-2xl font-bold text-foreground text-center mb-10">
            Reach Us Instantly
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* WhatsApp */}
            <a
              href={getWhatsAppLink(
                "Hi! I'd like to get more information about your properties.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact-whatsapp-card"
              className="group block"
            >
              <Card className="h-full p-8 flex flex-col items-center text-center border-2 border-transparent group-hover:border-accent transition-smooth shadow-card group-hover:shadow-elevated cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-5 group-hover:scale-110 transition-smooth">
                  <MessageCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-foreground text-xl mb-2">
                  WhatsApp
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Chat with us instantly. Get property details, schedule site
                  visits, and more.
                </p>
                <p className="font-bold text-foreground text-lg mb-4">
                  {PHONE_DISPLAY}
                </p>
                <span className="btn-whatsapp text-sm px-5 py-2.5 rounded-md">
                  Chat Now
                </span>
              </Card>
            </a>

            {/* Phone */}
            <a
              href={PHONE_TEL}
              data-ocid="contact-phone-card"
              className="group block"
            >
              <Card className="h-full p-8 flex flex-col items-center text-center border-2 border-transparent group-hover:border-primary transition-smooth shadow-card group-hover:shadow-elevated cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-smooth">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-xl mb-2">
                  Call Us
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Speak directly with our property advisors for personalized
                  guidance and consultations.
                </p>
                <p className="font-bold text-foreground text-lg mb-4">
                  {PHONE_DISPLAY}
                </p>
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  Call Now
                </Button>
              </Card>
            </a>

            {/* Email */}
            <a
              href={`mailto:${EMAIL}`}
              data-ocid="contact-email-card"
              className="group block"
            >
              <Card className="h-full p-8 flex flex-col items-center text-center border-2 border-transparent group-hover:border-secondary transition-smooth shadow-card group-hover:shadow-elevated cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-smooth">
                  <Mail className="w-8 h-8 text-secondary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground text-xl mb-2">
                  Email Us
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Send us your queries, brochure requests, or any detailed
                  project information.
                </p>
                <p className="font-bold text-foreground text-base mb-4 break-all">
                  {EMAIL}
                </p>
                <Button
                  variant="outline"
                  className="border-secondary text-secondary-foreground hover:bg-secondary hover:text-secondary-foreground transition-smooth"
                >
                  Send Email
                </Button>
              </Card>
            </a>
          </div>
        </div>
      </section>

      <Separator />

      {/* Enquiry Form + Working Hours + Social */}
      <section className="bg-muted/30 py-16">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Enquiry Form */}
            <div className="lg:col-span-2">
              <Card className="p-8 shadow-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <Send className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-foreground">
                      Send Enquiry
                    </h2>
                    <p className="text-muted-foreground text-sm">
                      We'll respond within 2 hours
                    </p>
                  </div>
                </div>

                {submitted && (
                  <div className="mb-6 flex items-center gap-3 p-4 rounded-lg bg-green-50 border border-green-200 text-green-700">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm font-medium">
                      WhatsApp opened with your enquiry! Our team will respond
                      shortly.
                    </span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        Full Name <span className="text-accent">*</span>
                      </Label>
                      <Input
                        id="name"
                        data-ocid="contact-form-name"
                        placeholder="Rajesh Mehta"
                        value={form.name}
                        onChange={(e) => handleField("name", e.target.value)}
                        required
                        className="border-input focus:border-accent"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">
                        Phone Number <span className="text-accent">*</span>
                      </Label>
                      <Input
                        id="phone"
                        data-ocid="contact-form-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => handleField("phone", e.target.value)}
                        required
                        className="border-input focus:border-accent"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      data-ocid="contact-form-email"
                      type="email"
                      placeholder="rajesh@example.com"
                      value={form.email}
                      onChange={(e) => handleField("email", e.target.value)}
                      className="border-input focus:border-accent"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Select
                        value={form.city}
                        onValueChange={(v) => handleField("city", v)}
                      >
                        <SelectTrigger
                          id="city"
                          data-ocid="contact-form-city"
                          className="border-input"
                        >
                          <SelectValue placeholder="Select your city" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Bangalore">Bangalore</SelectItem>
                          <SelectItem value="Mumbai">Mumbai</SelectItem>
                          <SelectItem value="Hyderabad">Hyderabad</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="project">Project of Interest</Label>
                      <Select
                        value={form.project}
                        onValueChange={(v) => handleField("project", v)}
                      >
                        <SelectTrigger
                          id="project"
                          data-ocid="contact-form-project"
                          className="border-input"
                        >
                          <SelectValue placeholder="Select a project" />
                        </SelectTrigger>
                        <SelectContent>
                          {projects.map((p) => (
                            <SelectItem key={p.id} value={p.name}>
                              {p.name}
                            </SelectItem>
                          ))}
                          <SelectItem value="Other">
                            Other / Not decided
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      data-ocid="contact-form-message"
                      placeholder="Tell us what you're looking for — budget, BHK preference, possession timeline..."
                      value={form.message}
                      onChange={(e) => handleField("message", e.target.value)}
                      rows={4}
                      className="border-input focus:border-accent resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    data-ocid="contact-form-submit"
                    disabled={!isFormValid}
                    className="w-full btn-whatsapp rounded-md h-12 text-base disabled:opacity-50 disabled:cursor-not-allowed bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Submit via WhatsApp
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    This will open WhatsApp with your details pre-filled for our
                    team.
                  </p>
                </form>
              </Card>
            </div>

            {/* Sidebar: Hours + Social */}
            <div className="space-y-6">
              {/* Working Hours */}
              <Card className="p-6 shadow-card">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-secondary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg">
                    Working Hours
                  </h3>
                </div>
                <div className="space-y-3">
                  {workingHours.map(({ day, hours }) => (
                    <div
                      key={day}
                      className="flex justify-between items-start gap-2"
                    >
                      <span className="text-muted-foreground text-sm">
                        {day}
                      </span>
                      <span className="font-semibold text-foreground text-sm whitespace-nowrap">
                        {hours}
                      </span>
                    </div>
                  ))}
                </div>
                <Separator className="my-4" />
                <p className="text-xs text-muted-foreground text-center">
                  Site visits available on appointment during working hours
                </p>
              </Card>

              {/* Social Media */}
              <Card className="p-6 shadow-card">
                <h3 className="font-semibold text-foreground text-lg mb-5">
                  Follow Us
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map(({ Icon, label, href, color }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-ocid={`social-${label.toLowerCase()}`}
                      className={`flex items-center gap-2 p-3 rounded-lg border border-border hover:border-accent/40 hover:bg-accent/5 transition-smooth text-muted-foreground ${color}`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{label}</span>
                    </a>
                  ))}
                </div>
              </Card>

              {/* Quick WhatsApp CTA */}
              <Card className="p-6 shadow-card cta-gradient text-accent-foreground">
                <div className="text-center">
                  <MessageCircle className="w-10 h-10 mx-auto mb-3 opacity-90" />
                  <h3 className="font-bold text-lg mb-2">Need Instant Help?</h3>
                  <p className="text-sm opacity-80 mb-4">
                    Our property advisors are online now
                  </p>
                  <a
                    href={getWhatsAppLink(
                      "Hi! I need help finding the right property. Can you assist me?",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="contact-whatsapp-cta-sidebar"
                    className="inline-flex items-center gap-2 bg-accent-foreground text-accent font-bold text-sm px-5 py-2.5 rounded-md hover:opacity-90 transition-smooth"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="bg-background py-16">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Our Offices
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Visit us at any of our offices across India. Our advisors are
              ready to assist you.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office) => (
              <Card
                key={office.city}
                className="p-6 shadow-card hover:shadow-elevated transition-smooth group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-smooth">
                    <Building2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <Badge className="mb-1 text-xs bg-accent/10 text-accent border-accent/20 px-2 py-0.5">
                      {office.label}
                    </Badge>
                    <h3 className="font-bold text-foreground text-lg">
                      {office.city}
                    </h3>
                  </div>
                </div>
                <div className="flex items-start gap-3 mb-3">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-foreground text-sm leading-relaxed">
                      {office.address}
                    </p>
                    <p className="text-muted-foreground text-xs mt-1">
                      {office.landmark}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <a
                    href={`tel:${office.phone.replace(/\s/g, "")}`}
                    className="text-primary font-medium text-sm hover:underline"
                  >
                    {office.phone}
                  </a>
                </div>
                <Separator className="my-4" />
                <a
                  href={getWhatsAppLink(
                    `Hi! I'd like to schedule a visit to your ${office.city} office.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid={`office-whatsapp-${office.city.toLowerCase()}`}
                  className="btn-whatsapp w-full justify-center rounded-md text-xs py-2"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Schedule Visit – {office.city}
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
