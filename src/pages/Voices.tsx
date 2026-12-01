import { useLocation, Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { TAVUS_DEPLOYMENT_ID, TAVUS_OVERRIDE_CONFIG } from "@/lib/tavus";
import { Mic, MessageSquareQuote, Users, ArrowRight } from "lucide-react";

const pillars = [
  { icon: MessageSquareQuote, title: "Client Stories", text: "Real business owners sharing what changed when they put AI-powered growth systems to work." },
  { icon: Mic, title: "Conversations", text: "Interviews with operators, builders and thinkers shaping how local businesses grow." },
  { icon: Users, title: "Community", text: "Perspectives from the Memphis and Mid-South business community we serve." },
];

const Voices = () => {
  const location = useLocation();
  return (
    <PageLayout
      title="Voices | Stories & Perspectives | Digital Frontier"
      subtitle="Stories, perspectives and conversations from the people we work with and learn from"
      currentPath={location.pathname}
    >
      <section className="relative z-[1] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-secondary bg-secondary/10 border border-secondary/30 rounded-full px-4 py-1 mb-6">
            Company · Voices
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-6">
            The people behind <span className="text-primary">the progress.</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mb-14">
            Voices is where we share the stories, lessons and ideas of the clients, partners and community members building with us.
          </p>
          <section aria-labelledby="voices-live" className="mb-16">
            <h2 id="voices-live" className="font-heading text-2xl md:text-3xl font-bold text-white mb-2">Talk to our agent</h2>
            <p className="text-slate-300 mb-6">Press start, allow your camera and microphone, and ask anything.</p>
            <div className="w-full aspect-[9/16] md:aspect-video max-h-[100vh] rounded-2xl overflow-hidden border border-white/10 bg-slate-900/70">
              {TAVUS_DEPLOYMENT_ID ? (
                <tavus-embed deployment-id={TAVUS_DEPLOYMENT_ID} override-config={TAVUS_OVERRIDE_CONFIG} />
              ) : (
                <div className="flex h-full items-center justify-center p-6 text-slate-300">The live agent isn't set up yet.</div>
              )}
            </div>
            <div className="mt-6 flex flex-col items-start gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-heading text-xl font-semibold text-foreground">Can’t start a conversation?</h3>
                <p className="mt-1 text-muted-foreground">Send our team a message instead.</p>
              </div>
              <Button asChild size="lg" className="w-full shrink-0 sm:w-auto">
                <Link to="/contact">
                  <MessageSquareQuote aria-hidden="true" className="mr-2 h-4 w-4" />
                  Contact our team
                  <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </section>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {pillars.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-sm p-6">
                <Icon className="w-8 h-8 text-primary mb-4" />
                <h2 className="font-heading text-xl font-semibold text-white mb-2">{title}</h2>
                <p className="text-slate-400 text-sm leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
          <div className="rounded-2xl border border-primary/30 bg-primary/10 backdrop-blur-sm p-8 text-center">
            <h2 className="font-heading text-2xl font-bold text-white mb-3">Have a story to share?</h2>
            <p className="text-slate-300 mb-6">We'd love to feature your voice.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90 transition-colors">
              Get in touch <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Voices;
