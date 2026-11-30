
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [items, setItems] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(
          "https://findit-smart-lost-found.onrender.com/api/items?limit=6"
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load items");
        }

        setItems(data.items);
        setTotalItems(data.totalItems);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  return (
    <main className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            SMART LOST & FOUND PLATFORM
          </span>

          <h1>
            Lost Something?
            <br />
            <span>Let's Find It Together.</span>
          </h1>

          <p>
            Lost your belongings or found something that belongs
            to someone else? FindIt helps reconnect people with
            their missing items through smart matching.
          </p>

          <div className="hero-buttons">
            <Link to="/report-lost" className="primary-btn">
              Report Lost Item →
            </Link>

            <Link to="/report-found" className="secondary-btn">
              Report Found Item
            </Link>
          </div>

          <div className="trust-text">
            Simple • Smart • Community Powered
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats">
        <div className="stat-card">
          <h2>{totalItems}</h2>
          <p>Items Reported</p>
        </div>

        <div className="stat-card">
          <h2>75+</h2>
          <p>Potential Matches</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Items Reconnected</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Finding Lost Items Made Easier</h2>
          <p>
            Three simple steps to help belongings find their way home.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Report an Item</h3>
            <p>
              Share the item's name, description, location and date.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>Smart Matching</h3>
            <p>
              Our matching system suggests reports that may describe
              the same item.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Reconnect</h3>
            <p>
              Review possible matches and coordinate a safe recovery.
            </p>
          </article>
        </div>
      </section>

      {/* Recent Items Section */}
      <section className="features">
        <div className="section-heading">
          <span>RECENT REPORTS</span>
          <h2>Recently Reported Items</h2>
          <p>Latest lost and found items reported by users.</p>
        </div>

        {loading && <p>Loading items...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && items.length === 0 && (
          <p>No items reported yet.</p>
        )}

        <div className="feature-grid">
          {items.map((item) => (
            <article className="feature-card" key={item._id}>
              {item.image && (
                <img
                  src={`https://findit-smart-lost-found.onrender.com${item.image}`}
                  alt={item.itemName}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "10px"
                  }}
                />
              )}

              <h3>{item.itemName}</h3>

              <p>
                <strong>Type:</strong> {item.type.toUpperCase()}
              </p>

              <p>
                <strong>Category:</strong> {item.category}
              </p>

              <p>
                <strong>Location:</strong> {item.location}
              </p>

              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;

