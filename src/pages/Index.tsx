import { Link } from "react-router-dom";
import { Shield, Brain, Target, Users, ChevronRight, CheckCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import heroImage from "@/assets/hero-workshop.jpg";

const frameworkStages = [
  {
    icon: Shield,
    title: "Identity & Self-Awareness",
    description: "Helping adolescents understand who they are, their strengths, and areas for development through guided introspection and structured feedback.",
  },
  {
    icon: Target,
    title: "Discipline Systems",
    description: "Building consistent habits, routines, and accountability structures that translate to every area of life.",
  },
  {
    icon: Brain,
    title: "Decision-Making Under Pressure",
    description: "Training cognitive resilience through real-time scenarios in sport and strategic games that mirror life choices.",
  },
  {
    icon: Users,
    title: "Leadership & Accountability",
    description: "Developing the capacity to lead peers, take ownership of outcomes, and communicate with clarity and composure.",
  },
];

const trainingColumns = [
  {
    title: "Socio-Emotional & Mental Workshops",
    description: "Structured sessions addressing emotional regulation, conflict resolution, identity formation, and social intelligence. Delivered by professionals with clinical psychology backgrounds.",
  },
  {
    title: "Football Performance Labs",
    description: "Not about talent scouts. Football is used as a controlled environment to practice discipline, teamwork, composure under pressure, and consistent execution.",
  },
  {
    title: "Chess Cognitive Training",
    description: "Strategic thinking, pattern recognition, patience, and decision-making are trained through structured chess modules that build mental acuity.",
  },
];

const outcomes = [
  "Emotional composure in high-pressure situations",
  "Consistent execution across school, sport, and social environments",
  "Strategic thinking and forward planning",
  "Mental resilience and adaptability",
  "Improved communication and leadership skills",
  "Greater self-awareness and personal accountability",
];

const problems = [
  "Emotional volatility and reactive behaviour",
  "Inconsistent motivation and follow-through",
  "Vulnerability to peer pressure",
  "Performance instability across domains",
];

const Index = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Structured adolescent training session"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container py-20 md:py-32 lg:py-40">
          <div className="max-w-3xl">
            <p className="text-sage-light text-sm font-medium tracking-widest uppercase mb-4">
              Pre-Teens And Adolescents Performance Institute
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
              Structured Adolescent Performance Training
              <span className="block text-sage-light mt-2 text-2xl md:text-3xl lg:text-4xl font-body font-light italic">
                Ages 12–15
              </span>
            </h1>
            <p className="text-lg md:text-xl opacity-80 mb-10 max-w-xl leading-relaxed">
              Emotional Regulation • Discipline • Decision-Making • Leadership
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/parent-brief"
                className="inline-flex items-center justify-center rounded-md bg-sage text-accent-foreground px-7 py-3.5 text-sm font-semibold transition-all hover:opacity-90"
              >
                Download the Adolescent Performance Brief
                <ChevronRight size={16} className="ml-2" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md border border-primary-foreground/30 text-primary-foreground px-7 py-3.5 text-sm font-medium transition-all hover:bg-primary-foreground/10"
              >
                Register Interest for the Next Cohort
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <SectionHeading
            title="Why Pre-Teens and Adolescents Require Structure"
            subtitle="Between the ages of 12 and 15, the brain undergoes significant neurological change. Emotional development often outpaces cognitive maturity, creating a gap that unstructured environments cannot bridge."
          />
          <div className="max-w-2xl mx-auto">
            <ul className="space-y-4">
              {problems.map((problem) => (
                <li key={problem} className="flex items-start gap-3 text-foreground">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-sage shrink-0" />
                  <span className="text-lg">{problem}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-muted-foreground leading-relaxed">
              Without deliberate intervention, these patterns compound — affecting academic performance, social relationships, and long-term behavioural trajectories. Our institute exists to address this gap with precision.
            </p>
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container">
          <SectionHeading
            title="Our Structured Framework"
            subtitle="A four-stage developmental model designed to build lasting competence and character."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {frameworkStages.map((stage, index) => (
              <div
                key={stage.title}
                className="bg-card rounded-lg p-6 md:p-8 border border-border hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center">
                    <stage.icon size={20} className="text-sage" />
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground tracking-widest uppercase">
                    Stage {index + 1}
                  </span>
                </div>
                <h3 className="font-heading text-xl mb-3 text-foreground">{stage.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Train */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <SectionHeading
            title="How We Train"
            subtitle="Three integrated disciplines that develop the whole adolescent — mind, body, and strategy."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trainingColumns.map((col) => (
              <div key={col.title} className="border-t-2 border-sage pt-6">
                <h3 className="font-heading text-xl mb-3 text-foreground">{col.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{col.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container">
          <SectionHeading
            title="What Structured Training Produces"
            subtitle="Measurable, transferable competencies that extend far beyond the training environment."
          />
          <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
            {outcomes.map((outcome) => (
              <div key={outcome} className="flex items-start gap-3">
                <CheckCircle size={18} className="text-sage mt-0.5 shrink-0" />
                <span className="text-foreground">{outcome}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl mb-4">
            Applications Opening Soon
          </h2>
          <p className="opacity-80 text-lg mb-10 max-w-xl mx-auto">
            Download the Parent Brief to understand our approach, or register your interest for the next cohort intake.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/parent-brief"
              className="inline-flex items-center justify-center rounded-md bg-sage text-accent-foreground px-7 py-3.5 text-sm font-semibold transition-all hover:opacity-90"
            >
              Download Parent Brief
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-md border border-primary-foreground/30 text-primary-foreground px-7 py-3.5 text-sm font-medium transition-all hover:bg-primary-foreground/10"
            >
              Register Interest
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
