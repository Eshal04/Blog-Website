import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>Trending</h3>
      <ul>
        <li><Link to="/article/1">Future of Artificial Intelligence</Link></li>
        <li><Link to="/article/2">Modern React Best Practices</Link></li>
        <li><Link to="/article/3">Machine Learning Basics</Link></li>
        <li><Link to="/article/4">Web Development Trends</Link></li>
        <li><Link to="/article/5">Introduction to Cyber Security</Link></li>
      </ul>

      <h3>Tags</h3>
      <div className="tags">
        {["AI", "React", "ML", "Web", "Security"].map(tag => (
          <Link key={tag} to={`/tag/${tag}`} className="tag">
            {tag}
          </Link>
        ))}
      </div>
    </aside>
  );
}