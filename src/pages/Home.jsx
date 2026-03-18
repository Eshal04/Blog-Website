import { useState } from "react";
import Hero from "../components/HeroSection";
import Slider from "../components/Slider";
import Featured from "../components/Featured";
import CategoryFilter from "../components/CategoryFilter";
import LayoutToggle from "../components/LayoutToggle";
import ArticleCard from "../components/ArticleCard";
import Sidebar from "../components/Sidebar";
import Newsletter from "../components/Newsletter";
import articles from "../data/articles";

export default function Home() {
  const [layout, setLayout] = useState("grid");

  return (
    <>
      <Hero />
      <Slider />
      <Featured />
      <CategoryFilter />
      <LayoutToggle layout={layout} setLayout={setLayout} />

      {/* MAIN LAYOUT */}
      <div className="layout">
        {/* LEFT SIDE: Articles */}
        <div className={layout === "grid" ? "grid" : "list"}>
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>

        {/* RIGHT SIDE: Sidebar + Best Articles */}
        <div className="sidebar-wrapper">
          <Sidebar />

          <div className="best-articles">
            <h3><b>Best Articles</b></h3>
            <ul>
              {articles.slice(0, 3).map((a) => (
                <li key={a.id}>{a.title}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
  <Slider />
      <Newsletter />
    </>
  );
}