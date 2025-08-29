import React from "react";

export default function PlantCard({ plant, onToggleStock }) {
  const inStock = plant.inStock ?? true;

  return (
    <div className="plant-card">
      <img src={plant.image} alt={plant.name} className="plant-img" />
      <h4 className="plant-name">{plant.name}</h4>
      <p className="plant-price">Price: {Number(plant.price).toFixed(2)}</p>
      <button
        type="button"
        className={`stock-badge ${inStock ? "in" : "out"}`}
        onClick={() => onToggleStock(plant.id)}
      >
        {inStock ? "In Stock" : "Out of Stock"}
      </button>
    </div>
  );
}
