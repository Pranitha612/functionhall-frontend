import { useState } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const [selectedForm, setSelectedForm] = useState("");
  const [message, setMessage] = useState("");

  // ✅ Use Vite environment variable
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  console.log("API BASE URL:", API_BASE_URL);

  // Form states
  const [userData, setUserData] = useState({ name: "", email: "", phone: "" });
  const [hallData, setHallData] = useState({ hallName: "", area: "", capacity: "", pricePerDay: "" });
  const [vendorData, setVendorData] = useState({
    vendorName: "",
    area: "",
    foodTypes: "",
    itemsProvided: "",
    customOrders: false,
  });

  const resetMessage = () => setMessage("");

  // ✅ Submit User
  const submitUser = async (e) => {
    e.preventDefault();
    resetMessage();
    try {
      const res = await axios.post(`${API_BASE_URL}/api/users`, userData, {
        headers: { "Content-Type": "application/json" },
      });
      setMessage(res.data.message || "User registered successfully");
      setUserData({ name: "", email: "", phone: "" });
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "User registration failed");
    }
  };

  // ✅ Submit Hall
  const submitHall = async (e) => {
    e.preventDefault();
    resetMessage();
    try {
      const payload = {
        ...hallData,
        capacity: Number(hallData.capacity),
        pricePerDay: Number(hallData.pricePerDay),
      };
      const res = await axios.post(`${API_BASE_URL}/api/halls`, payload, {
        headers: { "Content-Type": "application/json" },
      });
      setMessage(res.data.message || "Hall registered successfully");
      setHallData({ hallName: "", area: "", capacity: "", pricePerDay: "" });
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Hall registration failed");
    }
  };

  // ✅ Submit Vendor
  const submitVendor = async (e) => {
    e.preventDefault();
    resetMessage();
    try {
      const payload = {
        vendorName: vendorData.vendorName,
        area: vendorData.area,
        foodTypes: vendorData.foodTypes
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
        itemsProvided: vendorData.itemsProvided
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
        customOrders: vendorData.customOrders,
      };
      const res = await axios.post(`${API_BASE_URL}/api/vendors`, payload, {
        headers: { "Content-Type": "application/json" },
      });
      setMessage(res.data.message || "Vendor registered successfully");
      setVendorData({
        vendorName: "",
        area: "",
        foodTypes: "",
        itemsProvided: "",
        customOrders: false,
      });
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Vendor registration failed");
    }
  };

  return (
    <div className="container">
      <h1>Function Hall Booking System</h1>

      <div className="options">
        <button
          onClick={() => {
            setSelectedForm("user");
            setMessage("");
          }}
        >
          Register as User
        </button>
        <button
          onClick={() => {
            setSelectedForm("hall");
            setMessage("");
          }}
        >
          Register Hall
        </button>
        <button
          onClick={() => {
            setSelectedForm("vendor");
            setMessage("");
          }}
        >
          Register Vendor
        </button>
      </div>

      {message && <div className="message">{message}</div>}

      {selectedForm === "user" && (
        <form onSubmit={submitUser}>
          <input
            type="text"
            placeholder="Name"
            value={userData.name}
            onChange={(e) => setUserData({ ...userData, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={userData.email}
            onChange={(e) => setUserData({ ...userData, email: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Phone"
            value={userData.phone}
            onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
            required
          />
          <button type="submit">Submit</button>
        </form>
      )}

      {selectedForm === "hall" && (
        <form onSubmit={submitHall}>
          <input
            type="text"
            placeholder="Hall Name"
            value={hallData.hallName}
            onChange={(e) => setHallData({ ...hallData, hallName: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Area"
            value={hallData.area}
            onChange={(e) => setHallData({ ...hallData, area: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Capacity"
            value={hallData.capacity}
            onChange={(e) => setHallData({ ...hallData, capacity: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Price Per Day"
            value={hallData.pricePerDay}
            onChange={(e) => setHallData({ ...hallData, pricePerDay: e.target.value })}
            required
          />
          <button type="submit">Submit</button>
        </form>
      )}

      {selectedForm === "vendor" && (
        <form onSubmit={submitVendor}>
          <input
            type="text"
            placeholder="Vendor Name"
            value={vendorData.vendorName}
            onChange={(e) => setVendorData({ ...vendorData, vendorName: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Area"
            value={vendorData.area}
            onChange={(e) => setVendorData({ ...vendorData, area: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Food Types (comma separated)"
            value={vendorData.foodTypes}
            onChange={(e) => setVendorData({ ...vendorData, foodTypes: e.target.value })}
          />
          <input
            type="text"
            placeholder="Items Provided (comma separated)"
            value={vendorData.itemsProvided}
            onChange={(e) => setVendorData({ ...vendorData, itemsProvided: e.target.value })}
          />
          <label>
            <input
              type="checkbox"
              checked={vendorData.customOrders}
              onChange={(e) => setVendorData({ ...vendorData, customOrders: e.target.checked })}
            />{" "}
            Custom Orders
          </label>
          <button type="submit">Submit</button>
        </form>
      )}
    </div>
  );
}
