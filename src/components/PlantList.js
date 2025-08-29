import React from "react";
import PlantCard from "./PlantCard";

export default function PlantList({ plants, onToggleStock }) {
  return (
    <div className="plant-list">
      {plants.map((plant) => (
        <PlantCard
          key={plant.id}
          plant={plant}
          onToggleStock={onToggleStock}
        />
      ))}
    </div>
  );
}
