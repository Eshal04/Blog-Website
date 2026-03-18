import { useParams } from "react-router-dom";
import articles from "../data/articles";

export default function TagPage() {
  const { name } = useParams();

  return articles
    .filter(a => a.tags.includes(name))
    .map(a => <p key={a.id}>{a.title}</p>);
}