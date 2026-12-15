import { formatValue } from "../../utils/format";
import { INDICATORS } from "../../utils/indicators";
import WorldCompare from "./WorldCompare";

const Highlights = ({ highlights }) => {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {highlights.map(({ key, value, year, world }) => (
        <div key={key} className="panel min-w-0 p-5">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-sm text-ink-500">{INDICATORS[key].label}</p>
            <span className="font-mono text-xs text-ink-400">{year}</span>
          </div>

          <p className="number mt-2 text-2xl xl:text-3xl">{formatValue(key, value)}</p>

          {key !== "population" && <WorldCompare indicatorKey={key} value={value} world={world} />}
        </div>
      ))}
    </div>
  );
};

export default Highlights;
