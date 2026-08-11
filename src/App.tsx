import "./App.css";

import { Routes, Route } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";

import { LanguageProvider } from "./context/LanguageContext";

import Header from "./components/Header/Header";

import Hero from "./components/Hero/Hero";
import Results from "./components/Results/Results";
import Projects from "./components/Projects/Projects";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Contacts from "./components/Contacts/Contacts";

import Gin from "./pages/Gin/Gin";
import Bugulma from "./pages/Bugulma/Bugulma";
import Whisky from "./pages/whisky/Whisky";
import Soju from "./pages/soju/Soju";

function HomePage() {
  return (
    <>
      <Header />

      <Hero />

      <Results />

      <Projects />

      <About />

      <Experience />

      <Contacts />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/projects/gin"
          element={<Gin />}
        />

        <Route
          path="/projects/bugulma"
          element={<Bugulma />}
        />

        <Route
          path="/projects/whisky"
          element={<Whisky />}
        />

        <Route
          path="/projects/soju"
          element={<Soju />}
        />
      </Routes>
    </LanguageProvider>
  );
}