"use client";

import { Menu } from "lucide-react";
import { heroAssets } from "../data/assets";
import { siteConfig } from "../site.config";

const navItems = [
  ["HOME", "#home"],
  ["UNIVERSE", "#universe"],
  ["FILMS", "#films"],
  ["MUSIC", "#music"],
  ["ALBUMS", "#albums"],
  ["VIDEOS", "#videos"],
  ["SHORTS", "#shorts"],
  ["SERVICES", "#services"],
  ["AI CONSOLE", "#ai-film-console"],
  ["GALLERY", "#gallery"],
  ["ABOUT", "#about"],
  ["CONTACT", "#contact"],
];

export function Header() {
  return (
    <header className="nav">
      <a className="brand" href="#home" aria-label="Bholenath Productions home">
        <img src={heroAssets.emblem} alt="Shivayonic emblem" />
        <span>
          {siteConfig.brand}
          <small>{siteConfig.music} | {siteConfig.studio}</small>
        </span>
      </a>
      <nav aria-label="Primary navigation">
        {navItems.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      </nav>
      <button className="menu" type="button" aria-label="Open navigation menu">
        <Menu size={20} />
      </button>
    </header>
  );
}
