"use client";

interface ProgramCardProps {
  name: string;
  duration: number;
  exerciseCount: number;
  focusIndex: number;
  onClick: () => void;
}

export const ProgramCard = ({ name, duration, exerciseCount, focusIndex, onClick }: ProgramCardProps) => {
  return (
    <button
      data-focus-index={focusIndex}
      className="tv-card w-full text-left cursor-pointer"
      onClick={onClick}
    >
      <h3 className="text-tv-sm font-bold mb-3">{name}</h3>
      <div className="flex gap-6 text-tv-xs text-gray-300">
        <span>{duration} min</span>
        <span>{exerciseCount} exercises</span>
      </div>
    </button>
  );
};
