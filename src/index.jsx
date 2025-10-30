import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./App.jsx";
import CipherScreen from "./CipherScreen.jsx"; 
import PlayfairScreen from "./PlayfairScreen.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cipher" element={<CipherScreen />} />
        <Route path="/playfair" element={< PlayfairScreen/>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
