import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import Hero from "./components/Hero.jsx";
import Summary from "./components/Summary.jsx";
import EventOne from "./components/EventOne.jsx";
import HowToMakeCard from "./components/HowToMakeCard.jsx";
import EventTwo from "./components/EventTwo.jsx";
import Notice from "./components/Notice.jsx";

function App() {
  return (
    <main className="page-shell">
      <Hero />
      <Summary />
      <EventOne />
      <HowToMakeCard />
      <EventTwo />
      <Notice />
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
