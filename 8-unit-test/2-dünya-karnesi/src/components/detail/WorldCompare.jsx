import { formatValue } from "../../utils/format";
import { describeDifference } from "./../../utils/worldBank";

const WorldCompare = ({ indicatorKey, value, world }) => {
  // ülke değerinin dünya ortalamasından farkını hesaplayan fonksiyon
  const diffrence = describeDifference(indicatorKey, value, world);

  // fark yoksa ekrana bir şey basma
  if (!diffrence) return null;

  return (
    <div className="mt-1 text-xs text-ink-500">
      Dünya: {formatValue(indicatorKey, world)} · {diffrence}
    </div>
  );
};

export default WorldCompare;
