import Image from "next/image";
import { hero, slowSteps } from "@/data/hero";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { BrandWordmark } from "./BrandMark";
import { HeroBackdrop } from "./HeroBackdrop";
import { RichText } from "./RichText";
import { SlowStep } from "./SlowStep";
import { StatusLine } from "./StatusLine";

/** Only what the game shows, so the client code does not pull in the whole of projects.ts. */
const steps = slowSteps.map(({ key, step }) => {
  const { name, tagline } = projects.find((project) => project.key === key)!;
  return { key, step, name, line: tagline };
});

const CREDIBILITY = [
  "Midnight",
  "Axelar",
  "Web3 Afrika",
  "freeCodeCamp",
  "Devcon",
  "ETHCC",
] as const;

export function Hero() {
  return (
    <section className="hero" id="about" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <HeroBackdrop />
        <div className="hero-grid">
          <StatusLine />
          <div className="hero-id">
            <h1 id="hero-title" className="hero-title" translate="no">
              <BrandWordmark className="hero-wordmark" />
              <span className="sr-only">{site.name}</span>
            </h1>
            {hero.headline && <p className="headline">{hero.headline}</p>}
          </div>
          <figure className="portrait" data-hint="Flick me">
            <Image
              src="/images/idris-portrait.jpg"
              alt="Idris Olubisi"
              width={1407}
              height={1600}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 759px) 168px, (max-width: 1023px) 235px, 340px"
            />
          </figure>
          <div className="hero-pitch">
            <p className="pitch">
              <RichText
                text={hero.intro}
                wrapMark={(mark) => (
                  <a
                    className="slow-step-door"
                    href="#work"
                    role="button"
                    aria-haspopup="dialog"
                    aria-describedby="slow-step-trigger-hint"
                    data-slow-step
                    data-hint="to play"
                  >
                    {mark}
                  </a>
                )}
              />
              <span id="slow-step-trigger-hint" className="sr-only">
                {" "}
                Opens an interactive bottleneck demo.
              </span>
            </p>
          </div>
          <div className="actions">
            <a className="btn btn--primary" href={site.bookingUrl}>
              Book a 30-min call
            </a>
            <a className="btn" href={site.resumeUrl}>
              CV (PDF)
            </a>
          </div>
          <div className="hero-cred" aria-label="Built with and featured at">
            <span className="hero-cred-label">Built with &amp; featured at</span>
            <ul className="hero-cred-list" translate="no">
              {CREDIBILITY.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <SlowStep steps={steps} />
    </section>
  );
}
