import { useState } from "react";

const Header = () => {
  const [isdark, SetIsDark] = useState(
    JSON.parse(localStorage.getItem("isDarkMode"))
  );

  if (isdark) {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
  return (
    <>
      <header className="header-container">
        <div className="header-content">
          <h1 className="title">
            <a href="index.html">Where in the World ?</a>
          </h1>
          <p
            className="theme-changer"
            onClick={() => {
              SetIsDark(!isdark);
              localStorage.setItem("isDarkMode", !isdark);
            }}
          >
            <i
              id="theme-icon"
              className={`fa-solid fa-${isdark ? "sun" : "moon"}`}
            >
              &nbsp;&nbsp;
            </i>
            <span>{`${isdark ? "Light mode" : "Dark mode"}`}</span>
          </p>
        </div>
      </header>
    </>
  );
};

export default Header;
