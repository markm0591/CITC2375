import { Link } from "react-router";

export default function Header() {
  return (
    <header>
      <div className="content-width header-inner">
        <p className="site-name">
          <Link to="/">NFL QB Tracker</Link>
        </p>
        <nav aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/add">Add</Link>
        </nav>
      </div>
    </header>
  );
}
