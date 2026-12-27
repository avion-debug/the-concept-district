import Image from "next/image";
import { DistrictExplorer } from "@/components/DistrictExplorer";
import { DistrictMark, Wordmark } from "@/components/DistrictMark";
import { EpisodeBank } from "@/components/EpisodeBank";
import { JoinForm } from "@/components/JoinForm";
import { SiteHeader } from "@/components/SiteHeader";
import {
  brand,
  clipPrompts,
  introEpisode,
  principles,
  showStructure,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="top">
          <div className="hero-media">
            <Image
              src="/images/district-hero.jpg"
              alt="Illustrative city street at dusk, an original visual treatment for The Concept District."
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
                Explore the five districts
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
            than one thing. From sports and the screen to artificial intelligence, culture, and
            everyday life, the work is honest conversation that goes beyond the obvious.
          </p>
        </section>

        <section className="section" id="districts">
          <div className="section-heading">
            <p className="kicker">The five districts</p>
            <h2>Neighborhoods, not silos.</h2>
            <p>
              Each district keeps its own name, tagline, and editorial posture. A conversation can
              stay in one neighborhood or move across the map.
            </p>
          </div>
          <DistrictExplorer />
        </section>

        <section className="section section-dark" id="show">
          <div className="section-heading">
            <p className="kicker">Upcoming / Concept Programming</p>
            <h2>{brand.flagshipShow}</h2>
            <p>
              Proposed flagship show. Not yet recorded or launched. {brand.flagshipShow} is a
              working title for the long-form conversation, and it is not a promise that episodes
              are broadcast live.
            </p>
          </div>

          <div className="show-grid">
            <article className="show-card">
              <p className="status-pill">Upcoming / Concept Programming</p>
              <h3>Flagship format</h3>
              <p>
                A long-form conversation built around different subjects and perspectives. Target
                25–50 minutes, with the strength of the conversation taking priority over an
                artificial runtime.
              </p>
              <blockquote>
                Welcome to the District. This is where perspectives meet. I&apos;m Avion Bryant, and
                we&apos;re talking about the things that actually matter, from the arena to the
                screen to the world around us. Let&apos;s get into it.
              </blockquote>
              <p className="muted-note">Draft intro copy, to be refined in the host&apos;s natural voice.</p>
            </article>
            <article className="show-card">
              <p className="status-pill">Upcoming / Concept Programming</p>
              <h3>{introEpisode.title}</h3>
              <p>{introEpisode.objective}</p>
              <p className="hook">“{introEpisode.hook}”</p>
              <ul>
                {introEpisode.talkingPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="audience-q">Audience question: {introEpisode.audienceQuestion}</p>
            </article>
          </div>

          <div className="structure-block">
            <h3>Recommended episode structure</h3>
            <div className="structure-table" role="table" aria-label="Proposed episode structure">
              {showStructure.map((row) => (
                <div className="structure-row" role="row" key={row.segment}>
                  <strong>{row.segment}</strong>
                  <span>{row.duration}</span>
                  <span>{row.purpose}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="section-heading compact">
            <p className="kicker">Initial episode bank</p>
            <h2>Concept conversations, not published episodes.</h2>
            <p>
              These titles are programming ideas. There are no episode links, view counts, or
              reviews because nothing has been released yet.
            </p>
          </div>
          <EpisodeBank />

          <div className="clip-prompts">
            <p className="kicker">Clip prompts</p>
            <ul>
              {clipPrompts.map((prompt) => (
                <li key={prompt}>{prompt}</li>
              ))}
            </ul>
            <p className="muted-note">Starting points for future clips, not scripted opinions.</p>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-heading">
            <p className="kicker">Founding philosophy</p>
            <h2>How the District talks.</h2>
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

          <article className="founder">
            <p className="kicker">Founder</p>
            <h2>Avion Bryant</h2>
            <p>
              Avion Bryant is a technology executive, U.S. Army veteran, and broad-interest host
              based in Joplin, Missouri. He follows sports, entertainment, anime, gaming, and
              emerging technology with the same appetite, and The Concept District is the
              independent home for those conversations.
            </p>
            <p>
              The founder is the initial anchor of the media experience, not its permanent
              boundary. The platform is built so additional hosts and community voices can join
              without losing the identity: authentic, curious, and willing to hold more than one
              interest at a time.
            </p>
            <p className="signoff">That&apos;s my perspective. What&apos;s yours? I&apos;ll see you in the District.</p>
          </article>
        </section>

        <section className="section section-join" id="join">
          <div className="join-layout">
            <div>
              <p className="kicker">Join the District</p>
              <h2>Suggest a topic. Take a seat.</h2>
              <p>
                Tell the District what conversation you want to have. Leave the topic blank if you
                simply want on the waitlist for launch notes.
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
        <p>See you in the District.</p>
        <p className="copyright">© 2026 The Concept District. Independent media.</p>
      </footer>
    </>
  );
}
