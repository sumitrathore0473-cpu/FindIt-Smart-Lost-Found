
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LostItem from "./pages/LostItem";
import FoundItem from "./pages/FoundItem";
import Matches from "./pages/Matches";
import MyItems from "./pages/MyItems";

import "./App.css";
import "./styles/Home.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/report-lost" element={<LostItem />} />
        <Route path="/report-found" element={<FoundItem />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/my-items" element={<MyItems />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
