import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBgImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(135deg, hsl(var(--primary) / 0.9), hsl(var(--accent) / 0.8)), url(${heroBgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-secondary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto fade-in">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-primary-foreground mb-6 leading-tight">
            Crafting Digital
            <span className="block text-secondary"> Experiences</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Freelance Developer & Designer specializing in creating beautiful, 
            functional websites and applications that bring your vision to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              onClick={scrollToContact}
              size="lg"
              className="bg-secondary hover:bg-secondary-light text-secondary-foreground font-semibold px-8 py-4 text-lg hover-lift"
            >
              Start Your Project
            </Button>
            <Button href="https://github.com/DeveloperDhiraj1"
              variant="outline"
              size="lg"
              onClick={scrollToAbout}
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-4 text-lg hover-lift"
            >
              <Download className="mr-2 h-5 w-5" />
              View My Work
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto text-primary-foreground/80">
            <div className="slide-up">
              <div className="text-3xl font-bold text-secondary mb-2">10+</div>
              <div className="text-sm uppercase tracking-wide">Projects Completed</div>
            </div>
            <div className="slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="text-3xl font-bold text-secondary mb-2">1+</div>
              <div className="text-sm uppercase tracking-wide">Years Experience</div>
            </div>
            <div className="slide-up" style={{ animationDelay: "0.4s" }}>
              <div className="text-3xl font-bold text-secondary mb-2">100%</div>
              <div className="text-sm uppercase tracking-wide">Client Satisfaction</div>
            </div>
          </div>
        </div>

        <button 
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-primary-foreground/60 hover:text-primary-foreground transition-colors duration-300 animate-bounce"
        >
          <ArrowDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default Hero;