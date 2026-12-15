import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { getCountryColor } from "../../utils/format";
import MapLegend from "./MapLegend";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import HoverCard from "./HoverCard";

// Dünya haritasının ülke sınırları (TopoJSON). Her ülkenin id'si ISO sayısal kodudur.
export const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const WorldMap = ({ indicator, countriesById }) => {
  const [hovered, setHovered] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="panel relative overflow-hidden">
      <ComposableMap projection="geoEqualEarth" projectionConfig={{ scale: 175, height: 440 }}>
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => {
              // "004" -> API'daki id ile karşılaştırıp verisini bul
              const id = Number(geo.id);
              const data = countriesById[id];

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  className="map-country"
                  aria-label={geo.properties.name}
                  style={{ "--fill": getCountryColor(indicator.steps, data?.value) }}
                  data-clickable={Boolean(data)}
                  onMouseEnter={() => setHovered({ name: geo.properties.name, id })}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => data && navigate(`/country/${data.code}`)}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      {hovered && (
        <HoverCard
          name={hovered.name}
          data={countriesById[hovered.id]}
          indicatorKey={indicator.key}
        />
      )}

      <MapLegend indicator={indicator} />
    </div>
  );
};

export default WorldMap;
