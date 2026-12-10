import { useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { searchCountries } from "../../utils/worldBank";
import { getFlagUrl } from "./../../utils/countries";
import { useNavigate } from "react-router-dom";

const CountrySearch = ({ countries }) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // arama sonucuyla eşleşen ülkeleri filtrele
  const results = searchCountries(countries, query);

  return (
    <div className="relative w-full sm:w-72">
      <label className="search-field">
        <IoIosSearch className="text-ink-500" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ülke ara (ör. Japonya)"
          className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
        />
      </label>

      {results.length > 0 && (
        <ul className="search-results">
          {results.map((country) => (
            <li key={country.code}>
              <button
                className="search-result"
                onClick={() => navigate(`/country/${country.code}`)}
              >
                <img src={getFlagUrl(country.iso2)} className="flag" />
                {country.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CountrySearch;
