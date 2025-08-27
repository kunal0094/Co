import { createContext, useContext, useEffect, useState } from "react";
import CountryList from "./CountryList";
import SearchBar from "./SearchBar";
import SelectMenu from "./SelectMenu";
import { Them } from "../src/Contexts/ThemContext";

const Home = () => {
  const [query, setQuery] = useState("");
  let a = useContext(Them);
  // console.log(a);
  return (
    <main>
      <div className="search-filter-container">
        <SearchBar setQuery={setQuery} />
        <SelectMenu setQuery={setQuery} />
      </div>

      {query === "india" ? "" : <CountryList query={query} />}
    </main>
  );
};

export default Home;
