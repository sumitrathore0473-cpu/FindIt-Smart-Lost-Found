
import "../styles/Matches.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Matches() {
  const [lostItems, setLostItems] = useState([]);
  const [matches, setMatches] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://findit-smart-lost-found.onrender.com/api/items?type=lost&limit=50")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setLostItems(data.items || []);
        } else {
          setMessage("Could not load lost items.");
        }
      })
      .catch(() => {
        setMessage("Backend connection failed.");
      });
  }, []);

  const findMatches = async (item) => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    setSelectedItem(item);
    setMatches([]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        `https://findit-smart-lost-found.onrender.com/api/matches/${item._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Unable to find matches.");
      } else {
        setMatches(data.matches || []);

        if (!data.matches?.length) {
          setMessage("No matching found items yet.");
        }
      }
    } catch {
      setMessage("Backend connection failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="matches-page">

      <h1>Smart Item Matches</h1>
      <p>Find found items that may match a lost item.</p>

      <h2>Lost Items</h2>

      {lostItems.length === 0 && (
        <p>No lost items available.</p>
      )}

      <div className="matches-list">
        {lostItems.map((item) => (
          <div className="match-card" key={item._id}>

            <h3>{item.itemName}</h3>

            <p>Category: {item.category}</p>
            <p>Location: {item.location}</p>
            <p>Date: {item.date}</p>

            <button onClick={() => findMatches(item)}>
              Find Matches
            </button>

          </div>
        ))}
      </div>

      {selectedItem && (
        <section className="match-results">

          <h2>Results for: {selectedItem.itemName}</h2>

          {loading && (
            <p>Searching for matches...</p>
          )}

          {message && (
            <p>{message}</p>
          )}

          {matches.map((result, index) => (
            <div
              className="match-card"
              key={result.item._id || index}
            >

              <h3>{result.item.itemName}</h3>

              <p className="match-score">
                Match Score:
                <span>{result.matchScore}%</span>
              </p>

              <p>Category: {result.item.category}</p>
              <p>Location: {result.item.location}</p>
              <p>Date: {result.item.date}</p>
              <p>Description: {result.item.description}</p>

            </div>
          ))}

        </section>
      )}

    </div>
  );
}

export default Matches;

