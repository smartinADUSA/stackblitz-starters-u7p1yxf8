"use client";

import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [filter, setFilter] = useState("all");

  async function search(value) {
    const response = await fetch(
      "/api/search?q=" + encodeURIComponent(value)
    );

    const data = await response.json();

    setResults(data);
  }

  function estimateWaterScore(item) {
    let score = 0;

    const category = (item.category || "").toLowerCase();
    const name = (item.name || "").toLowerCase();

    if (category.includes("beverage")) score += 50;

    if (
      name.includes("juice") ||
      name.includes("water") ||
      name.includes("lemonade") ||
      name.includes("tea")
    ) {
      score += 30;
    }

    if (item.calories <= 60) {
      score += 20;
    }

    return score;
  }

  function getGLP1Score(item) {
    let score = 0;

    if (item.protein >= 10) score += 40;

    if (item.fiber >= 6) score += 40;

    if (estimateWaterScore(item) >= 60) score += 20;

    return score;
  }

  const filteredResults = results.filter((item) => {
    if (filter === "all") return true;

    if (filter === "glp1") {
      return getGLP1Score(item) >= 40;
    }

    return true;
  });

  return (
    <main style={{ padding: 20 }}>
      <h1>Better Bites</h1>

      <input
        value={query}
        onChange={(e) => {
          const value = e.target.value;
          setQuery(value);
          search(value);
        }}
        placeholder="Search products..."
        style={{
          padding: "10px",
          width: "400px",
          marginBottom: "20px",
        }}
      />

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setFilter("all")}>
          All Products
        </button>

        <button
          onClick={() => setFilter("glp1")}
          style={{ marginLeft: "10px" }}
        >
          GLP-1 Friendly
        </button>
      </div>

      {filteredResults.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid #ddd",
            padding: "12px",
            marginBottom: "12px",
            borderRadius: "8px",
          }}
        >
          <h3>{item.name}</h3>

          <p>
            <strong>Brand:</strong> {item.brand}
          </p>

          <p>
            <strong>Category:</strong> {item.category}
          </p>

          <div style={{ marginBottom: "10px" }}>
            {item.protein >= 10 && (
              <span style={tagStyle}>💪 High Protein</span>
            )}

            {item.fiber >= 6 && (
              <span style={tagStyle}>🌾 20%+ Fiber DV</span>
            )}

            {item.calories <= 100 && (
              <span style={tagStyle}>🔥 Low Calorie</span>
            )}

            {item.vegan && (
              <span style={tagStyle}>🌱 Vegan</span>
            )}

            {item.glutenFree && (
              <span style={tagStyle}>🚫 Gluten Free</span>
            )}
          </div>

          {getGLP1Score(item) >= 40 && (
            <div
              style={{
                backgroundColor: "#16a34a",
                color: "white",
                padding: "6px 10px",
                borderRadius: "6px",
                display: "inline-block",
                marginBottom: "10px",
              }}
            >
              ✅ GLP-1 Recommended
            </div>
          )}

          <p>
            <strong>GLP-1 Score:</strong>{" "}
            {getGLP1Score(item)}/100
          </p>

          <p>
            <strong>Water Score:</strong>{" "}
            {estimateWaterScore(item)}
          </p>

          <p>
            <strong>Protein Test:</strong>{" "}
            {item.protein >= 10 ? "✅ Pass" : "❌ Fail"}
          </p>

          <p>
            <strong>Fiber Test:</strong>{" "}
            {item.fiber >= 6 ? "✅ Pass" : "❌ Fail"}
          </p>

          <p>
            <strong>Water Test:</strong>{" "}
            {estimateWaterScore(item) >= 60
              ? "✅ Pass"
              : "❌ Fail"}
          </p>

          <p>Calories: {item.calories}</p>
          <p>Protein: {item.protein}g</p>
          <p>Fiber: {item.fiber}g</p>
          <p>Sodium: {item.sodium}mg</p>
        </div>
      ))}
    </main>
  );
}

const tagStyle = {
  display: "inline-block",
  backgroundColor: "#22c55e",
  color: "white",
  padding: "4px 8px",
  borderRadius: "12px",
  marginRight: "6px",
  marginBottom: "6px",
  fontSize: "12px",
};
``