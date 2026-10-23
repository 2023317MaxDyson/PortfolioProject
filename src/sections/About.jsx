import { Code2, Lightbulb, Rocket, Users } from "lucide-react";


const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing clean, organized, and maintainable code that is easy to understand and build on."
  },

  {
    icon: Rocket,
    title: "Performance",
    description: "Building fast, responsive, and efficient applications that provide a smooth user experience."
  },

  {
    icon: Users,
    title: "Collaboration",
    description: "Working effectively with others to share ideas, solve problems, and create better solutions."
  },

  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Exploring new technologies and creative approaches to turn ideas into practical solutions."
  }
]

export const About = () => {

  return <section id="about" className="py-32 relative overflow-hidden ">
    <div className="container mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Column */}
        <div className="space-y-8">
          <div className="animate-fade-in">
            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
            Turning ideas into
            <span className="font-serif italic font-normal text-white">
              {" "}
              digital experiences.
            </span>
          </h2>
          <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a software development student passionate about creating
              modern, responsive, and user-focused applications. I enjoy
              turning ideas into practical solutions while continuously
              learning and improving my skills.
            </p>
          </div>
          <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
            <p className="text-lg font-medium italic text-foreground">
              My mission is to create thoughtful digital solutions that combine
              clean code, creative ideas, and great user experiences while
              continuously growing as a developer.
            </p>
          </div>
        </div>
        {/* Right Column - Highlights */}
        <div className="grid sm:grid-cols-2 gap-6">
         {highlights.map((item, idx) => (
          <div key={idx} className="glass p-6 rounded-2xl animate-fade-in" 
          style={{animationDelay: `${idx + 1}ms`}}> 
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 ">
              <item.icon className="w-6 h-6 text-primary"/>
              </div>
            <h3 className="text-lg font-semibold mb-2"> {item.title}</h3>
            <p className="text-sm text-muted-foreground"> {item.description}</p>
          </div>
         ))}
        </div>
      </div>
    </div>
  </section>;
};