

import { useState, useEffect } from "react";
import articles from "../data/articles";

export default function Slider() {
  const [index, setIndex] = useState(0);

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % articles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const current = articles[index];

  return (
    <div className="slider">
      <img src={current.image} alt={current.title} />
      <h3>{current.title}</h3>
    </div>
  );
}