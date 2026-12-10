import { useEffect, useState } from "react";
import CountrySearch from "../components/home/CountrySearch";
import Hero from "./../components/home/Hero";
import Statistics from "./../components/home/Statistics";
import { MAP_INDICATORS } from "../utils/indicators";
import { getIndicatorMap } from "../api/worldBank";
import { indexByNumericId } from "../utils/worldBank";
import IndicatorTabs from "../components/home/IndicatorTabs";
import ErrorMessage from "../components/common/ErrorMessage";
import WorldMap from "../components/home/WorldMap";

const Home = () => {
  const [activeKey, setActiveKey] = useState(MAP_INDICATORS[0].key);
  const [mapData, setMapData] = useState({});
  const [error, setError] = useState(null);
  const contriesById = mapData[activeKey];

  // aktif inidakatör bilgisi
  const indicator = MAP_INDICATORS.find((item) => item.key === activeKey);

  useEffect(() => {
    if (mapData[activeKey]) return; // zaten yüklendi

    getIndicatorMap(activeKey)
      .then((records) =>
        setMapData((prev) => ({ ...prev, [activeKey]: indexByNumericId(records) })),
      )
      .catch((err) => setError(err.message));
  }, [activeKey, mapData]);

  // sekme değişince
  const selectIndicator = (key) => {
    setError(null);
    setActiveKey(key);
  };

  return (
    <>
      <Hero />

      <section className="container">
        <Statistics />
      </section>

      <section className="container py-14">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Harita</p>
            <h2 className="mt-1 text-3xl font-semibold">Bir gösterge, bir ülke seç</h2>
          </div>

          <CountrySearch countries={Object.values(contriesById || {})} />
        </div>

        <div className="mb-4">
          <IndicatorTabs active={activeKey} onChange={selectIndicator} />
        </div>

        {error ? (
          <div className="panel">
            <ErrorMessage message={error} />
          </div>
        ) : (
          <WorldMap indicator={indicator} countriesById={contriesById || {}} />
        )}
      </section>

      <footer className="container border-t border-paper-300/70 py-8 text-xs text-ink-500">
        Kaynak: Dünya Bankası Açık Veri (data.worldbank.org). Her ülke için en son yayımlanan değer
        gösterilir; yılı değerin yanında yazar.
      </footer>
    </>
  );
};

export default Home;
