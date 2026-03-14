import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";

const articles = [
  {
    title: "Why Structure Matters More Than Motivation for Adolescents",
    excerpt: "Motivation is unreliable in adolescence. Structure provides the scaffolding that allows young people to develop discipline even when motivation is absent.",
    date: "Coming Soon",
  },
  {
    title: "The Role of Chess in Cognitive Development",
    excerpt: "How strategic board games build neural pathways for decision-making, patience, and pattern recognition in developing brains.",
    date: "Coming Soon",
  },
  {
    title: "Emotional Regulation: What Parents Need to Know",
    excerpt: "Understanding the difference between emotional suppression and emotional regulation — and why the distinction matters for your child's development.",
    date: "Coming Soon",
  },
  {
    title: "Football as a Laboratory for Life Skills",
    excerpt: "Moving beyond talent development: how structured football training can teach composure, accountability, and leadership.",
    date: "Coming Soon",
  },
];

const Resources = () => {
  return (
    <div>
      <section className="bg-primary text-primary-foreground py-14 md:py-20">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <p className="text-secondary/80 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3">Resources</p>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl leading-tight mb-5">
              Insights & Thought Leadership
            </h1>
            <p className="opacity-80 text-base sm:text-lg leading-relaxed">
              Evidence-based articles, research perspectives, and practical guidance for parents and educators navigating adolescent development.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-background">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {articles.map((article, i) => (
              <ScrollReveal key={article.title} delay={i * 0.08}>
                <article className="bg-card rounded-lg border border-border p-5 md:p-7 hover:shadow-md transition-shadow h-full">
                  <span className="text-xs font-medium text-secondary tracking-widest uppercase">{article.date}</span>
                  <h3 className="font-heading text-lg sm:text-xl text-foreground mt-2 mb-2">{article.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{article.excerpt}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-muted">
        <div className="container text-center max-w-xl">
          <ScrollReveal>
            <SectionHeading
              title="Stay Informed"
              subtitle="Sign up to receive new articles, programme updates, and insights on adolescent development directly to your inbox."
            />
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 rounded-md border border-border bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                required
              />
              <button type="submit" className="rounded-md bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold transition-colors hover:opacity-90">
                Subscribe
              </button>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Resources;
