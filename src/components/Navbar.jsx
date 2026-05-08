import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <Link to="/">Dashboard</Link>
      <Link to="/goals">Goals</Link>
      <Link to="/goals/new">New Goal</Link>
      <Link to="/categories">Categories</Link>
      <Link to="/settings">Settings</Link>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    gap: "15px",
    padding: "10px",
    backgroundColor: "#1976d2"
  }
};

export default Navbar;
