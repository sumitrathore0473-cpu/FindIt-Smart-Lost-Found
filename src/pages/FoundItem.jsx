
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function FoundItem() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    description: "",
    location: "",
    date: "",
    image: null
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login first to report a found item.");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("type", "found");
      data.append("itemName", formData.itemName);
      data.append("category", formData.category);
      data.append("description", formData.description);
      data.append("location", formData.location);
      data.append("date", formData.date);

      if (formData.image) {
        data.append("image", formData.image);
      }

      const response = await fetch(
        "https://findit-smart-lost-found.onrender.com/api/items",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: data
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed");
      }

      setMessage("Found item reported successfully!");

      setFormData({
        itemName: "",
        category: "",
        description: "",
        location: "",
        date: "",
        image: null
      });

      e.target.reset();

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Report Found Item</h1>
        <p>Help someone get their belongings back.</p>

        <form onSubmit={handleSubmit}>
          <label>Item Name</label>
          <input
            type="text"
            name="itemName"
            placeholder="e.g. Blue Water Bottle"
            value={formData.itemName}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Documents">Documents</option>
            <option value="Accessories">Accessories</option>
            <option value="Other">Other</option>
          </select>

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Describe the item..."
            rows="4"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <label>Found Location</label>
          <input
            type="text"
            name="location"
            placeholder="Where did you find it?"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <label>Date Found</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <label>Upload Item Image (Optional)</label>
          <input
            type="file"
            name="image"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleChange}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Found Report"}
          </button>

          {message && <p>{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default FoundItem;

