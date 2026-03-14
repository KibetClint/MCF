import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";

const About = () => {
  return (
    <div>
      <section className="bg-primary text-primary-foreground py-14 md:py-20">
        <div className="container">
          <div className="max-w-3xl">
            <ScrollReveal>
              <p className="text-secondary/80 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3">About Us</p>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl leading-tight mb-5">
                Building Structured Environments for Adolescent Growth
              </h1>
              <p className="opacity-80 text-base sm:text-lg leading-relaxed">
                My Child my Friend was founded on the belief that young people between 12 and 15 require deliberate, structured intervention to navigate the most critical developmental period of their lives.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-background">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <SectionHeading title="Our Philosophy" centered={false} />
            <div className="space-y-5 text-sm sm:text-base text-foreground leading-relaxed">
              <p>
                We believe that talent without structure is wasted potential. Adolescents are not simply "small adults" — they are navigating identity formation, emotional volatility, peer dynamics, and cognitive development simultaneously. Without structured support, these forces create chaos rather than growth.
              </p>
              <p>
                Our approach integrates clinical psychology principles with performance training methodologies. Every session is designed, not improvised. Every outcome is measured, not assumed.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-muted">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <SectionHeading title="Founded in Clinical Psychology" centered={false} />
            <div className="space-y-5 text-sm sm:text-base text-foreground leading-relaxed">
              <p>
                Our founding team brings backgrounds in clinical psychology, adolescent development, and performance coaching. This is not a sports academy with a mentorship add-on — it is a structured performance institute that uses sport and strategy as vehicles for psychological development.
              </p>
              <p>
                Every programme is designed with safeguarding at its core. We maintain strict professional boundaries, qualified supervision, and transparent communication with parents throughout the process.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-background">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <SectionHeading title="Safeguarding Commitment" centered={false} />
            <div className="space-y-4 text-sm sm:text-base text-foreground leading-relaxed">
              <p>
                The welfare of every young person in our care is our absolute priority. All staff undergo enhanced background checks, and our safeguarding policies exceed industry standards.
              </p>
              <ul className="space-y-3 ml-4">
                {[
                  "Enhanced DBS checks for all staff",
                  "Qualified safeguarding officers on-site",
                  "Transparent parent communication protocols",
                  "Regular policy reviews and staff training",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-secondary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default About;
