import { SongRail } from "../components/SongRail";
import { SectionTransitionBridge } from "../components/SectionTransitionBridge";

const heroBackgroundVideo = "/assets/backgrounds/hero-temple-bg-loop.mp4.mp4";
const heroBackgroundFallback = "/assets/backgrounds/hero-console-bg.jpg";
const trishoolOverlayVideo = "/assets/brand/trishool-om-loop.webm.mp4";
const trishoolOverlayFallback = "/assets/brand/shivayonic-emblem.svg";
const divineAiConsoleVideo = "/assets/widgets/divine-ai-console/divine-ai-console-loop.mp4.mp4";
const sonicCoreImage = "/assets/widgets/sonic-core/sonic-core-panel.png.png";
const globalImpactImage = "/assets/widgets/global-impact/global-impact-panel.png.png";
const bholenathUniverseVideo = "/assets/widgets/bholenath-universe/bholenath-universe-card-loop.mp4.mp4";
const shivayonicMusicVideo = "/assets/widgets/shivayonic-music/shivayonic-music-card-loop.mp4.mp4";
const cameraTrishoolVideo = "/assets/widgets/camera-trishool/camera-trishool-card-loop.mp4.mp4";
const headerLogo = "/assets/brand/navbar-trishool-logo.png";

const navItems = [
  "HOME",
  "UNIVERSE",
  "FILMS",
  "MUSIC",
  "ALBUMS",
  "VIDEOS",
  "SHORTS",
  "SERVICES",
  "AI CONSOLE",
  "GALLERY",
  "ABOUT",
  "CONTACT",
];

const sonicActions = [
  { className: "sonic-films", href: "#films", label: "FILMS" },
  { className: "sonic-music", href: "#music", label: "MUSIC" },
  { className: "sonic-bgm", href: "#music", label: "BGM" },
  { className: "sonic-shorts", href: "#shorts", label: "SHORTS" },
  { className: "sonic-ai", href: "#ai-console", label: "AI" },
  { className: "sonic-sonic", href: "#sonic-core", label: "SONIC" },
  { className: "sonic-open", href: "#ai-console", label: "OPEN CONSOLE" },
];

const musicCards = ["Albums", "Singles", "Soundtracks", "Devotional", "Cinematic Scores"];

const filmCards = [
  ["Divine AI Films", "AI-assisted mythic visuals and cinematic release systems."],
  ["Mythic Cinema", "Sacred stories shaped as premium visual worlds."],
  ["Visual Universes", "Characters, posters, shorts and long-form campaign systems."],
  ["Story Worlds", "Original IP pipelines for films, music videos and reels."],
];

const aiFeatures = [
  "Storyboard Builder",
  "Prompt Architect",
  "Sonic Core",
  "Visual Lock System",
  "Export Pack",
  "Production Workflow",
];

const galleryCards = [
  "Poster Frame 01",
  "Album Cover System",
  "AI Console Still",
  "Mythic Thumbnail",
  "Shorts Campaign",
  "Sonic Architecture",
];

const quickLinks = ["Home", "Universe", "Films", "Music", "Albums", "Videos", "Shorts", "AI Console", "Gallery", "Contact"];

export default function HomePage() {
  return (
    <main className="site-page" aria-label="PITASHIV Divine AI Film Console">
      <svg aria-hidden="true" className="trishoolFilterDefs" focusable="false">
        <filter id="trishoolBlackKey" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="
              1 0 0 0 0
              0 1 0 0 0
              0 0 1 0 0
              .95 .82 .24 0 -.16"
          />
          <feComponentTransfer>
            <feFuncA type="linear" slope="2.15" intercept="-.18" />
          </feComponentTransfer>
        </filter>
      </svg>
      <section className="backgroundOnlyPage" id="home" aria-label="PITASHIV hero console">
        <header className="site-topbar" aria-label="PITASHIV primary navigation">
          <a className="site-brand" href="#home" aria-label="Bholenath Productions home">
            <img alt="" src={headerLogo} />
            <span>
              <strong>BHOLENATH PRODUCTIONS</strong>
              <small>SHIVAYONIC STUDIOS</small>
            </span>
          </a>
          <nav className="site-nav" aria-label="Primary">
            {navItems.map((item) => (
              <a className="site-nav-link" href={`#${item.toLowerCase().replace(/\s+/g, "-")}`} key={item}>
                {item}
              </a>
            ))}
          </nav>
          <button className="site-menu-button" type="button" aria-label="Open menu">
            <span />
            <span />
            <span />
          </button>
        </header>
        <video
          autoPlay
          className="backgroundOnlyVideo"
          loop
          muted
          playsInline
          poster={heroBackgroundFallback}
          preload="auto"
        >
          <source src={heroBackgroundVideo} type="video/mp4" />
        </video>
        <div className="trishool-layer" aria-hidden="true">
          <video autoPlay loop muted playsInline poster={trishoolOverlayFallback} preload="auto">
            <source src={trishoolOverlayVideo} type="video/mp4" />
          </video>
        </div>
        <div className="left-widget-stack">
          <div className="heartbeat-widget-frame" aria-hidden="true">
            <video className="heartbeat-widget-media" autoPlay loop muted playsInline preload="auto">
              <source src={divineAiConsoleVideo} type="video/mp4" />
            </video>
          </div>
          <div className="left-widget-panel">
            <img alt="" className="left-widget-media" src={sonicCoreImage} />
            <div className="sonic-core-actions" aria-label="Sonic Core navigation">
              {sonicActions.map((action) => (
                <a
                  aria-label={action.label}
                  className={`sonic-core-action ${action.className}`}
                  href={action.href}
                  key={action.label}
                >
                  {action.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="right-widget-set">
          <div className="right-card-row">
            <a className="card-media universe-card-link" href="#bholenath-productions" aria-label="Bholenath Productions">
              <video autoPlay loop muted playsInline preload="auto">
                <source src={bholenathUniverseVideo} type="video/mp4" />
              </video>
            </a>
            <a className="card-media universe-card-link" href="#shivayonic-music" aria-label="Shivayonic Music">
              <video autoPlay loop muted playsInline preload="auto">
                <source src={shivayonicMusicVideo} type="video/mp4" />
              </video>
            </a>
            <a className="card-media universe-card-link" href="#shivayonic-studios" aria-label="Shivayonic Studios">
              <video autoPlay loop muted playsInline preload="auto">
                <source src={cameraTrishoolVideo} type="video/mp4" />
              </video>
            </a>
          </div>
          <a className="global-impact-media" href="#global-impact" aria-label="View Global Impact Map">
            <img alt="" src={globalImpactImage} />
          </a>
        </div>
        <SectionTransitionBridge />
      </section>
      <div className="portal-content site-lower-bg" aria-label="PITASHIV website sections">
        <section className="portal-section release-rail-section" id="universe">
          <div className="section-divider" aria-hidden="true">
            <span>02 / MUSIC SIGNAL</span>
          </div>
          <div className="release-rail-copy">
            <p className="section-kicker">SHIVAYONIC RELEASE RAIL</p>
            <h1>ORIGINAL DIVINE MUSIC WORLDS</h1>
            <p>A premium moving rail of songs, albums, shorts, and sonic releases.</p>
          </div>
          <SongRail />
          <div className="release-rail-actions">
            <a href="#music">OPEN MUSIC CONSOLE</a>
          </div>
        </section>

        <section className="portal-section split-section" id="global-impact">
          <article className="feature-panel">
            <p className="section-kicker">Global Impact</p>
            <h2>Living Release Dashboard</h2>
            <p>
              Projects, albums, videos, shorts, audience momentum and AI-generated shots tracked as one premium studio signal.
            </p>
          </article>
          <div className="mini-stat-grid">
            <a href="#films">17 Projects</a>
            <a href="#albums">09 Albums</a>
            <a href="#videos">108 Videos</a>
            <a href="#shorts">250+ Shorts</a>
          </div>
        </section>

        <section className="portal-section music-section" id="music">
          <div className="section-copy" id="shivayonic-music">
            <p className="section-kicker">Sacred Sound Universe</p>
            <h2>SHIVAYONIC MUSIC</h2>
            <p>Original divine sound. Original genre. Original cinematic universe.</p>
            <div className="section-actions">
              <a href="#albums">Explore Music</a>
              <a href="#videos">Listen Now</a>
              <a href="#albums">View Albums</a>
            </div>
          </div>
          <div className="premium-card-grid music-card-grid">
            {musicCards.map((card) => (
              <a className="premium-card" href="#albums" key={card}>
                <span>{card}</span>
                <p>Black-gold sonic design, release planning and sacred cinematic identity.</p>
              </a>
            ))}
          </div>
        </section>

        <section className="portal-section films-section" id="films">
          <div className="section-copy" id="bholenath-productions">
            <p className="section-kicker">Cinematic Production House</p>
            <h2>BHOLENATH PRODUCTIONS</h2>
            <p>Mythic cinema, AI-assisted visuals, devotional emotion and original story worlds.</p>
          </div>
          <div className="premium-card-grid">
            {filmCards.map(([title, copy]) => (
              <a className="premium-card" href="#ai-console" key={title}>
                <span>{title}</span>
                <p>{copy}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="portal-section split-section" id="albums">
          <article className="feature-panel">
            <p className="section-kicker">Album Universe</p>
            <h2>Mere Pita Bholenath Ji</h2>
            <p>
              A connected devotional album world built for streaming, shorts, music videos, visual campaigns and sync-ready storytelling.
            </p>
          </article>
          <div className="mini-stat-grid">
            <a href="#music">Albums</a>
            <a href="#videos">Music Videos</a>
            <a href="#shorts">Shorts Hooks</a>
            <a href="#gallery">Poster Worlds</a>
          </div>
        </section>

        <section className="portal-section media-section" id="videos">
          <div className="section-copy">
            <p className="section-kicker">Visual Releases</p>
            <h2>Videos</h2>
            <p>Music videos, cinematic edits, devotional worlds and premium release frames.</p>
          </div>
          <div className="media-strip">
            <a href="#gallery">Temple Performance</a>
            <a href="#gallery">Sonic Visualizer</a>
            <a href="#gallery">Mythic Poster Film</a>
          </div>
        </section>

        <section className="portal-section shorts-section" id="shorts">
          <div className="section-copy">
            <p className="section-kicker">Vertical Engine</p>
            <h2>Shorts & Reels</h2>
            <p>Hook-first release loops, devotional punch moments and global short-form campaign architecture.</p>
          </div>
          <div className="shorts-wall">
            <a href="#contact">15s Hook</a>
            <a href="#contact">30s Mythic Cut</a>
            <a href="#contact">Loop Visual</a>
            <a href="#contact">Release Teaser</a>
          </div>
        </section>

        <section className="portal-section ai-console-section" id="ai-console">
          <div className="section-copy" id="sonic-core">
            <p className="section-kicker">Operating System</p>
            <h2>DIVINE AI FILM CONSOLE</h2>
            <p>One premium command layer for story, prompt, sonic, visual lock and production export workflows.</p>
          </div>
          <div className="console-feature-grid">
            {aiFeatures.map((feature) => (
              <a className="console-feature" href="#contact" key={feature}>
                {feature}
              </a>
            ))}
          </div>
        </section>

        <section className="portal-section services-section" id="services">
          <div className="section-copy">
            <p className="section-kicker">Studio Services</p>
            <h2>Production Services</h2>
            <p>Film concepts, music release systems, AI visuals, posters, shorts, licensing and sync-ready creative packages.</p>
          </div>
        </section>

        <section className="portal-section gallery-section" id="gallery">
          <div className="section-copy">
            <p className="section-kicker">Visual Archive</p>
            <h2>Gallery</h2>
          </div>
          <div className="gallery-grid">
            {galleryCards.map((card) => (
              <a className="gallery-card" href="#contact" key={card}>
                <span>{card}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="portal-section about-section" id="about">
          <div className="section-copy" id="shivayonic-studios">
            <p className="section-kicker">One Creative Universe</p>
            <h2>Bholenath Productions / Shivayonic Music / Shivayonic Studios</h2>
            <p>
              A connected sacred-tech studio ecosystem for cinematic worlds, devotional sound, AI-assisted visual storytelling and premium release architecture.
            </p>
          </div>
        </section>

        <section className="portal-section contact-section" id="contact">
          <div className="section-copy">
            <p className="section-kicker">Collaboration</p>
            <h2>START A DIVINE PRODUCTION</h2>
          </div>
          <div className="section-actions large-actions">
            <a href="mailto:contact@bholenathproductions.com">Contact Studio</a>
            <a href="#ai-console">Open AI Console</a>
            <a href="#universe">Explore Universe</a>
          </div>
        </section>

        <footer className="site-footer">
          <div>
            <strong>BHOLENATH PRODUCTIONS</strong>
            <span>SHIVAYONIC MUSIC / SHIVAYONIC STUDIOS</span>
          </div>
          <nav aria-label="Footer">
            {quickLinks.map((link) => (
              <a href={`#${link.toLowerCase().replace(/\s+/g, "-")}`} key={link}>
                {link}
              </a>
            ))}
          </nav>
          <p>&copy; Bholenath Productions / Shivayonic Studios. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
