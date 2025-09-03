import React from "react";
import "./App.css";
import NavBar from "./components/Nav_bar"
import Dashboard from "./pages/Dashboard"
import Incidents from "./pages/Incidents"
import Engineers from "./pages/Engineers"
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
const App = () => {
  return (
    <Router>
      <div className="font-inter">
        <NavBar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/incidents" element={<Incidents />} />
          <Route path="/engineers" element={<Engineers />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;