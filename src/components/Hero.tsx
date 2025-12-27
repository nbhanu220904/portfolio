import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBackground from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `url(${heroBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          <div className="space-y-4">
            <p className="text-secondary text-lg font-medium animate-fade-in">
              Hi, my name is
            </p>
            <h1 className="text-5xl md:text-7xl font-bold text-gradient animate-scale-in">
              Bhanu Durga Prasad Nomula
            </h1>
            <p className="text-2xl md:text-4xl text-muted-foreground animate-fade-in">
              Full Stack Developer | Turning Ideas into Interactive Realities
            </p>
          </div>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in">
            B.Tech IT student passionate about building innovative web applications
            with modern technologies. Specialized in ReactJS, NodeJS, and AI integration.
          </p>

          <div className="flex flex-wrap gap-4 justify-center animate-fade-in">
            <Button
              size="lg"
              className="glow-primary group"
              onClick={() => scrollToSection("#projects")}
            >
              View Projects
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
              onClick={() => scrollToSection("#contact")}
            >
              Contact Me
            </Button>
          </div>

          <div className="flex gap-6 justify-center pt-8 animate-fade-in">
            <a
              href="https://github.com/nbhanu220904/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
            >
              <Github size={28} />
            </a>
            <a
              href="https://www.linkedin.com/in/nomula-bhanu-durga-prasad"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="mailto:n.bhanudurgaprasad2209@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
            >
              <Mail size={28} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
