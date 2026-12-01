import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  intensity?: number;
};

/** A subtle pointer-driven 3D scene. Touch devices and reduced motion stay still. */
export function TiltCard({ children, className, contentClassName, intensity = 6 }: TiltCardProps) {
  const card = useRef<HTMLDivElement>(null);

  const reset = () => {
    card.current?.style.setProperty("--tilt-x", "0deg");
    card.current?.style.setProperty("--tilt-y", "0deg");
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    card.current?.style.setProperty("--tilt-x", `${vertical * intensity * -2}deg`);
    card.current?.style.setProperty("--tilt-y", `${horizontal * intensity * 2}deg`);
  };

  return (
    <div className={cn("tilt-scene", className)} onPointerMove={handlePointerMove} onPointerLeave={reset}>
      <div ref={card} className={cn("tilt-card", contentClassName)}>
        {children}
      </div>
    </div>
  );
}
