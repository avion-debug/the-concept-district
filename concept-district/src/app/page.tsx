import Image from "next/image";
import { DistrictExplorer } from "@/components/DistrictExplorer";
import { DistrictMark, Wordmark } from "@/components/DistrictMark";
import { JoinForm } from "@/components/JoinForm";
import { SiteHeader } from "@/components/SiteHeader";
import { XLink } from "@/components/XLink";
import { brand, principles } from "@/lib/content";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="top">
          <div className="hero-media">
            <Image
              src="/images/district-hero.jpg"
              alt="A city street at dusk."
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="hero-copy">
            <div className="hero-brand">
              <DistrictMark className="hero-mark" />
              <Wordmark />
            </div>
            <p className="welcome">{brand.welcome}</p>
            <h1>{brand.name}</h1>
            <p className="tagline">{brand.tagline}</p>
            <p className="supporting">{brand.supporting}</p>
            <p className="territory" aria-label="Editorial territory">
              {brand.territory.join(" · ")}
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#districts">
                Explore the six districts
              </a>
              <a className="button button-ghost" href="#join">
                Suggest a topic
              </a>
            </div>
          </div>
        </section>

        <section className="manifesto">
          <p className="kicker">The District</p>
          <h2>One destination. Different perspectives.</h2>
          <p>
            The Concept District is an independent media destination for people who care about more
            than one thing. Sports, the screen, artificial intelligence, culture, everyday life, and
            global events belong in the same conversation, told with honesty and a point of view.
          </p>
        </section>

        <section className="section" id="districts">
          <div className="section-heading">
            <p className="kicker">The six districts</p>
            <h2>Neighborhoods, not silos.</h2>
            <p>
              Each district has its own name, tagline, and point of view. Start with the subject
              that pulled you in, then follow the conversation across the map.
            </p>
          </div>
          <DistrictExplorer />
        </section>

        <section className="section" id="about">
          <div className="section-heading">
            <p className="kicker">Philosophy</p>
            <h2>How the District talks.</h2>
            <p>
              Honest conversation, a clear point of view, and room for more than one interest at a
              time.
            </p>
          </div>
          <ol className="principle-grid">
            {principles.map((principle, index) => (
              <li key={principle.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{principle.title}</h3>
                <p>{principle.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="section section-join" id="join">
          <div className="join-layout">
            <div>
              <p className="kicker">Join the District</p>
              <h2>Suggest a topic. Take a seat.</h2>
              <p>
                Tell the District what conversation you want to have. Leave a topic, or just add
                your name if you want to stay close to what comes next.
              </p>
            </div>
            <JoinForm />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-brand">
          <DistrictMark className="brand-mark" />
          <div>
            <Wordmark />
            <p>{brand.tagline}</p>
          </div>
        </div>
        <div className="footer-follow">
          <p>See you in the District.</p>
          <XLink className="footer-social" showHandle />
        </div>
        <p className="copyright">© 2026 The Concept District. Independent media.</p>
      </footer>
    </>
  );
}
