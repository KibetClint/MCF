import { Heart, Building2, Clock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";

const monetaryTiers = [
  {
    name: "Supporter",
    amount: "R250",
    frequency: "once-off or monthly",
    description: "Helps provide learning materials for one young person in the programme.",
  },
  {
    name: "Champion",
    amount: "R1,000",
    frequency: "once-off or monthly",
    description: "Sponsors a young person's full participation in one week of structured training.",
  },
  {
    name: "Patron",
    amount: "R5,000",
    frequency: "once-off or quarterly",
    description: "Covers the cost of a full 12-week programme placement for one adolescent.",
  },
];

const partnershipTypes = [
  {
    title: "Programme Sponsorship",
    description: "Fund an entire cohort or specific training discipline. Your brand is associated with measurable youth development outcomes.",
  },
  {
    title: "Venue & Equipment",
    description: "Provide training venues, sports equipment, chess sets, or workshop materials to support programme delivery.",
  },
  {
    title: "Professional Services",
    description: "Offer pro-bono legal, marketing, accounting, or consulting services to strengthen our operational capacity.",
  },
];

const volunteerRoles = [
  {
    title: "Workshop Facilitator",
    description: "Support the delivery of socio-emotional workshops alongside our qualified facilitators. Ideal for psychology students or social workers.",
    commitment: "3–4 hours per week for 12 weeks",
  },
  {
    title: "Football Lab Assistant",
    description: "Assist coaches during performance lab sessions with supervision, encouragement, and logistical support.",
    commitment: "2–3 hours per week",
  },
  {
    title: "Mentor",
    description: "Be paired with a small group of participants as a consistent, supportive adult figure throughout the programme.",
    commitment: "2 hours per week for 12 weeks",
  },
  {
    title: "Admin & Events Support",
    description: "Help with event coordination, parent communication, registration, and general programme administration.",
    commitment: "Flexible hours",
  },
];

const Donations = () => {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-14 md:py-20">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <p className="text-secondary/80 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3">
              Support Our Mission
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl leading-tight mb-4">
              Invest in the Next Generation
            </h1>
            <p className="opacity-80 text-base sm:text-lg leading-relaxed max-w-xl">
              Every contribution — financial, professional, or personal — directly supports structured development for young people who need it most.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Monetary Donations */}
      <section className="py-14 md:py-20 bg-background">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              title="Monetary Donations"
              subtitle="Your financial support funds programme placements, materials, and qualified facilitation for adolescents aged 12–15."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {monetaryTiers.map((tier, i) => (
              <ScrollReveal key={tier.name} delay={i * 0.1}>
                <div className="bg-card rounded-lg border border-border p-6 md:p-8 hover:shadow-lg transition-shadow h-full flex flex-col">
                  <Heart size={20} className="text-accent mb-3" />
                  <h3 className="font-heading text-xl sm:text-2xl text-foreground mb-1">{tier.name}</h3>
                  <p className="text-2xl sm:text-3xl font-heading text-primary mb-1">{tier.amount}</p>
                  <p className="text-xs text-muted-foreground mb-4">{tier.frequency}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{tier.description}</p>
                  <button className="mt-6 w-full rounded-md bg-primary text-primary-foreground py-2.5 text-sm font-semibold transition-colors hover:opacity-90">
                    Donate {tier.amount}
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Sponsorships */}
      <section className="py-14 md:py-20 bg-muted">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              title="Corporate Sponsorships & Partnerships"
              subtitle="Align your organisation with meaningful, measurable youth development outcomes."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {partnershipTypes.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.1}>
                <div className="border-t-2 border-accent pt-6 h-full">
                  <Building2 size={20} className="text-accent mb-3" />
                  <h3 className="font-heading text-lg sm:text-xl text-foreground mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.3}>
            <div className="text-center mt-10">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md bg-accent text-accent-foreground px-6 py-3 text-sm font-semibold transition-colors hover:opacity-90"
              >
                Discuss a Partnership
                <ChevronRight size={16} className="ml-1" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Volunteering */}
      <section className="py-14 md:py-20 bg-background">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              title="Give Your Time — Volunteer"
              subtitle="Our programmes rely on dedicated volunteers who share our commitment to structured adolescent development."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {volunteerRoles.map((role, i) => (
              <ScrollReveal key={role.title} delay={i * 0.08}>
                <div className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-shadow h-full">
                  <Clock size={18} className="text-secondary mb-2" />
                  <h3 className="font-heading text-lg sm:text-xl text-foreground mb-2">{role.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{role.description}</p>
                  <p className="text-xs font-medium text-primary">{role.commitment}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-20 bg-primary text-primary-foreground">
        <div className="container text-center max-w-xl">
          <ScrollReveal>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl mb-4">Every Contribution Counts</h2>
            <p className="opacity-80 text-sm sm:text-base mb-8">
              Whether you donate R250, sponsor a cohort, or volunteer your Saturday mornings — you're directly shaping the future of a young person.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md bg-secondary text-secondary-foreground px-6 py-3 text-sm font-semibold transition-all hover:opacity-90"
              >
                Get Involved
              </Link>
              <Link
                to="/parent-brief"
                className="inline-flex items-center justify-center rounded-md border border-primary-foreground/30 text-primary-foreground px-6 py-3 text-sm font-medium transition-all hover:bg-primary-foreground/10"
              >
                Learn About Our Programme
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Donations;
