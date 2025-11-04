import { Trophy, Award, Users, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Achievements = () => {
  const achievements = [
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Hackathon Winner",
      description: "First place in college-level hackathon for innovative AI solution",
      badge: "1st Place",
      color: "primary",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Smart India Hackathon",
      description: "Finalist in national-level Smart India Hackathon competition",
      badge: "Finalist",
      color: "secondary",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Technical Event Organizer",
      description: "Led organization of multiple technical workshops and coding events",
      badge: "Leadership",
      color: "primary",
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Academic Excellence",
      description: "Consistent academic performance with CGPA of 8.39",
      badge: "Excellence",
      color: "secondary",
    },
  ];

  return (
    <section id="achievements" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">
              Achievements & Recognition
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Milestones that reflect my passion for innovation and excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className="p-8 bg-card/50 border-border hover:border-primary transition-all hover:scale-105 hover:glow-primary group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center ${
                      achievement.color === "primary"
                        ? "bg-primary/10 text-primary"
                        : "bg-secondary/10 text-secondary"
                    } group-hover:scale-110 transition-transform`}
                  >
                    {achievement.icon}
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xl font-bold text-foreground">
                        {achievement.title}
                      </h3>
                      <Badge
                        variant="secondary"
                        className={
                          achievement.color === "primary"
                            ? "bg-primary/10 text-primary"
                            : "bg-secondary/10 text-secondary"
                        }
                      >
                        {achievement.badge}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">{achievement.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
