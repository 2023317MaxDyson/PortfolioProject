import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const projects = [
  {
    title: "SimpleCal",
    description: "SimpleCal is a React-based calendar app that lets users view, search, and filter events by category. It highlights event days, supports month navigation, and displays event details in a clean, simple interface designed for quick scheduling and organization.",
    image: "projects/SimpleCalPicture.png",
    tags: ["React", "SCSS", "MongoDB", "NodeJS", "ExpressJS"],
    link: "#",
    github: "https://github.com/2023317MaxDyson/SimpleCal",
  },

  {
    title: "Student Information Management System",
    description: "Secure web app for managing student records with login and CRUD functionality.",
    image: "#",
    tags: ["PHP", "HTML", "Tailwind CSS", "MySQL"],
    link: "#",
    github: "#",
  },

  
  {
    title: "ReactFakeStore",
    description: "SimpleCal is a React-based calendar app that lets users view, search, and filter events by category. It highlights event days, supports month navigation, and displays event details in a clean, simple interface designed for quick scheduling and organization.",
    image: "#",
    tags: ["React", "Bootstrap"],
    link: "#",
    github: "#",
  },
  
  

];

export const Projects = () => {
  return <section id="projects" className="py-32 relative overflow-hidden ">
    {/* Bg glows */}
    <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl " />
    <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl " />
    <div className="container mx-auto px-6 relative z-10">
      {/* Section Header */}
      <div classNmae="text-center mx-auto max-w-3xl mb-16">
        <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in ">
          Featured Work
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground  ">
          Projects that
          <span className="font-serif italic font-normal text-white">
            {" "}
            solve real problems.</span>
        </h2>
        <p className="text-muted-foreground animate-fade-in animation-delay-200">
          A collection of applications I've built to solve practical problems,
          strengthen my development skills, and create simple, user-friendly
          experiences with modern web technologies.
        </p>
      </div>
      {/* Projects Grid*/}
      <div className="grid md: grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <div key={idx}
            className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
            style={{ animationDelay: `${idx + 1}ms` }}>
            {/* Image */}
            <div className="relative overflow-hidden aspect-video">
              <img src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-tranform duration-700 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50 
                to-transparent opacity-60"/>
              {/* Overlay Links  */}
              <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a href={project.link} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                  <ArrowUpRight className="w-5 h-5" />
                </a>

                <a href={project.github} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                  <FaGithub className="w-5 h-5" />
                </a>
              </div>
            </div>
            {/* Content */}
            <div className="p-6 space-y-4 ">
              <div className="flex items-start justify-between">
              <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
              <ArrowUpRight
              className="w-5 h-5
              text-muted-foreground group-hover:text-primary
              group-hover:translate-x-1
              group-hover:-translate-y-1 transition-all
              " />
              </div>
              <p className="text-muted-foreground text-sm">{project.description}</p>
              <div className="flex flex-wrap gap-2"> {project.tags.map((tag,tagIdx) => (
                <span className="px-4 py-1.5 rounded-full bg-surface text-xs 
                font-medium border border-border/50  
                hover:border-prijmary/50 hover:text-primary 
                transition-all duration-300"
                > {tag} </span>
              ))} </div>
            </div>
          </div>
        ))}
      </div>
{/* View All CTA */}
<div classNmae="text-center mt-12 animate-fade-in animation-delay-500">
<AnimatedBorderButton> 
  View All Projects
  <ArrowUpRight className="w-5 h-5"/>
</AnimatedBorderButton> 
</div>
    </div>
  </section>
};