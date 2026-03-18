import articles from "../data/articles";
import ArticleCard from "./ArticleCard";

export default function Featured() {
  return (
    <section className="featured">
      <h2><center>Featured Articles</center></h2>

      <div className="grid">
        {articles.slice(0, 3).map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </section>
  );
}