import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Service from "./pages/Service";
import Clients from "./pages/Clients";
import Portfolio from "./pages/Portfolio";
import Counter from "./components/Counter";
import ThemeToggle from "./components/ThemeToggle";
import StudentCard from "./components/StudentCard";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "10px", background: "#ddd" }}>
        <Link to="/">Home</Link> | 
        <Link to="/products">Products</Link> | 
        <Link to="/service">Service</Link> | 
        <Link to="/clients">Clients</Link> | 
        <Link to="/portfolio">Portfolio</Link>
      </nav>

      <ThemeToggle />
      <Counter />

      <StudentCard name="VARSHIKA S" department="ECE" cgpa={7.9} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/service" element={<Service />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
    </BrowserRouter>
  );
}