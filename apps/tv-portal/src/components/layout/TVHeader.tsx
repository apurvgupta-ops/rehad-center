export const TVHeader = ({ title }: { title?: string }) => {
  return (
    <header className="flex items-center justify-between px-12 py-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center font-bold text-surface-dark text-xl">R</div>
        <span className="text-tv-sm font-bold">Recovery Portal</span>
      </div>
      {title && <h1 className="text-tv-base font-semibold text-gray-300">{title}</h1>}
    </header>
  );
};
