import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "Max is an exceptionally dedicated developer who brings clean code, strong problem-solving skills, and a great attitude to every project.",
    author: "Alex Morgan",
    role: "Senior Engineering Lead",
    company: "Aceit Digital Inc",
    rating: 5,
  },
  {
    quote: "Working with Max on full-stack applications was seamless. His attention to detail in UI/UX and API design made a huge difference.",
    author: "Jordan Lee",
    role: "Full-Stack Developer",
    company: "Peer Collaborator",
    rating: 5,
  },
  {
    quote: "A fast learner who proactively explores modern tech stacks and consistently delivers reliable, high-performance features.",
    author: "Taylor Smith",
    role: "Project Mentor",
    company: "Software Academy",
    rating: 5,
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Endorsements
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            What people
            <span className="font-serif italic font-normal text-white"> say about me</span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Feedback and recommendations from peers, leads, and mentors I've worked alongside.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="glass p-8 rounded-2xl relative flex flex-col justify-between animate-fade-in glow-border"
              style={{ animationDelay: `${(idx + 1) * 150}ms` }}
            >
              <div>
                <Quote className="w-8 h-8 text-primary/40 mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground/90 italic leading-relaxed mb-6">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-border/50 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">
                  {item.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm">{item.author}</h4>
                  <p className="text-xs text-muted-foreground">{item.role} · {item.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};