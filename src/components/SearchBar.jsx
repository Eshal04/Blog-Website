import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [q, setQ] = useState("");
  const nav = useNavigate();

  return (
    <div className="search">
      <input onChange={(e) => setQ(e.target.value)} />
      <button onClick={() => nav(`/search/${q}`)}>Search</button>
    </div>
  );
}