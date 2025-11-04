import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-gradient mb-2">N Bhanu Durga Prasad</h3>
              <p className="text-muted-foreground">
                Full Stack Developer | Problem Solver
              </p>
            </div>

            <div className="flex gap-6">
              <a
                href="https://github.com/bhanu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href="https://linkedin.com/in/bhanu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:n.bhanudurgaprasad2209@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

          <div className="text-center text-muted-foreground text-sm">
            <p className="flex items-center justify-center gap-2 flex-wrap">
              <span>© {currentYear} Bhanu Durga Prasad Nomula. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="flex items-center gap-1">
                Built with <Heart className="w-4 h-4 text-primary fill-primary" /> using
                React & Tailwind
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
