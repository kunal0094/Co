import { useEffect, useState } from "react";
import { Link, Links, useParams } from "react-router-dom";

const CountryDetail = () => {
  const param = useParams();
  let countryName = param.country;
  const [countryData, SetCountryData] = useState(null);
  const [notFound, SetNotFond] = useState(false);
  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
      .then((res) => res.json())
      .then(([data]) => {
        SetCountryData({
          name: data.name.common,
          flag: data.flags.svg,
          population: data.population.toLocaleString("en-IN"),
          region: data.region,
          subregion: data.subregion,
          capital: data.capital,
          tld: data.tld,
          borders: [],
        });
        if (!data.borders) {
          data.borders = [];
        }
        data.borders.map((border) => {
          return fetch(`https://restcountries.com/v3.1/alpha/${border}`)
            .then((res) => res.json())
            .then(([BorderCountry]) => {
              return BorderCountry.name.common;
            })
            .then((borders) =>
              SetCountryData((pre) => {
                ({ ...pre, borders });
              })
            );
        });
      })
      .catch((err) => {
        SetNotFond(true);
      });
  }, [countryName]);
  if (notFound) {
    return <div>Country not Found</div>;
  }
  return (
    <>
      {countryData === null ? (
        "Loading...."
      ) : (
        <main>
          <div className="country-details-container">
            <span className="back-button" onClick={() => history.back()}>
              <i className="fa-solid fa-arrow-left"></i>&nbsp; Back
            </span>
            <div className="country-deatails">
              {/* <img src={countryData.flag} alt={`${countryData.name} Flag`} /> */}
              <div className="details-text-container">
                <h1>{countryData.name}</h1>
                <div className="deatails-text">
                  <p>
                    <b>Population:</b>
                    <span className="population">{countryData.population}</span>
                  </p>
                  <p>
                    <b>Region: </b>
                    <span className="region">{countryData.region}</span>
                  </p>
                  <p>
                    <b>Sub Region: </b>
                    <span className="sub-region">{countryData.subregion}</span>
                  </p>
                  <p>
                    <b>Capital: </b>
                    <span className="capital">{countryData.capital}</span>
                  </p>
                  <p>
                    <b>Top Level Domain: </b>
                    <span className="top-domain">{countryData.tld}</span>
                  </p>
                </div>
                {countryData.borders.length !== 0 && (
                  <div className="boder-country">
                    <b>
                      Border Countrains:
                      {countryData.borders.map((border) => (
                        <Link key={border} to={`/${border}`}>
                          {border}
                        </Link>
                      ))}
                    </b>
                    &nbsp;
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      )}
    </>
  );
};

export default CountryDetail;
