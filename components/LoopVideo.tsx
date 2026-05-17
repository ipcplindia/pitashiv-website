"use client";

type LoopVideoProps = {
  src: string;
  poster?: string;
  className?: string;
  objectFit?: "cover" | "contain";
  ariaLabel?: string;
};

export function LoopVideo({
  src,
  poster,
  className,
  objectFit = "cover",
  ariaLabel,
}: LoopVideoProps) {
  return (
    <video
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      autoPlay
      className={className}
      disablePictureInPicture
      loop
      muted
      playsInline
      poster={poster}
      preload="auto"
      style={{ objectFit }}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
