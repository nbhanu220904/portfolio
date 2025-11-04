import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import stackAiImage from "@/assets/stackai-project.jpg";
import adminDashboardImage from "@/assets/admin-dashboard.jpg";
import complaintsSystemImage from "@/assets/complaints-system.jpg";

const Projects = () => {
  const projects = [
    {
      title: "StackAI",
      description:
        "All-in-one AI application featuring multiple AI models, chat interfaces, and intelligent automation. Built with modern web technologies for seamless user experience.",
      image: stackAiImage,
      tech: ["ReactJS", "PostgreSQL", "AI APIs", "Tailwind CSS"],
      github: "https://github.com/bhanu/stackai",
      demo: "https://stackai.demo",
    },
    {
      title: "Student Admin Dashboard",
      description:
        "Comprehensive MERN-based student management system with real-time data visualization, user management, and analytics. Features intuitive UI for efficient administration.",
      image: adminDashboardImage,
      tech: ["MongoDB", "Express", "ReactJS", "NodeJS", "Chart.js"],
      github: "https://github.com/bhanu/admin-dashboard",
      demo: "https://admin-dashboard.demo",
    },
    {
      title: "VIT Complaints System",
      description:
        "College complaint management platform built with EJS and MongoDB. Streamlines issue reporting and tracking with category filters and status management.",
      image: complaintsSystemImage,
      tech: ["EJS", "MongoDB", "NodeJS", "Express"],
      github: "https://github.com/bhanu/vit-complaints",
      demo: "https://vit-complaints.demo",
    },
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Here are some of my recent projects showcasing my skills in full-stack
              development and AI integration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden bg-card/50 border-border hover:border-primary transition-all hover:scale-105 hover:glow-primary group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-primary text-primary hover:bg-primary/10"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" className="flex-1 glow-primary" asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>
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

export default Projects;
