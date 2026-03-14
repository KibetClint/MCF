import { Shield, Brain, Target, Users } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";

const stages = [
  {
    icon: Shield,
    title: "Stage 1: Identity & Self-Awareness",
    description: "Understanding personal strengths, emotional triggers, and behavioural patterns. Adolescents learn to observe themselves without judgement and develop an accurate self-concept.",
    outcomes: ["Self-assessment tools", "Emotional vocabulary building", "Personal values identification"],
  },
  {
    icon: Target,
    title: "Stage 2: Discipline Systems",
    description: "Moving from reactive behaviour to proactive structure. We install habits, routines, and personal accountability systems that create consistency.",
    outcomes: ["Daily routine architecture", "Goal-setting frameworks", "Accountability partnerships"],
  },
  {
    icon: Brain,
    title: "Stage 3: Decision-Making Under Pressure",
    description: "Using football and chess as live laboratories, adolescents practice making decisions when stakes feel high — building the neural pathways for calm, strategic thinking.",
    outcomes: ["Real-time decision drills", "Post-decision review protocols", "Composure training"],
  },
  {
    icon: Users,
    title: "Stage 4: Leadership & Accountability",
    description: "The culmination of the framework: young people learn to lead peers, communicate clearly, take ownership of failures, and celebrate collective success.",
    outcomes: ["Peer leadership roles", "Communication workshops", "Reflective practice sessions"],
  },
];

const Framework = () => {
  return (
    <div>
      <section className="bg-primary text-primary-foreground py-14 md:py-20">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <p className="text-secondary/80 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3">Our Framework</p>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl leading-tight mb-5">
              The Four-Stage Developmental Model
            </h1>
            <p className="opacity-80 text-base sm:text-lg leading-relaxed">
              A systematic approach to adolescent performance that builds competence layer by layer — from self-awareness through to leadership.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-background">
        <div className="container max-w-4xl space-y-10">
          {stages.map((stage, index) => (
            <ScrollReveal key={stage.title} delay={index * 0.08}>
              <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-5 md:gap-8">
                <div className="flex md:flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                    <stage.icon size={22} className="text-secondary" />
                  </div>
                  {index < stages.length - 1 && (
                    <div className="hidden md:block w-px flex-1 bg-border" />
                  )}
                </div>
                <div className="pb-6 md:pb-10 border-b border-border last:border-b-0">
                  <h2 className="font-heading text-xl sm:text-2xl md:text-3xl text-foreground mb-3">{stage.title}</h2>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">{stage.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {stage.outcomes.map((outcome) => (
                      <span
                        key={outcome}
                        className="text-xs font-medium bg-secondary/10 text-foreground px-3 py-1.5 rounded-full"
                      >
                        {outcome}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Framework;
