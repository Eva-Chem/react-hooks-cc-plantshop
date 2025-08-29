import React, { useEffect, useState } from "react";
import PlantForm from "./components/PlantForm";
import PlantList from "./components/PlantList";
import Search from "./components/Search";

function App() {
  const [plants, setPlants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch all plants from backend
  useEffect(() => {
    fetch("http://localhost:5001/plants")
      .then((res) => res.json())
      .then((data) => setPlants(data));
  }, []);

  // Add new plant
  function handleAddPlant(newPlant) {
    setPlants((prev) => [...prev, newPlant]);
  }

  // Toggle stock status
  function handleToggleStock(id) {
    setPlants((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, inStock: !(p.inStock ?? true) } : p
      )
    );
  }

  const filtered = plants.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <h1 className="title">
          Plantsy <span className="plant-icon" aria-hidden>🌿</span>
        </h1>
      </header>

      {/* New Plant Section */}
      <section className="new-plant">
        <h2 className="section-title">New Plant</h2>
        <PlantForm onAddPlant={handleAddPlant} />
      </section>

      {/* Search Section */}
      <section className="search-section">
        <h3 className="section-title">Search Plants:</h3>
        <Search value={searchTerm} onChange={setSearchTerm} />
      </section>

      {/* Plant Grid */}
      <PlantList plants={filtered} onToggleStock={handleToggleStock} />
    </div>
  );
}

export default App;
