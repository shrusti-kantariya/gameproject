import { useState } from "react";
import "./App.css";
import Home from "./Home";
import Header from "./Common/Header";
import Footer from "./Common/Footer";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Games from "./Games";
import GameDetails from "./GameDetails";
import Contact from "./Contact";
import About from "./About";

function Base() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Base />}>
            <Route path="" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/games" element={<Games />} />
            <Route path="/gamedetails/:id" element={<GameDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/search" element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
