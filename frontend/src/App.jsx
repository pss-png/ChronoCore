import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar.jsx";

import Home from "./Pages/Home.jsx";
import Manage from "./Manage/Manage.jsx";
import Report from "./Pages/Report.jsx";

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/manage" element={<Manage />} />
          <Route path="/report" element={<Report />} />
          <Route path="/reports" element={<Report />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
