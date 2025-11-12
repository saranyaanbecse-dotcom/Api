import { useState, useEffect } from "react";

function App() {
  // 1️⃣ State Management
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("general");

  // 2️⃣ Fetching Logic
  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true); // Show loader before fetching

      try {
        // Example: simulate category-based API call
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_limit=5&category=${categoryFilter}`
        );
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setIsLoading(false); // Hide loader after fetch completes
      }
    };

    fetchPosts();
  }, [categoryFilter]); // Dependency → re-fetch on category change

  // 3️⃣ Handlers for user interaction
  const handleCategoryChange = (category) => {
    setCategoryFilter(category);
  };

  return (
    <div style={styles.container}>
      <h1>📰 Dynamic API Data Fetcher</h1>
      <p>
        Current category: <strong>{categoryFilter}</strong>
      </p>

      {/* Buttons to change category filter */}
      <div style={styles.buttons}>
        <button
          onClick={() => handleCategoryChange("general")}
          style={styles.button}
        >
          Category A
        </button>
        <button
          onClick={() => handleCategoryChange("tech")}
          style={styles.button}
        >
          Category B
        </button>
        <button
          onClick={() => handleCategoryChange("sports")}
          style={styles.button}
        >
          Category C
        </button>
      </div>

      {/* Loading or Posts Display */}
      {isLoading ? (
        <p style={styles.loading}>Loading posts...</p>
      ) : (
        <ul style={styles.postList}>
          {posts.map((post) => (
            <li key={post.id} style={styles.postItem}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// 🎨 Basic Inline Styles
const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    marginLeft:"300px",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "20px",
  },
  button: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#007bff",
    color: "white",
    cursor: "pointer",
  },
  loading: {
    color: "gray",
    fontStyle: "italic",
  },
  postList: {
    listStyleType: "none",
    padding: 0,
    textAlign: "left",
  },
  postItem: {
    backgroundColor: "#f9f9f9",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "10px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
};

export default App;
