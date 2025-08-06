"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Adebayo Oke",
    company: "TechStart Nigeria",
    role: "CEO",
    content: "Nria Legal Service helped us register our company and obtain all necessary licenses within 2 weeks. Their expertise in Nigerian business law is unmatched. Highly recommended!",
    rating: 5,
    service: "Business Registration"
  },
  {
    id: 2,
    name: "Fatima Hassan",
    company: "Creative Designs Ltd",
    role: "Founder",
    content: "The trademark registration process was smooth and professional. The team provided excellent guidance throughout the entire process. Our brand is now fully protected.",
    rating: 5,
    service: "Intellectual Property"
  },
  {
    id: 3,
    name: "Emeka Okonkwo",
    company: "Green Energy Solutions",
    role: "Managing Director",
    content: "Outstanding legal counsel and support. They helped us navigate complex regulatory requirements and ensured full compliance. The free consultation was incredibly valuable.",
    rating: 5,
    service: "Legal Counseling"
  },
  {
    id: 4,
    name: "Sarah Johnson",
    company: "Digital Marketing Pro",
    role: "Owner",
    content: "The legal templates saved us time and money. Professional, legally sound documents that we can customize for our needs. Excellent resource for small businesses.",
    rating: 5,
    service: "Legal Templates"
  },
  {
    id: 5,
    name: "Kemi Adebayo",
    company: "NGO for Education",
    role: "Executive Director",
    content: "Registering our NGO was a breeze with Nria Legal. They handled all the paperwork and government liaison. Now we can focus on our mission to help children.",
    rating: 5,
    service: "NGO Registration"
  },
  {
    id: 6,
    name: "David Chen",
    company: "Import Export Co.",
    role: "Operations Manager",
    content: "The licensing services were exceptional. They helped us obtain all necessary import/export licenses quickly. Their knowledge of regulatory requirements is impressive.",
    rating: 5,
    service: "Professional Licensing"
  }
];

const Testimonials = () => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            <Quote className="w-4 h-4 mr-2" />
            Client Testimonials
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our satisfied clients have to say 
            about their experience with Nria Legal Service.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    {renderStars(testimonial.rating)}
                    <span className="text-sm text-muted-foreground ml-2">
                      {testimonial.rating}.0
                    </span>
                  </div>

                  {/* Service Tag */}
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    {testimonial.service}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-muted-foreground leading-relaxed">
                    &ldquo;{testimonial.content}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center space-x-3 pt-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-primary font-semibold text-sm">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
            <div className="text-muted-foreground">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">1000+</div>
            <div className="text-muted-foreground">Successful Cases</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">5.0</div>
            <div className="text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24h</div>
            <div className="text-muted-foreground">Response Time</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who trust Nria Legal Service for their legal needs. 
              Get your free consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const element = document.getElementById("contact");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Get Free Consultation
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById("services");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="border border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                View All Services
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials; 