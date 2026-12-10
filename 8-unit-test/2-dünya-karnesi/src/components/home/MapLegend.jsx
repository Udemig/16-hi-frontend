const MapLegend = ({ indicator }) => {
  // renk skalası
  const steps = [...indicator.steps].reverse();

  return (
    <div className="map-legend">
      <p className="eyebrow mb-2">{indicator.title}</p>

      <div className="flex gap-0.5">
        {steps.map((step) => (
          <div className="w-12">
            <div className="h-2 rounded-xs" style={{ background: step.color }} />
            <span className="mt-1 block font-mono text-[11px] text-ink-500">{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MapLegend;
