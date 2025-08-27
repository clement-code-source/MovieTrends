
import {Link}  from "react-router-dom";
import "../App.css";

export default function Navbar() {
  return (
    <div className="navbarcontainer">
      <Link to="/" className="navlink">Home</Link>
      <Link to="/watchlist" className="navlink">Watchlist</Link>
    </div>
  );
}
