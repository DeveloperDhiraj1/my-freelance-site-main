import { Monitor, Smartphone, Brush, Search, Cog, Headphones } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Monitor,
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies like React, TypeScript, and Node.js.",
      features: ["Responsive Design", "Performance Optimization", "SEO Friendly", "Modern Frameworks"]
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Cross-platform mobile applications that provide seamless user experiences across all devices.",
      features: ["React Native", "Cross-Platform", "App Store Ready", "Native Performance"]
    },
    {
      icon: Brush,
      title: "UI/UX Design",
      description: "Beautiful, intuitive designs that focus on user experience and conversion optimization.",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"]
    },
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Comprehensive SEO strategies to improve your website's visibility and search rankings.",
      features: ["Keyword Research", "Technical SEO", "Content Strategy", "Analytics Setup"]
    },
    {
      icon: Cog,
      title: "Maintenance & Support",
      description: "Ongoing maintenance, updates, and technical support to keep your digital assets running smoothly.",
      features: ["Regular Updates", "Security Monitoring", "Performance Tuning", "24/7 Support"]
    },
    {
      icon: Headphones,
      title: "Consultation",
      description: "Strategic consultation to help you make informed decisions about your digital transformation.",
      features: ["Technology Audit", "Strategy Planning", "Best Practices", "Growth Roadmap"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Services
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            I offer a comprehensive range of services to help you achieve your digital goals, 
            from initial concept to ongoing support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="group hover-lift card-gradient border-border/50 slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-display text-foreground">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </CardDescription>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;