import SectionHeading from "@/components/SectionHeading";

const Contact = () => {
  return (
    <div>
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container max-w-3xl">
          <p className="text-sage-light text-sm font-medium tracking-widest uppercase mb-4">Contact</p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight mb-6">
            Get In Touch
          </h1>
          <p className="opacity-80 text-lg leading-relaxed">
            Whether you're a parent interested in the programme, a school exploring partnerships, or a professional seeking collaboration — we'd like to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <SectionHeading title="Register Interest" centered={false} />
              <form
                onSubmit={(e) => e.preventDefault()}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your full name"
                    className="w-full rounded-md border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="your@email.com"
                    className="w-full rounded-md border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contact-role" className="block text-sm font-medium text-foreground mb-1.5">
                    I am a...
                  </label>
                  <select
                    id="contact-role"
                    className="w-full rounded-md border border-border bg-card px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="parent">Parent / Guardian</option>
                    <option value="school">School Administrator</option>
                    <option value="professional">Youth Professional</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell us about your interest..."
                    className="w-full rounded-md border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-md bg-primary text-primary-foreground py-3 text-sm font-semibold transition-colors hover:bg-navy-light"
                >
                  Submit
                </button>
              </form>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="font-heading text-xl text-foreground mb-3">Email</h3>
                <p className="text-muted-foreground">info@papiinstitute.com</p>
              </div>
              <div>
                <h3 className="font-heading text-xl text-foreground mb-3">Response Time</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We aim to respond to all enquiries within 48 hours during business days. For urgent safeguarding concerns, please mark your subject line accordingly.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-xl text-foreground mb-3">For Schools</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  If you represent an educational institution interested in partnership discussions, please use the contact form and select "School Administrator" — we'll arrange a dedicated consultation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
