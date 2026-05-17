import { widgetAssets } from "../data/assets";
import { LoopVideo } from "./LoopVideo";

const productionPanels = [
  ["Film & Movie Making", "Original cinematic worlds, title reveals, studio reels, and divine story films.", widgetAssets.cameraTrishool],
  ["Music Video Production", "Premium black-gold video systems for devotional and cinematic releases.", "/assets/releases/release-05.jpg"],
  ["Poster / Thumbnail Design", "Release packaging with sacred geometry, molten gold, and platform-ready impact.", "/assets/releases/release-09.jpg"],
];

const panels = [
  ["Story Nexus", "AI story engine", "/assets/releases/release-07.jpg"],
  ["Shot Forge", "AI shot generator", "/assets/releases/release-08.jpg"],
  ["Voice Synth", "Divine voice engine", "/assets/releases/release-10.jpg"],
  ["Sound Sculpt", "AI audio mastering", "/assets/releases/release-11.jpg"],
  ["Vision Board", "AI visual builder", "/assets/releases/release-12.jpg"],
  ["Sonic Architecture Lab", "Control-panel frequency mapping", widgetAssets.sonicCore],
  ["Release Packaging System", "Launch thumbnails, trailers, shorts", "/assets/releases/release-05.jpg"],
  ["Licensing & Sync Portal", "Music use for film, ads, games", "/assets/releases/release-09.jpg"],
];

export function ConsolePanels() {
  return (
    <>
      <section id="films" className="block console">
        <div className="sectionTitle">
          <div>
            <p className="eyebrow">Production-house command</p>
            <h2>Films & Music Production</h2>
          </div>
          <a href="#contact">Discuss a project</a>
        </div>
        <div className="productionGrid">
          {productionPanels.map(([title, text, image], index) => (
            <article key={title}>
              {index === 0 ? (
                <LoopVideo className="consoleFeatureVideo" src={image} ariaLabel={`${title} loop`} />
              ) : (
                <img src={image} alt={`${title} visual`} />
              )}
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="ai-film-console" className="block console">
        <div className="sectionTitle">
          <div>
            <p className="eyebrow">Create. Orchestrate. Dominate.</p>
            <h2>AI Film Console Preview</h2>
          </div>
          <a href="#contact">Open Console</a>
        </div>
        <div className="consoleGrid">
          <article className="consoleFeature">
            <LoopVideo className="consoleFeatureVideo" src={widgetAssets.divineAiConsole} ariaLabel="AI Film Console loop" />
            <h3>Divine AI Film Operating Desk</h3>
            <p>Prompt, storyboard, shot, sonic, thumbnail, and release workflows inside one premium console environment.</p>
          </article>
          {panels.map(([title, text, image]) => (
            <article key={title}>
              <img src={image} alt={`${title} module`} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
