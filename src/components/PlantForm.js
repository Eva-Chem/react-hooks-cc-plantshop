import React, { useState } from "react";

export default function PlantForm({ onAddPlant }) {
  const [form, setForm] = useState({ name: "", image: "", price: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      image: form.image.trim(),
      price: parseFloat(form.price),
      inStock: true
    };
    if (!payload.name || !payload.image || isNaN(payload.price)) return;

    fetch("http://localhost:5001/plants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then((res) => res.json())
      .then((plant) => {
        onAddPlant(plant);
        setForm({ name: "", image: "", price: "" });
      });
  }

  return (
    <form className="plant-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Plant Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        type="text"
        name="image"
        placeholder="Image URL"
        value={form.image}
        onChange={handleChange}
      />
      <input
        type="number"
        step="0.01"
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      />
      <button type="submit" className="add-btn">Add Plant</button>
    </form>
  );
}
