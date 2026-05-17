export const heroAssets = {
  backgroundVideo: "/assets/backgrounds/hero-temple-bg-loop.mp4.mp4",
  backgroundFallback: "/assets/backgrounds/hero-console-bg.jpg",
  trishoolVideo: "/assets/brand/trishool-om-loop.webm.mp4",
  trishoolFallback: "/assets/brand/shivayonic-emblem.svg",
  emblem: "/assets/brand/shivayonic-emblem.svg",
} as const;

export const widgetAssets = {
  divineAiConsole: "/assets/widgets/divine-ai-console/divine-ai-console-loop.mp4.mp4",
  sonicCore: "/assets/widgets/sonic-core/sonic-core-panel.png.png",
  globalImpact: "/assets/widgets/global-impact/global-impact-panel.png.png",
  bholenathUniverse: "/assets/widgets/bholenath-universe/bholenath-universe-card-loop.mp4.mp4",
  shivayonicMusic: "/assets/widgets/shivayonic-music/shivayonic-music-card-loop.mp4.mp4",
  cameraTrishool: "/assets/widgets/camera-trishool/camera-trishool-card-loop.mp4.mp4",
} as const;

export const releaseAssets = [
  "/assets/releases/release-01.jpg",
  "/assets/releases/release-02.jpg",
  "/assets/releases/release-03.jpg",
  "/assets/releases/release-04.jpg",
  "/assets/releases/release-05.jpg",
  "/assets/releases/release-06.jpg",
  "/assets/releases/release-07.jpg",
  "/assets/releases/release-08.jpg",
  "/assets/releases/release-09.jpg",
  "/assets/releases/release-10.jpg",
  "/assets/releases/release-11.jpg",
  "/assets/releases/release-12.jpg",
] as const;

export const assetMap = {
  hero: heroAssets,
  widgets: widgetAssets,
  releases: releaseAssets,
} as const;
