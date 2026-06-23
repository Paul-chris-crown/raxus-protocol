import { clsx } from "clsx";

interface TimelineNodeProps {
  step: number;
  title: string;
  description: string;
  active?: boolean;
  completed?: boolean;
}

export function TimelineNode({
  step,
  title,
  description,
  active = false,
  completed = false,
}: TimelineNodeProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <div
        className={clsx(
          "relative flex h-12 w-12 items-center justify-center rounded-full border-2 font-heading text-sm font-bold transition-all duration-300",
          active && "border-accent bg-accent-muted text-accent animate-pulse",
          completed && "border-primary bg-primary-muted text-primary",
          !active && !completed && "border-border bg-bg-card text-text-secondary"
        )}
      >
        {step}
      </div>
      <h4 className="mt-4 font-heading text-sm font-semibold text-text-primary md:text-base">
        {title}
      </h4>
      <p className="mt-2 max-w-[160px] text-xs text-text-secondary md:max-w-[200px] md:text-sm">
        {description}
      </p>
    </div>
  );
}
