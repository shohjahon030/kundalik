"use client"
import { Routes, Route } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import { useLocation } from "react-router-dom"
import Navigation from "./components/Navigation"
import Home from "./pages/Home"
import About from "./pages/About"
import DailySchedule from "./pages/DailySchedule"
import "./App.css"

function App() {
  const location = useLocation()

  return (
    <div className="app">
      <Navigation />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/day/:dayNumber" element={<DailySchedule />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
