const StatItem = ({ icon: Icon, label, value, note }) => {
  return (
    <div className="panel p-5">
      <div className="flex items-center gap-2">
        <Icon className="text-sea" data-testid="stat-icon" />

        <p className="text-sm text-ink-500">{label}</p>
      </div>

      <p className="number mt-3 text-2xl md:text-3xl">{value}</p>

      {note && <p className="mt-1 font-mono text-xs text-ink-400">{note}</p>}
    </div>
  );
};

export default StatItem;
