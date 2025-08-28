import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import News from "./components/News";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<News />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
