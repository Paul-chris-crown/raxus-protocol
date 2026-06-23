import { clsx } from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={clsx(
        "card-base",
        hover && "hover:-translate-y-1 hover:border-accent/30 hover:shadow-glow",
        className
      )}
    >
      {children}
    </div>
  );
}
