import "./CountriesListSmier.css";
const CountriesListSmier = () => {
  return (
    <div className="countries-container">
      {Array.from({ length: 10 }).map((el, i) => (
        <div key={i} className="country-card simmir-card"></div>
      ))}
    </div>
  );
};

export default CountriesListSmier;
