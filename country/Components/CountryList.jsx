import { useEffect, useState } from "react";
import CountryCard from "./CountryCard";
import CountriesListSmier from "./CountriesListSmier";

const CountryList = ({ query }) => {
  const [CountrysData, setCountrysData] = useState([]);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/independent?status=true")
      .then((res) => res.json())
      .then((data) => {
        setCountrysData(data);
      });
  }, []);

  return (
    <>
      {!CountrysData.length ? (
        <CountriesListSmier />
      ) : (
        <div className="countries-container">
          {CountrysData.filter((country) =>
            country.name.common.toLocaleLowerCase().includes(query) || country.region.toLocaleLowerCase().includes(query)
          ).map((country) => {
            return (
              <CountryCard
                key={country.name.common}
                name={country.name.common}
                flag={country.flags.svg}
                population={country.population}
                region={country.region}
                capital={country.capital?.[0]}
              />
            );
          })}
        </div>
      )}
    </>
  );
};

export default CountryList;
