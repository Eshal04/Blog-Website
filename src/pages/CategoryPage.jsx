import { useParams, Link } from "react-router-dom";
import articles from "../data/articles";

export default function CategoryPage() {
  const { name } = useParams();
  const filteredArticles = articles.filter(a => a.category === name);

  return (
    <div className="category-page" style={{ maxWidth: "900px", margin: "50px auto", padding: "0 20px" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Category: {name}</h1>

      {filteredArticles.length === 0 ? (
        <p>No articles found in this category.</p>
      ) : (
        filteredArticles.map(a => (
          <Link 
            to={`/article/${a.id}`} 
            key={a.id} 
            style={{
              display: "block",
              marginBottom: "15px",
              textDecoration: "none",
              color: "#0f172a",
              padding: "15px",
              borderRadius: "10px",
              background: "#f8fafc",
              boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
              transition: "0.3s"
            }}
          >
            <h3>{a.title}</h3>
          </Link>
        ))
      )}
    </div>
  );
}