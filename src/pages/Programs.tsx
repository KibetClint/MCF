import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";

const faqs = [
  {
    q: "Who is this program for?",
    a: "Pre-teens and adolescents aged 12–15 who would benefit from structured emotional, cognitive, and performance development — regardless of current academic or sporting ability.",
  },
  {
    q: "Who is it not for?",
    a: "This is not a talent identification programme or sports academy. It is not designed for young people seeking elite football pathways. It is a developmental institute focused on character, discipline, and decision-making.",
  },
  {
    q: "What level of football skill is required?",
    a: "No specific skill level is required. Football is used as a vehicle for teaching composure, teamwork, and decision-making — not as a talent pathway.",
  },
  {
    q: "Is this therapy?",
    a: "No. While our approach is informed by clinical psychology, we are a performance institute, not a therapeutic service. If clinical intervention is indicated, we will refer appropriately.",
  },
  {
    q: "How many students per cohort?",
    a: "Each cohort is capped at 50 students to ensure quality of delivery, adequate supervision, and meaningful individual development.",
  },
];

const eligibility = [
  "Aged 12–15 at time of enrolment",
  "Parent or guardian consent required",
  "Commitment to full 12-week programme",
  "No specific academic or sporting prerequisites",
  "Willingness to engage in all three training disciplines",
];

const Programs = () => {
  return (
    <div>
      <section className="bg-primary text-primary-foreground py-14 md:py-20">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <p className="text-secondary/80 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3">Programs</p>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl leading-tight mb-5">
              12-Week Structured Performance Programme
            </h1>
            <p className="opacity-80 text-base sm:text-lg leading-relaxed">
              A cohort-based intensive programme integrating socio-emotional workshops, football performance labs, and chess cognitive training.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-background">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <SectionHeading title="Programme Structure" centered={false} />
            <div className="space-y-5 text-sm sm:text-base text-foreground leading-relaxed">
              <p>
                The programme runs over 12 weeks in a cohort model. Each cohort consists of up to 50 students who progress through the four developmental stages together, building peer accountability and shared growth.
              </p>
              <div className="bg-muted rounded-lg p-5 md:p-7 space-y-3">
                <h3 className="font-heading text-lg sm:text-xl">Weekly Commitment</h3>
                <ul className="space-y-2 text-xs sm:text-sm">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 w-2 h-2 rounded-full bg-secondary shrink-0" />
                    <span>1× Socio-Emotional & Mental Workshop (90 minutes)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 w-2 h-2 rounded-full bg-secondary shrink-0" />
                    <span>1× Football Performance Lab (120 minutes)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 w-2 h-2 rounded-full bg-secondary shrink-0" />
                    <span>1× Chess Cognitive Training (60 minutes)</span>
                  </li>
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-muted">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <SectionHeading title="Eligibility Criteria" centered={false} />
            <div className="space-y-3">
              {eligibility.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-secondary mt-0.5 shrink-0" />
                  <span className="text-sm sm:text-base text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-background">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <SectionHeading title="Application Process" centered={false} />
            <div className="space-y-5 text-sm sm:text-base text-foreground leading-relaxed">
              <ol className="space-y-3 list-decimal list-inside">
                <li>Download the Parent Brief to understand our approach</li>
                <li>Complete the Register Interest form</li>
                <li>Attend a parent orientation session (virtual or in-person)</li>
                <li>Submit a formal application during the enrollment window</li>
                <li>Receive confirmation of cohort placement</li>
              </ol>
              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <Link
                  to="/parent-brief"
                  className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold transition-colors hover:opacity-90"
                >
                  Download Parent Brief
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-md border border-border text-foreground px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
                >
                  Register Interest
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-muted">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <SectionHeading title="Frequently Asked Questions" centered={false} />
          </ScrollReveal>
          <div className="space-y-5">
            {faqs.map((faq, i) => (
              <ScrollReveal key={faq.q} delay={i * 0.06}>
                <div className="border-b border-border pb-5 last:border-b-0">
                  <h3 className="font-heading text-base sm:text-lg text-foreground mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">{faq.a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;
