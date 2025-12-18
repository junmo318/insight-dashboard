import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    fetch(`${apiBaseUrl}/api/health`)
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Failed to connect to backend"));
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Insight Dashboard</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;