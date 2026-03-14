import SectionHeading from "@/components/SectionHeading";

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
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container max-w-3xl">
          <p className="text-sage-light text-sm font-medium tracking-widest uppercase mb-4">Resources</p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight mb-6">
            Insights & Thought Leadership
          </h1>
          <p className="opacity-80 text-lg leading-relaxed">
            Evidence-based articles, research perspectives, and practical guidance for parents and educators navigating adolescent development.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <article
                key={article.title}
                className="bg-card rounded-lg border border-border p-6 md:p-8 hover:shadow-md transition-shadow"
              >
                <span className="text-xs font-medium text-sage tracking-widest uppercase">{article.date}</span>
                <h3 className="font-heading text-xl text-foreground mt-3 mb-3">{article.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{article.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="container text-center max-w-xl">
          <SectionHeading
            title="Stay Informed"
            subtitle="Sign up to receive new articles, programme updates, and insights on adolescent development directly to your inbox."
          />
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 rounded-md border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
            <button
              type="submit"
              className="rounded-md bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold transition-colors hover:bg-navy-light"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Resources;
