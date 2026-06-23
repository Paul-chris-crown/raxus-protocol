interface FlipCardProps {
  front: string;
  back: string;
}

export function FlipCard({ front, back }: FlipCardProps) {
  return (
    <div className="flip-card h-48 md:h-52">
      <div className="flip-card-inner">
        <div className="flip-card-front flex flex-col items-center justify-center text-center">
          <h3 className="font-heading text-lg font-bold text-text-primary md:text-xl">
            {front}
          </h3>
          <p className="mt-2 text-xs text-text-secondary">Hover to reveal mitigation</p>
        </div>
        <div className="flip-card-back flex flex-col items-center justify-center text-center">
          <p className="text-sm text-accent md:text-base">{back}</p>
        </div>
      </div>
    </div>
  );
}
