import { Shield, Brain, Target, Users } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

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
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container max-w-3xl">
          <p className="text-sage-light text-sm font-medium tracking-widest uppercase mb-4">Our Framework</p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight mb-6">
            The Four-Stage Developmental Model
          </h1>
          <p className="opacity-80 text-lg leading-relaxed">
            A systematic approach to adolescent performance that builds competence layer by layer — from self-awareness through to leadership.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container max-w-4xl space-y-12">
          {stages.map((stage, index) => (
            <div key={stage.title} className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-10">
              <div className="flex md:flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-sage/10 flex items-center justify-center">
                  <stage.icon size={24} className="text-sage" />
                </div>
                {index < stages.length - 1 && (
                  <div className="hidden md:block w-px flex-1 bg-border" />
                )}
              </div>
              <div className="pb-8 md:pb-12 border-b border-border last:border-b-0">
                <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-4">{stage.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{stage.description}</p>
                <div className="flex flex-wrap gap-3">
                  {stage.outcomes.map((outcome) => (
                    <span
                      key={outcome}
                      className="text-xs font-medium bg-sage-light text-foreground px-3 py-1.5 rounded-full"
                    >
                      {outcome}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Framework;
