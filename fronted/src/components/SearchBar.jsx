import React from "react";
import { FaSearch } from "react-icons/fa";
import "../styles/SearchBar.css";

const SearchBar = ({ placeholder, value, onChange, onSearch }) => {
  return (
    <div className="search-container">
      <FaSearch className="search-icon" />
      <input
        type="text"
        className="search-input"
        placeholder={placeholder || "Buscar..."}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button className="search-button" onClick={onSearch}>
        Buscar
      </button>
    </div>
  );
};

export default SearchBar;
