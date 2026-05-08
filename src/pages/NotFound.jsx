import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>404</h1>
      <h2 style={styles.subtitle}>Page Not Found</h2>

      <p style={styles.text}>
        The page you are looking for doesn’t exist or has been moved.
      </p>

      <Link to="/" style={styles.button}>
        Go Back Home
      </Link>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center"
  },
  title: {
    fontSize: "80px",
    margin: "0",
    color: "#ff4d4f"
  },
  subtitle: {
    fontSize: "28px",
    margin: "10px 0"
  },
  text: {
    fontSize: "16px",
    color: "#666",
    marginBottom: "20px"
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#1976d2",
    color: "white",
    borderRadius: "6px",
    textDecoration: "none"
  }
};

export default NotFound;
