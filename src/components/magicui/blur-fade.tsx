import { cn } from "@/lib/utils";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds. */
  duration?: number;
  /** Seconds, added to a small base delay. */
  delay?: number;
}

/**
 * Entrance animation in plain CSS (`.blur-fade` in globals.css).
 *
 * This used to be a Framer Motion component. Its server-rendered HTML had
 * `opacity: 0` inline, so the content stayed invisible until the page's
 * JavaScript loaded and hydrated: about 2.4 s after first paint on a throttled
 * phone. A CSS animation starts on first paint, needs no JavaScript and works
 * in a server component.
 */
const BlurFade = ({ children, className, duration = 0.4, delay = 0 }: BlurFadeProps) => (
  <div
    className={cn("blur-fade", className)}
    style={{ animationDuration: `${duration}s`, animationDelay: `${0.04 + delay}s` }}
  >
    {children}
  </div>
);

export default BlurFade;
