import React from "react";

function SearchBar({ setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search tasks..."
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;