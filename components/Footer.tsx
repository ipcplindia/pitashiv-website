import { siteConfig } from "../site.config";

export function Footer() {
  const instagramReady = siteConfig.instagram.startsWith("http");

  return (
    <footer id="contact">
      <div>
        <b>{siteConfig.brand}</b>
        <span>{siteConfig.music}</span>
        <span>{siteConfig.studio}</span>
      </div>
      <div>
        <h3>Connect With Us</h3>
        <a href={siteConfig.youtubeMusic} target="_blank" rel="noopener noreferrer">YouTube Music</a>
        <a href={siteConfig.youtubeChannel} target="_blank" rel="noopener noreferrer">YouTube Channel</a>
        {instagramReady ? (
          <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        ) : (
          <span>Instagram link pending</span>
        )}
      </div>
      <blockquote>
        We do not just create. We orchestrate emotion.
        <br />
        <em>{siteConfig.founderLine}</em>
      </blockquote>
      <form>
        <label>Newsletter</label>
        <input placeholder="Enter your email" />
        <button>Join</button>
      </form>
    </footer>
  );
}
