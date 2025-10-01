import { Code, Palette, Zap, Users } from "lucide-react";
import headshotImage from "@/assets/headshot.jpg";

const About = () => {
  const features = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, scalable code that stands the test of time."
    },
    {
      icon: Palette,
      title: "Creative Design",
      description: "Bringing artistic vision and user-centered design to every project."
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Meeting deadlines without compromising on quality or attention to detail."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients to ensure their vision becomes reality."
    }
  ];

  return (
    <section id="about" className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="fade-in">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-2xl"></div>
              <img 
                src={headshotImage}
                alt="Dhiraj Singh - Professional headshot"
                className="relative w-full max-w-md mx-auto rounded-2xl shadow-elegant hover-lift"
              />
            </div>
          </div>

          {/* Content Side */}
          <div className="slide-up">
            <div className="mb-6">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                About Me
              </h2>
              <div className="w-20 h-1 bg-primary rounded-full mb-6"></div>
            </div>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                Hi, I'm Dhiraj Singh, a passionate freelance developer and designer with over 1 years 
                of experience creating digital solutions that make a difference. I specialize in 
                building modern web applications and crafting beautiful user experiences.
              </p>
              
              <p>
                My journey started with a curiosity for how things work on the web, and it has 
                evolved into a career dedicated to helping businesses and individuals establish 
                their digital presence with style and functionality.
              </p>

              <p>
                When I'm not coding or designing, you'll find me exploring new technologies, 
                contributing to open-source projects, or enjoying a good cup of coffee while 
                sketching out ideas for the next big project.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
              {features.map((feature, index) => (
                <div 
                  key={feature.title}
                  className="flex items-start space-x-4 slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;