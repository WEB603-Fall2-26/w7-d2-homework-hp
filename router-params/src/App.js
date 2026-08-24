import React from "react";
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const media = {
  Netflix:
    "https://upload.wikimedia.org/wikipedia/commons/6/69/Netflix_logo.svg",
  HBOMax: "https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg",
  Hulu: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='80'><rect width='100%' height='100%' fill='%230' /><text x='50%' y='50%' font-size='36' fill='%23fff' dominant-baseline='middle' text-anchor='middle' font-family='Arial'>Hulu</text></svg>",
  
  PrimeVideo:
    "https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png"
};

function SelectedApp() {
  const { appName } = useParams();
  return (
    <div>
      <h3>
        You Selected:<span>{appName}</span>
      </h3>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <h1>TV APPS</h1>
        <div className="logos">
          <Link to="/Netflix">
            <img src={media.Netflix} alt="Netflix" className="nf" />
          </Link>
          <Link to="/HBOMax">
            <img src={media.HBOMax} alt="HBOMax" className="hb" />
          </Link>
          <Link to="/Hulu">
            <img src={media.Hulu} alt="Hulu" className="hu" />
          </Link>
          <Link to="/PrimeVideo">
            <img src={media.PrimeVideo} alt="PrimeVideo" className="pr" />
          </Link>
        </div>

        <Routes>
          <Route path="/:appName" element={<SelectedApp />} />
          <Route path="/" element={<div /> } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
