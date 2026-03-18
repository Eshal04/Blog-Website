import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const nav = useNavigate();

  return (
    <section className="hero">
      <h1>TechDaily</h1>
      <p>Stay updated with latest tech trends</p>
      <button onClick={() => nav("About")}>
        About us
      </button>
    </section>
  );
}