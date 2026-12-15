import { formatValue } from "../../utils/format";
import { INDICATORS } from "../../utils/indicators";
import WorldCompare from "./WorldCompare";

const Content = ({ stats }) => {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map(({ key, value, year, world }) => {
        const { label, icon: Icon } = INDICATORS[key];

        return (
          <div key={key} className="card-link">
            <div className="rounded-lg bg-paper-200 p-2.5">
              <Icon className="text-lg text-sea" />
            </div>

            <div>
              <p className="text-sm text-ink-500">
                {label} <span className="font-mono text-xs text-ink-400">· {year}</span>
              </p>
              <p className="number text-lg">{formatValue(key, value)}</p>

              {key !== "area" && <WorldCompare indicatorKey={key} value={value} world={world} />}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Content;
