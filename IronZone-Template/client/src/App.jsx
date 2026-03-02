import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Global Styles
import './index.css';         // Theme definitions and base layout
import './styles/main.css';   // Navbar, Hero, Components, Footer
import './App.css';           // App shell overrides

// Components & Pages
import Navbar1 from "./assets/components/navbar";
import Footer from "./assets/components/footer";
import Home from "./assets/pages/Home";
import About from "./assets/pages/about";
import ClassCard from "./assets/components/classcard";
import Contact from "./assets/pages/Contact";
import Plans from "./assets/pages/plans";
import Schedule from "./assets/pages/Schedule";
import Gallery from "./assets/pages/Gallery";
import Login from './assets/pages/login';

function App() {
  return (
    <BrowserRouter>
      {/* 
        This is the main root wrapper for the application.
        The <Navbar1 /> is fixed at the top, <main> holds the page content,
        and <Footer /> rests at the bottom.
      */}
      <Navbar1 />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/classes" element={<ClassCard />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
