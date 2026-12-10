import { MAP_INDICATORS, INDICATORS } from "../../utils/indicators";

// Haritanın hangi göstergeye göre renkleneceğini seçen sekmeler
// active: seçili göstergenin key'i, onChange: yeni key ile çağrılır
const IndicatorTabs = ({ active, onChange }) => {
  return (
    <div role="tablist" className="flex flex-wrap gap-2">
      {MAP_INDICATORS.map(({ key, steps }) => {
        const { label, icon: Icon } = INDICATORS[key];
        const selected = key === active;

        return (
          <button
            key={key}
            role="tab"
            className={`tab-chip ${selected ? "tab-chip-on" : ""}`}
            onClick={() => onChange(key)}
          >
            <Icon style={{ color: selected ? undefined : steps[1].color }} />
            {label}
          </button>
        );
      })}
    </div>
  );
};

export default IndicatorTabs;
