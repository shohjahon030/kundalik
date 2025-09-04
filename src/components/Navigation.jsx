"use client"

import { Link, useLocation } from "react-router-dom"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import "./Navigation.css"

function Navigation() {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const getDayNumbers = () => {
    return Array.from({ length: 30 }, (_, i) => i + 1)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <motion.h1
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            Mening Kundaligim
          </motion.h1>
        </Link>

        <div className="nav-links">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/" className={`nav-link ${location.pathname === "/" ? "active" : ""}`}>
              Bosh sahifa
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/about" className={`nav-link ${location.pathname === "/about" ? "active" : ""}`}>
              Men haqimda
            </Link>
          </motion.div>

          <div className="dropdown">
            <motion.button
              className="dropdown-btn"
              onClick={toggleMenu}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Kunlar
              <motion.span
                className="dropdown-arrow"
                animate={{ rotate: isMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                ▼
              </motion.span>
            </motion.button>

            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  className="dropdown-content"
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="days-grid">
                    {getDayNumbers().map((day, index) => (
                      <motion.div
                        key={day}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.02, duration: 0.3 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Link
                          to={`/day/${day}`}
                          className={`day-link ${location.pathname === `/day/${day}` ? "active" : ""}`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {day}-kun
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
