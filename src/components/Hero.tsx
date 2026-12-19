import Image from "next/image";
import { hero } from "@/data/hero";
import { site } from "@/data/site";
import { BrandWordmark } from "./BrandMark";
import { HeroBackdrop } from "./HeroBackdrop";
import { RichText } from "./RichText";

export function Hero() {
  return (
    <section className="hero" id="about" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <HeroBackdrop />
        <div className="hero-grid">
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
              <RichText text={hero.intro} />
            </p>
          </div>
          <div className="actions">
            <a className="btn btn--primary" href="#contact-form">
              <span>Send a message</span>
              <span className="btn-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="btn" href={site.resumeUrl}>
              CV (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
