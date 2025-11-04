import { GraduationCap, Code, Users, Lightbulb } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const highlights = [
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "Education",
      description: "B.Tech IT, VIT Bhimavaram (CGPA: 8.39)",
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Technical Skills",
      description: "Java, ReactJS, NodeJS, Python, AI Tools",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Teamwork",
      description: "Collaborative problem-solver",
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Innovation",
      description: "Creative & Adaptable",
    },
  ];

  return (
    <section id="about" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
          </div>

          <div className="space-y-6 text-muted-foreground text-lg leading-relaxed animate-fade-in-up">
            <p>
              I'm a passionate Full Stack Developer and B.Tech IT student at{" "}
              <span className="text-primary font-semibold">
                Vishnu Institute of Technology, Bhimavaram
              </span>
              , currently maintaining a CGPA of 8.39. My journey in software development
              is driven by a deep curiosity for creating innovative solutions that make
              a real impact.
            </p>
            <p>
              With expertise in{" "}
              <span className="text-secondary font-semibold">
                Java, ReactJS, NodeJS, and AI tools
              </span>
              , I specialize in building full-stack applications that combine elegant
              design with powerful functionality. I thrive in collaborative environments
              where I can contribute my problem-solving skills and adaptability to bring
              ideas to life.
            </p>
            <p>
              Beyond coding, I'm passionate about learning new technologies, participating
              in hackathons, and organizing technical events that foster innovation and
              teamwork in the developer community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-scale-in">
            {highlights.map((item, index) => (
              <Card
                key={index}
                className="p-6 text-center space-y-3 bg-card/50 border-border hover:border-primary transition-all hover:scale-105 hover:glow-primary group"
              >
                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
