import { Mail, Linkedin, Github, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "n.bhanudurgaprasad2209@gmail.com",
      href: "mailto:n.bhanudurgaprasad2209@gmail.com",
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: "https://linkedin.com/in/bhanu",
    },
    {
      icon: <Github className="w-6 h-6" />,
      label: "GitHub",
      value: "View GitHub Profile",
      href: "https://github.com/bhanu",
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: "Location",
      value: "Bhimavaram, Andhra Pradesh",
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">Get In Touch</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of your vision. Let's connect!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contactInfo.map((item, index) => (
              <Card
                key={index}
                className="p-6 bg-card/50 border-border hover:border-primary transition-all hover:scale-105 hover:glow-primary group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      {item.icon}
                    </div>
                    <div className="flex-1 space-y-1">
                      <h3 className="font-semibold text-foreground">{item.label}</h3>
                      <p className="text-sm text-muted-foreground group-hover:text-primary transition-colors break-all">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div className="flex-1 space-y-1">
                      <h3 className="font-semibold text-foreground">{item.label}</h3>
                      <p className="text-sm text-muted-foreground">{item.value}</p>
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>

          <div className="text-center space-y-6 animate-fade-in">
            <p className="text-lg text-muted-foreground">
              Want to collaborate or have a project in mind?
            </p>
            <Button
              size="lg"
              className="glow-primary"
              asChild
            >
              <a href="mailto:n.bhanudurgaprasad2209@gmail.com">
                Send me an Email
                <Mail className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
