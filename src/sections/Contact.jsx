import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/Button";

export const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Let's build something
            <span className="font-serif italic font-normal text-white"> great together.</span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Have a project in mind, a question, or an opportunity? Feel free to reach out directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          {/* Contact Details */}
          <div className="space-y-6">
            <div className="glass p-8 rounded-2xl glow-border space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Contact Information</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm always excited to connect with other developers, collaborate on open-source, or discuss new software opportunities.
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:maxgdyson@gmail.com"
                  className="flex items-center gap-4 text-foreground hover:text-primary transition-colors p-3 rounded-xl hover:bg-surface/50"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider block">Email</span>
                    <span className="font-medium text-sm sm:text-base">maxgdyson@gmail.com</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-foreground p-3 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider block">Location</span>
                    <span className="font-medium text-sm sm:text-base">Available Worldwide (Remote)</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-border/50">
                <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-3">Connect on Social</span>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/2023317MaxDyson"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass hover:bg-primary/20 hover:text-primary transition-colors"
                  >
                    <FaGithub className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="p-3 rounded-full glass hover:bg-primary/20 hover:text-primary transition-colors"
                  >
                    <FaLinkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass p-8 rounded-2xl glow-border">
            <h3 className="text-2xl font-bold text-foreground mb-6">Send a Message</h3>
            {submitted ? (
              <div className="p-8 text-center space-y-4 animate-fade-in">
                <CheckCircle2 className="w-12 h-12 text-primary mx-auto" />
                <h4 className="text-xl font-bold text-foreground">Message Sent!</h4>
                <p className="text-muted-foreground">Thank you for reaching out. I'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-border/60 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-border/60 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Your Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Tell me about your project or inquiry..."
                    className="w-full px-4 py-3 rounded-xl bg-surface border border-border/60 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>

                <Button size="lg" className="w-full justify-center">
                  Send Message <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Max Dyson. Built with React &amp; Tailwind CSS.</p>
        </div>
      </div>
    </section>
  );
};