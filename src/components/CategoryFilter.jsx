import { useNavigate } from "react-router-dom";

export default function CategoryFilter() {
  const nav = useNavigate();

  return (
    <div className="filter">
      <button onClick={() => nav("/category/AI")}>AI</button>
      <button onClick={() => nav("/category/Web")}>Web</button>
    </div>
  );
}