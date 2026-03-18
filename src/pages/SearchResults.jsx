import { useParams } from "react-router-dom";
import articles from "../data/articles";

export default function SearchResults() {
  const { query } = useParams();

  return articles
    .filter(a =>
      a.title.toLowerCase().includes(query.toLowerCase())
    )
    .map(a => <p key={a.id}>{a.title}</p>);
}