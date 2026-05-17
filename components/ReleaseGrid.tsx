import { releases, type Release } from "../data/releases";
import { siteConfig } from "../site.config";

function ReleaseCard({ release, duplicate = false }: { release: Release; duplicate?: boolean }) {
  return (
    <article className="releaseCard" aria-hidden={duplicate || undefined}>
      <a href={release.youtubeUrl || release.musicUrl} target="_blank" rel="noopener noreferrer" tabIndex={duplicate ? -1 : undefined}>
        <img src={release.thumbnail} alt={`${release.title} release artwork`} />
        <span>{release.category}</span>
      </a>
      <div>
        <p>{release.album}</p>
        <h3>{release.title}</h3>
        <small>{release.mood} / {release.duration}</small>
        <nav aria-label={`${release.title} links`}>
          <a href={release.youtubeUrl} target="_blank" rel="noopener noreferrer" tabIndex={duplicate ? -1 : undefined}>{release.ctaLabel}</a>
          <a href={release.musicUrl} target="_blank" rel="noopener noreferrer" tabIndex={duplicate ? -1 : undefined}>Music</a>
        </nav>
      </div>
    </article>
  );
}

export function ReleaseGrid({ title, featured = false }: { title: string; featured?: boolean }) {
  const list = featured ? releases : releases;

  if (featured) {
    return (
      <section id="music" className="block featuredBlock">
        <div className="sectionTitle">
          <div>
            <p className="eyebrow">YouTube-linked catalogue</p>
            <h2>{title}</h2>
          </div>
          <a href={siteConfig.youtubeChannel} target="_blank" rel="noopener noreferrer">View all</a>
        </div>
        <div className="carouselWindow" aria-label="Featured releases infinite carousel">
          <div className="releaseRail">
            {[0, 1].map((setIndex) => (
              <div className="releaseSet" key={setIndex}>
                {list.map((release) => <ReleaseCard key={`${release.title}-${setIndex}`} release={release} duplicate={setIndex === 1} />)}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="videos" className="block">
        <div className="sectionTitle">
          <div>
            <p className="eyebrow">Official video library</p>
            <h2>{title}</h2>
          </div>
          <a href={siteConfig.youtubeChannel} target="_blank" rel="noopener noreferrer">View all</a>
        </div>
        <div className="releaseGrid">
          {list.map((release) => <ReleaseCard key={release.title} release={release} />)}
        </div>
      </section>
      <section id="shorts" className="block">
        <div className="sectionTitle">
          <div>
            <p className="eyebrow">Vertical launch wall</p>
            <h2>Shorts & Reels Wall</h2>
          </div>
          <a href={siteConfig.youtubeChannel} target="_blank" rel="noopener noreferrer">Open Shorts</a>
        </div>
        <div className="shortsWall">
          {list.slice(0, 8).map((release) => (
            <a key={release.title} href={release.youtubeUrl} target="_blank" rel="noopener noreferrer">
              <img src={release.thumbnail} alt={`${release.title} shorts artwork`} />
              <span>{release.mood}</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
