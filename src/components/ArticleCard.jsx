import { Link } from "react-router-dom";

export default function ArticleCard({ article }) {
  return (
    <div className="card">
      <img src={article.image} />
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>

      <Link to={`/article/${article.id}`}>
        <button>Read More</button>
      </Link>
    </div>
  );
}