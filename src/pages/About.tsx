import SectionHeading from "@/components/SectionHeading";

const About = () => {
  return (
    <div>
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl">
            <p className="text-sage-light text-sm font-medium tracking-widest uppercase mb-4">About PAPI</p>
            <h1 className="font-heading text-4xl md:text-5xl leading-tight mb-6">
              Building Structured Environments for Adolescent Growth
            </h1>
            <p className="opacity-80 text-lg leading-relaxed">
              The Pre-Teens And Adolescents Performance Institute was founded on the belief that young people between 12 and 15 require deliberate, structured intervention to navigate the most critical developmental period of their lives.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container max-w-3xl">
          <SectionHeading title="Our Philosophy" centered={false} />
          <div className="space-y-6 text-foreground leading-relaxed">
            <p>
              We believe that talent without structure is wasted potential. Adolescents are not simply "small adults" — they are navigating identity formation, emotional volatility, peer dynamics, and cognitive development simultaneously. Without structured support, these forces create chaos rather than growth.
            </p>
            <p>
              Our approach integrates clinical psychology principles with performance training methodologies. Every session is designed, not improvised. Every outcome is measured, not assumed.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="container max-w-3xl">
          <SectionHeading title="Founded in Clinical Psychology" centered={false} />
          <div className="space-y-6 text-foreground leading-relaxed">
            <p>
              Our founding team brings backgrounds in clinical psychology, adolescent development, and performance coaching. This is not a sports academy with a mentorship add-on — it is a structured performance institute that uses sport and strategy as vehicles for psychological development.
            </p>
            <p>
              Every programme is designed with safeguarding at its core. We maintain strict professional boundaries, qualified supervision, and transparent communication with parents throughout the process.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container max-w-3xl">
          <SectionHeading title="Safeguarding Commitment" centered={false} />
          <div className="space-y-4 text-foreground leading-relaxed">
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
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-sage shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
