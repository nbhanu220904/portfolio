import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const Skills = () => {
  const skillCategories = [
    {
      category: "Languages",
      skills: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
    },
    {
      category: "Frontend",
      skills: ["ReactJS", "Tailwind CSS", "HTML/CSS", "EJS", "Responsive Design"],
    },
    {
      category: "Backend",
      skills: ["NodeJS", "Express", "RESTful APIs", "Authentication"],
    },
    {
      category: "Databases",
      skills: ["MongoDB", "PostgreSQL", "MySQL", "Database Design"],
    },
    {
      category: "Tools & Cloud",
      skills: ["Git", "GitHub", "AWS", "Docker", "Vercel"],
    },
    {
      category: "AI & Others",
      skills: ["AI Integration", "Problem Solving", "Team Leadership", "Agile"],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">
              Skills & Technologies
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable applications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <Card
                key={index}
                className="p-6 bg-card/50 border-border hover:border-primary transition-all hover:scale-105 hover:glow-primary animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in">
            <p className="text-muted-foreground">
              Always learning and exploring new technologies to stay at the cutting edge
              of web development
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
