import { useEffect, useState } from "react";
import { getWorldSummary } from "../../api/worldBank";
import Loader from "./../common/Loader";
import ErrorMessage from "./../common/ErrorMessage";
import { INDICATORS, SUMMARY_KEYS } from "../../utils/indicators";
import StatItem from "./StatItem";
import { formatValue } from "../../utils/format";

const Statistics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getWorldSummary()
      .then((summary) => setData(summary))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="grid animate-rise grid-cols-2 gap-3 [animation-delay:240ms] lg:grid-cols-4">
      {SUMMARY_KEYS.map((key) => (
        <StatItem
          key={key}
          icon={INDICATORS[key].icon}
          label={`Dünya · ${INDICATORS[key].label}`}
          value={formatValue(key, data[key].value, { short: key === "population" })}
          note={data[key].year}
        />
      ))}
    </div>
  );
};

export default Statistics;
