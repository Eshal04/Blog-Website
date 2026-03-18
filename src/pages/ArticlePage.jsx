import { useParams } from "react-router-dom";
import articles from "../data/articles";

export default function ArticlePage() {
  const { id } = useParams();
  const article = articles.find(a => a.id === parseInt(id));

  if (!article) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Article Not Found</h2>;
  }

  return (
    <div className="article-page" style={{ maxWidth: "800px", margin: "50px auto", padding: "0 20px" }}>
      <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>{article.title}</h1>
      <img 
        src={article.image} 
        alt={article.title} 
        style={{ width: "100%", borderRadius: "15px", marginBottom: "30px" }} 
      />
      <div 
        className="article-content" 
        dangerouslySetInnerHTML={{ __html: article.content }}
        style={{ fontSize: "18px", lineHeight: "1.8", color: "#334155" }}
      />
    </div>
  );
}