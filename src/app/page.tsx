import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Testimonials from "@/components/testimonials";
import ContactForm from "@/components/contact-form";
import Footer from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Services />
      <Testimonials />
      
      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              Contact Us
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Get Your Free Consultation
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to get started? Contact us today for a free consultation and let our 
              expert legal team help you with your legal needs.
            </p>
          </div>
          
          <ContactForm />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
                About Us
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Your Trusted Legal Partner in Nigeria
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Nria Legal Service is a leading legal service provider in Nigeria, offering 
                comprehensive legal solutions for businesses and individuals. With years of 
                experience and deep understanding of Nigerian legal framework, we provide 
                expert guidance and support for all your legal needs.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Our team of experienced legal professionals is committed to delivering 
                exceptional service, ensuring compliance, and protecting your interests. 
                We combine traditional legal expertise with modern technology to provide 
                efficient and effective legal solutions.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-2xl font-bold text-primary mb-2">10+</div>
                  <div className="text-muted-foreground">Years Experience</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-secondary mb-2">500+</div>
                  <div className="text-muted-foreground">Happy Clients</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent mb-2">1000+</div>
                  <div className="text-muted-foreground">Successful Cases</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-2">24h</div>
                  <div className="text-muted-foreground">Response Time</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-8 lg:p-12">
                <div className="absolute inset-0 bg-white/80 rounded-2xl"></div>
                <div className="relative z-10 space-y-6">
                  <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
                  <p className="text-muted-foreground">
                    To provide accessible, professional, and comprehensive legal services 
                    that empower Nigerian businesses and individuals to achieve their goals 
                    while ensuring full compliance with Nigerian laws and regulations.
                  </p>
                  
                  <h4 className="text-lg font-semibold text-foreground">Our Values</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>Professional Excellence</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                      <span>Client-Focused Approach</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span>Integrity & Trust</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>Innovation & Technology</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              Resources
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Legal Resources & Education
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Access our comprehensive library of legal resources, guides, and educational 
              materials to help you understand Nigerian business law and compliance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Resource Cards */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-lg">📋</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Services to Sell as a Lawyer
              </h3>
              <p className="text-muted-foreground mb-4">
                Comprehensive guide for legal professionals on services to offer and how to market them effectively.
              </p>
              <button className="text-primary font-medium hover:underline">
                Download PDF →
              </button>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-secondary font-bold text-lg">📚</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Business Compliance Handbook
              </h3>
              <p className="text-muted-foreground mb-4">
                Essential guide for Nigerian businesses on regulatory compliance and legal requirements.
              </p>
              <button className="text-secondary font-medium hover:underline">
                Download PDF →
              </button>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-accent font-bold text-lg">✅</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Startup Legal Checklist
              </h3>
              <p className="text-muted-foreground mb-4">
                Step-by-step checklist for Nigerian startups to ensure legal compliance from day one.
              </p>
              <button className="text-accent font-medium hover:underline">
                Download PDF →
              </button>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-lg">⚖️</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Nigerian Business Law Guide
              </h3>
              <p className="text-muted-foreground mb-4">
                Comprehensive overview of Nigerian business laws and regulations for entrepreneurs.
              </p>
              <button className="text-primary font-medium hover:underline">
                Download PDF →
              </button>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-secondary font-bold text-lg">📝</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Contract Templates
              </h3>
              <p className="text-muted-foreground mb-4">
                Professional contract templates for various business needs, legally vetted and customizable.
              </p>
              <button className="text-secondary font-medium hover:underline">
                Browse Templates →
              </button>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-accent font-bold text-lg">🎓</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Legal Education Courses
              </h3>
              <p className="text-muted-foreground mb-4">
                Online courses and webinars on Nigerian business law and legal compliance.
              </p>
              <button className="text-accent font-medium hover:underline">
                Start Learning →
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <Toaster />
    </div>
  );
}
