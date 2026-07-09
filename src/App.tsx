import { Link, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Normal";
import About from "./pages/Pre";

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link> |{" "}
        <Link to="/dashboard">Dashboard</Link>
      </nav>

      <Routes>
        {/* prerendered routes */}

        {/* <Route path="/" element={<Home />} /> */}

        <Route path="/about" element={<About />} />

        {/* normal CSR route */}

        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  );
}
