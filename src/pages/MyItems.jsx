
import { useEffect, useState } from "react";

const API_URL = "https://findit-smart-lost-found.onrender.com";

function MyItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyItems = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please login to view your reported items.");
          return;
        }

        const response = await fetch(
          `${API_URL}/api/items/my-items`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load items");
        }

        setItems(result.items || []);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyItems();
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading your items...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: "center" }}>{error}</h2>;
  }

  return (
    <div style={{ padding: "40px 8%" }}>
      <h1>My Reported Items</h1>
      <p>Manage all your lost and found reports.</p>

      <h3>Total Reports: {items.length}</h3>

      {items.length === 0 ? (
        <p>You haven't reported any items yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "25px",
            marginTop: "25px"
          }}
        >
          {items.map((item) => (
            <div
              key={item._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "12px",
                padding: "18px",
                background: "white"
              }}
            >
              {item.image && (
                <img
                  src={`${API_URL}${item.image}`}
                  alt={item.itemName}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "8px"
                  }}
                />
              )}

              <h2>{item.itemName}</h2>

              <p>
                <strong>Type:</strong> {item.type}
              </p>

              <p>
                <strong>Category:</strong> {item.category}
              </p>

              <p>
                <strong>Description:</strong> {item.description}
              </p>

              <p>
                <strong>Location:</strong> {item.location}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(item.date).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyItems;
