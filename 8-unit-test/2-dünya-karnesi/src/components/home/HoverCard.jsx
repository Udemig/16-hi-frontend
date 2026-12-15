import { formatValue } from "../../utils/format";
import { getFlagUrl } from "./../../utils/countries";
import { INDICATORS } from "./../../utils/indicators";

const HoverCard = ({ name, data, indicatorKey }) => {
  return (
    <div data-testid="hover-card" className="map-hover-card">
      <div className="flex items-center gap-2">
        {data && <img src={getFlagUrl(data.iso2)} className="flag" />}
        <p className="font-semibold">{data?.name ?? name}</p>
      </div>

      {data && (
        <div className="mt-2">
          <p className="text-xs text-ink-500">{INDICATORS[indicatorKey].label}</p>
          <p className="number text-lg">
            {formatValue(indicatorKey, data.value)}

            <span className="ml-2 text-xs font-normal text-ink-400">{data.year}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default HoverCard;
