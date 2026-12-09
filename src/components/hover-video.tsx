"use client";

import { cn } from "@/lib/utils";
import { PlayIcon } from "lucide-react";
import { useRef, useState } from "react";

/** Demo video that only loads and plays while hovered, focused or tapped. */
export function HoverVideo({
  src,
  poster,
  title,
  className,
}: {
  src: string;
  poster?: string;
  title: string;
  className: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    ref.current?.play().then(() => setPlaying(true)).catch(() => {});
  };
  const pause = () => {
    ref.current?.pause();
    setPlaying(false);
  };

  return (
    <button
      type="button"
      aria-label={playing ? `Pause ${title} demo` : `Play ${title} demo`}
      onPointerEnter={(e) => e.pointerType === "mouse" && play()}
      onPointerLeave={(e) => e.pointerType === "mouse" && pause()}
      onClick={() => (playing ? pause() : play())}
      className="relative block w-full"
    >
      <video
        ref={ref}
        // With a poster nothing downloads until play; without one, load just
        // enough to show the first frame.
        src={poster ? src : `${src}#t=0.1`}
        poster={poster}
        preload={poster ? "none" : "metadata"}
        loop
        muted
        playsInline
        className={className}
      />
      <span
        className={cn(
          "absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-background/85 px-2.5 py-1 text-[11px] font-medium shadow-sm backdrop-blur transition-opacity",
          playing && "opacity-0"
        )}
      >
        <PlayIcon className="size-3 fill-current text-brand" />
        Play demo
      </span>
    </button>
  );
}
