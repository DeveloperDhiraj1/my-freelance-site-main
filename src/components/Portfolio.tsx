import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import project1Image from "@/assets/project-1.jpg";
import project2Image from "@/assets/project-2.jpg";
import project3Image from "@/assets/project-3.jpg";

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Dashboard",
      description: "A comprehensive admin dashboard for managing online stores with real-time analytics, inventory management, and customer insights.",
      image: project1Image,
      tags: ["React", "TypeScript", "Tailwind CSS", "Chart.js"],
      demoUrl: "https://docs.nxtbn.com/",
      githubUrl: "https://github.com/nxtbn-com/nxtbn?tab=readme-ov-file"
    },
    {
      id: 2,
      title: "Mobile Banking App",
      description: "Modern mobile banking application with secure transactions, budget tracking, and intuitive user experience.",
      image: project2Image,
      tags: ["React Native", "Node.js", "MongoDB", "Express"],
      demoUrl: "https://openmf.github.io/mobileapps.github.io/",
      githubUrl: "https://github.com/DeveloperDhiraj1"
    },
    {
      id: 3,
      title: "Brand Identity System",
      description: "Complete brand identity and design system for a tech startup, including logo design, color palette, and guidelines.",
      image: project3Image,
      tags: ["Figma", "Adobe Creative Suite", "Brand Design", "Design System"],
      demoUrl: "#",
      githubUrl: "https://github.com/DeveloperDhiraj1"
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Portfolio
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A showcase of my recent work, featuring projects that demonstrate my expertise 
            in web development, mobile apps, and design.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id}
              className="group overflow-hidden hover-lift border-border/50 slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <Button 
                    size="sm"
                    variant="secondary"
                    className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                    onClick={() => window.open(project.demoUrl, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                  <Button 
                    size="sm"
                    variant="outline"
                    className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 border-white text-white hover:bg-white hover:text-primary"
                    onClick={() => window.open(project.githubUrl, '_blank')}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 fade-in">
          <Button 
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4"
            onClick={() => window.open("#", '_blank')}
          >
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;