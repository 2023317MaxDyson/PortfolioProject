const experiences = [{
  period: "Jan 2025 - Apr 2025",
  role: "Frontend Developer",
  company: "Aceit Digital Inc",
  description: "Developed admin and business dashboards, optimizing the display of platform data and user activities. Implemented secure authentication workflows, integrated RESTful APIs, and collaborated with backend developers to ensure reliable data flow, error handling, and effective solutions to technical issues.",
  technology: ["React, CSS, Node.js, Express.js"],
  current: false
}
]

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Experience &amp;
            <span className="font-serif italic font-normal text-white"> Growth</span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Professional roles and hands-on software development experience building production-ready applications.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          {experiences.map((exp, idx) => (
            <div key={idx} className="glass p-8 rounded-2xl relative overflow-hidden animate-fade-in glow-border">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                </div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-surface text-muted-foreground border border-border/50 self-start sm:self-auto">
                  {exp.period}
                </span>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">{exp.description}</p>
              <div className="flex flex-wrap gap-2">
                {exp.technology.flatMap(t => t.split(',')).map((tech, tIdx) => (
                  <span key={tIdx} className="px-3 py-1 rounded-full bg-surface text-xs font-medium border border-border/50 text-secondary-foreground">
                    {tech.trim()}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};