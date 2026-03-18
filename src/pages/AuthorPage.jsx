import { useParams } from "react-router-dom";
import articles from "../data/articles";

export default function AuthorPage() {
  const { name } = useParams();

  return articles
    .filter(a => a.author === name)
    .map(a => <p key={a.id}>{a.title}</p>);
}