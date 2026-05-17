"use client";

import { Play, Sparkles, WandSparkles } from "lucide-react";
import { heroAssets } from "../data/assets";
import { siteConfig } from "../site.config";

const heroStats = [
  ["07+", "Original IP Universes"],
  ["09+", "Music Albums Released"],
  ["25M+", "Global Streams"],
  ["1M+", "YouTube Subscribers"],
  ["350M+", "Shorts Views"],
  ["50K+", "AI Generated Shots"],
];

function HeroBackgroundLayer() {
  return (
    <div className="heroBackgroundLayer" aria-hidden="true">
      <video
        autoPlay
        className="heroBackgroundVideo"
        loop
        muted
        playsInline
        poster={heroAssets.backgroundFallback}
        preload="auto"
      >
        <source src={heroAssets.backgroundVideo} type="video/mp4" />
      </video>
      <div className="heroBackgroundFallback" />
      <div className="heroBackgroundOverlay" />
    </div>
  );
}

export function HeroConsole() {
  return (
    <>
      <section id="home" className="heroConsole stepOneHero">
        <HeroBackgroundLayer />

        <div className="heroFrame stepOneFrame">
          <div className="heroDashboard stepOneDashboard">
            <aside className="heroColumn stepOneColumn">
              <article className="glassPanel stepOnePanel">
                <div className="panelCap"><span>01</span><b>STEP 1 READY</b></div>
                <p className="eyebrow">Divine AI Film Console</p>
                <h2>Background canvas is live.</h2>
                <p>The uploaded cinematic background now fills the full hero command area behind all content.</p>
              </article>

              <article className="glassPanel stepOnePanel compact">
                <p className="eyebrow">Sonic Core</p>
                <h3>Reserved for next asset step</h3>
              </article>
            </aside>

            <section className="heroCore stepOneCore">
              <div className="heroText stepOneHeroText">
                <p className="eyebrow">{siteConfig.presentLine}</p>
                <h1>
                  <span>BHOLENATH PRODUCTIONS</span>
                  <b>AND</b>
                  <span>SHIVAYONIC MUSIC</span>
                  <em>PRESENTS</em>
                </h1>
                <p className="positioning">{siteConfig.positioning}</p>
                <p className="manifesto">
                  Original cinematic worlds. Sacred sound. Future-ready storytelling.
                  We do not just create. We orchestrate emotion.
                </p>
                <small>{siteConfig.founderLine}</small>
              </div>

              <div className="heroActions">
                <a className="goldBtn" href="#universe"><Sparkles size={16} /> Explore Universe</a>
                <a className="glassBtn" href={siteConfig.youtubeChannel} target="_blank" rel="noopener noreferrer"><Play size={16} /> Watch Releases</a>
                <a className="glassBtn" href="#ai-film-console"><WandSparkles size={16} /> Open AI Console</a>
              </div>
            </section>

            <aside className="heroColumn stepOneColumn">
              <article className="glassPanel stepOnePanel">
                <div className="panelCap"><span>02</span><b>BACKGROUND ONLY</b></div>
                <p className="eyebrow">Our Universes</p>
                <h2>Widget media intentionally paused.</h2>
                <p>No brand, universe, or impact media is wired in this step.</p>
              </article>

              <article className="glassPanel stepOnePanel compact">
                <p className="eyebrow">Global Impact</p>
                <h3>Reserved for later step</h3>
              </article>
            </aside>
          </div>

          <div id="universe" className="heroIdentityStrip">
            <a href="#contact"><span>01</span><strong>BHOLENATH PRODUCTIONS</strong><small>Cinematic Worlds</small></a>
            <a href="#contact"><span>02</span><strong>SHIVAYONIC MUSIC</strong><small>Sacred Sound</small></a>
            <a href="#contact"><span>03</span><strong>SHIVAYONIC STUDIOS</strong><small>Future-ready Stories</small></a>
          </div>
        </div>
      </section>

      <section className="heroStatsRail" aria-label="Studio metrics">
        {heroStats.map(([value, label]) => <span key={label}><strong>{value}</strong>{label}</span>)}
      </section>
    </>
  );
}
