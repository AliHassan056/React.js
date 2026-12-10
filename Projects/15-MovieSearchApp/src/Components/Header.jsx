import React, { useContext } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { moviesContext } from "../Store/MoviesContext";

const Header = () => {
  const [searchedMovie, setSearchedMovie] = useContext(moviesContext);
  const handleForm = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const Moviesearched = formData.get("searchedMovie");
    setSearchedMovie(Moviesearched);
  };
  return (
    <>
      <nav className="navbar bg-1 fg-2">
        <div className="container-fluid">
          <a className="navbar-brand">Movie Search</a>
          <form className="d-flex" role="search" onSubmit={handleForm}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
              name="searchedMovie"
            />
            <button className="btn-outline theme-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </nav>
    </>
  );
};

export default Header;
