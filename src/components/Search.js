import React from "react";

export default function Search({ value, onChange }) {
  return (
    <input
      className="search-input"
      type="text"
      placeholder="type a name to search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
