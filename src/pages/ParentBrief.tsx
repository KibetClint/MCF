import { CheckCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const briefPoints = [
  "Our institutional philosophy and approach",
  "The four-stage developmental framework explained",
  "Programme structure and weekly commitment",
  "What to expect as a parent",
  "Safeguarding policies and procedures",
  "How to register interest for the next cohort",
];

const ParentBrief = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-14 px-4 pt-10">
        <div className="max-w-lg w-full">
          <ScrollReveal>
            <div className="text-center mb-8">
              <p className="text-secondary text-xs sm:text-sm font-medium tracking-widest uppercase mb-2">
                Free Download
              </p>
              <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl text-foreground mb-3">
                The Adolescent Performance Brief
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                A comprehensive overview of our structured approach to
                adolescent development. Designed for parents considering the
                programme.
              </p>
            </div>

            <div className="mb-7 space-y-2.5">
              <h2 className="font-heading text-base sm:text-lg text-foreground">
                What's inside:
              </h2>
              {briefPoints.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle
                    size={16}
                    className="text-secondary mt-0.5 shrink-0"
                  />
                  <span className="text-xs sm:text-sm text-foreground">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="bg-card border border-border rounded-lg p-5 md:p-7 space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs sm:text-sm font-medium text-foreground mb-1.5">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs sm:text-sm font-medium text-foreground mb-1.5">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-primary text-primary-foreground py-2.5 text-sm font-semibold transition-colors hover:opacity-90">
                Download the Brief
              </button>
              <p className="text-xs text-muted-foreground text-center">
                We respect your privacy. No spam, ever.
              </p>
            </form>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ParentBrief;
