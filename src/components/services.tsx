"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Scale, 
  Building2, 
  Copyright, 
  FileText, 
  GraduationCap, 
  BookOpen, 
  ArrowRight,
  CheckCircle,
  Clock,
  Shield,
  Users
} from "lucide-react";

const services = [
  {
    id: "counseling",
    title: "Expert Legal Counseling",
    description: "Comprehensive legal advice and consultation for all your legal needs.",
    icon: Scale,
    features: ["Free counseling included", "Expert legal advice", "Personal consultation"],
    cta: "Schedule Consultation",
    color: "primary"
  },
  {
    id: "registration",
    title: "Business Registration & Compliance",
    description: "Complete business registration services with government liaison and compliance guidance.",
    icon: Building2,
    features: [
      "Company Registration (CAC)",
      "Business Name Registration", 
      "NGO/Nonprofit Registration",
      "Partnership Registration"
    ],
    cta: "Start Registration Process",
    color: "secondary"
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property Protection",
    description: "Comprehensive IP protection services including trademarks, copyrights, and patents.",
    icon: Copyright,
    features: [
      "Trademark Registration",
      "Copyright Registration",
      "Patent Application",
      "IP Portfolio Management"
    ],
    cta: "Protect Your IP",
    color: "accent"
  },
  {
    id: "licensing",
    title: "Professional Licensing",
    description: "Complete licensing services for businesses and professionals with documentation support.",
    icon: FileText,
    features: [
      "Business License Applications",
      "Professional Practice Licenses",
      "Import/Export Licenses",
      "Regulatory Compliance"
    ],
    cta: "Apply for License",
    color: "primary"
  },
  {
    id: "templates",
    title: "Legal Document Templates",
    description: "Professionally crafted legal templates that are customizable and legally vetted.",
    icon: FileText,
    features: [
      "Contract Templates",
      "Agreement Forms",
      "Compliance Checklists",
      "Legal Letters"
    ],
    cta: "Browse Templates",
    color: "secondary"
  },
  {
    id: "education",
    title: "Legal Education & Resources",
    description: "Comprehensive legal education programs with expert instructors and certification.",
    icon: GraduationCap,
    features: [
      "Online Legal Courses",
      "Webinars and Workshops",
      "Legal Compliance Training",
      "Business Law Fundamentals"
    ],
    cta: "Start Learning",
    color: "accent"
  },
  {
    id: "resources",
    title: "Legal Guides & E-books",
    description: "Downloadable legal resources and guides for businesses and individuals.",
    icon: BookOpen,
    features: [
      "Services to Sell as a Lawyer PDF",
      "Business Compliance Handbook",
      "Startup Legal Checklist",
      "Nigerian Business Law Guide"
    ],
    cta: "Download Resources",
    color: "primary"
  }
];

const Services = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return "bg-primary/10 text-primary border-primary/20";
      case "secondary":
        return "bg-secondary/10 text-secondary border-secondary/20";
      case "accent":
        return "bg-accent/10 text-accent border-accent/20";
      default:
        return "bg-primary/10 text-primary border-primary/20";
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            <Scale className="w-4 h-4 mr-2" />
            Our Services
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Legal Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From business registration to intellectual property protection, we provide 
            expert legal services tailored to Nigerian businesses and individuals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card key={service.id} className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/50 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${getColorClasses(service.color)}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    onClick={() => scrollToSection("contact")}
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-white transition-colors"
                  >
                    {service.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Why Choose Nria Legal Service?
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine Nigerian legal expertise with modern technology to deliver 
              exceptional results for our clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-semibold text-lg mb-2">Nigerian Expertise</h4>
              <p className="text-muted-foreground text-sm">
                Deep understanding of Nigerian legal framework and business environment
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <h4 className="font-semibold text-lg mb-2">Comprehensive Services</h4>
              <p className="text-muted-foreground text-sm">
                One-stop solution for all your legal needs from registration to compliance
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-accent" />
              </div>
              <h4 className="font-semibold text-lg mb-2">Fast Processing</h4>
              <p className="text-muted-foreground text-sm">
                Efficient service delivery with government liaison for faster processing
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-semibold text-lg mb-2">Free Consultation</h4>
              <p className="text-muted-foreground text-sm">
                Every service includes free initial consultation and ongoing support
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services; 