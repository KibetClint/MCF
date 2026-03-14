import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";

const Contact = () => {
  return (
    <div>
      <section className="bg-primary text-primary-foreground py-14 md:py-20">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <p className="text-secondary/80 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3">Contact</p>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl leading-tight mb-5">
              Get In Touch
            </h1>
            <p className="opacity-80 text-base sm:text-lg leading-relaxed">
              Whether you're a parent interested in the programme, a school exploring partnerships, or a professional seeking collaboration — we'd like to hear from you.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-background">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <ScrollReveal>
              <div>
                <SectionHeading title="Register Interest" centered={false} />
                <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs sm:text-sm font-medium text-foreground mb-1.5">Full Name</label>
                    <input id="contact-name" type="text" placeholder="Your full name" className="w-full rounded-md border border-border bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" required />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs sm:text-sm font-medium text-foreground mb-1.5">Email Address</label>
                    <input id="contact-email" type="email" placeholder="your@email.com" className="w-full rounded-md border border-border bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" required />
                  </div>
                  <div>
                    <label htmlFor="contact-role" className="block text-xs sm:text-sm font-medium text-foreground mb-1.5">I am a...</label>
                    <select id="contact-role" className="w-full rounded-md border border-border bg-card px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                      <option value="parent">Parent / Guardian</option>
                      <option value="school">School Administrator</option>
                      <option value="professional">Youth Professional</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs sm:text-sm font-medium text-foreground mb-1.5">Message</label>
                    <textarea id="contact-message" rows={4} placeholder="Tell us about your interest..." className="w-full rounded-md border border-border bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
                  </div>
                  <button type="submit" className="w-full rounded-md bg-primary text-primary-foreground py-2.5 text-sm font-semibold transition-colors hover:opacity-90">
                    Submit
                  </button>
                </form>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="space-y-7">
                <div>
                  <h3 className="font-heading text-lg sm:text-xl text-foreground mb-2">Email</h3>
                  <p className="text-sm text-muted-foreground">info@mychildmyfriend.com</p>
                </div>
                <div>
                  <h3 className="font-heading text-lg sm:text-xl text-foreground mb-2">Response Time</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    We aim to respond to all enquiries within 48 hours during business days. For urgent safeguarding concerns, please mark your subject line accordingly.
                  </p>
                </div>
                <div>
                  <h3 className="font-heading text-lg sm:text-xl text-foreground mb-2">For Schools</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    If you represent an educational institution interested in partnership discussions, please use the contact form and select "School Administrator" — we'll arrange a dedicated consultation.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
