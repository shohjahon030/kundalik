"use client"

import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import dataManager from "../utils/dataManager"
import "./Home.css"
import shm from "../images/shm.jpg"
import Ras from "../images/ras.jpg"
import { div } from "framer-motion/client"

function Home() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    setStats(dataManager.getProgressStats())
  }, [])

  const getDayNumbers = () => {
    return Array.from({ length: 30 }, (_, i) => i + 1)
  }

  const getDayProgress = (day) => {
    const tasks = dataManager.loadTasks(day)
    if (!tasks || tasks.length === 0) return 0
    const completed = tasks.filter((task) => task.completed).length
    return (completed / tasks.length) * 100
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
  }

  return (
  <div className="app-container">
      <motion.div
      className="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated background particles */}
      <div className="background-particles">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: 0,
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </div>




      <div className="home-container">
        <motion.div className="hero-section" variants={containerVariants} initial="hidden" animate="visible">
          <motion.h1 className="hero-title" variants={itemVariants} whileHover={{ scale: 1.05 }}>
            Mening Kundaligim
          </motion.h1>

          <motion.p className="hero-subtitle" variants={itemVariants}>
            30 kunlik kun tartibingizni boshqaring va maqsadlaringizga erishing
          </motion.p>

          {stats && (
            <motion.div className="hero-stats" variants={itemVariants}>
              <div className="stat-card">
                <motion.span
                  className="stat-number"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: "spring", stiffness: 200 }}
                >
                  {stats.daysCompleted}
                </motion.span>
                <span className="stat-label">Tugallangan kunlar</span>
              </div>
              <div className="stat-card">
                <motion.span
                  className="stat-number"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
                >
                  {Math.round((stats.completedTasks / stats.totalTasks) * 100) || 0}%
                </motion.span>
                <span className="stat-label">Umumiy progress</span>
              </div>
            </motion.div>
          )}

          <motion.div className="hero-buttons" variants={itemVariants}>
            <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
              <Link to="/day/1" className="btn btn-primary">
                Boshlash
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
              <Link to="/about" className="btn btn-secondary">
                Men haqimda
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="days-overview"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            Kunlar
          </motion.h2>

          <motion.div className="days-grid-home" variants={containerVariants} initial="hidden" animate="visible">
            {getDayNumbers().map((day, index) => {
              const progress = getDayProgress(day)
              const isCompleted = progress === 100

              return (
                <motion.div
                  key={day}
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.1,
                    y: -5,
                    transition: { type: "spring", stiffness: 400, damping: 17 },
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link to={`/day/${day}`} className={`day-card ${isCompleted ? "completed" : ""}`}>
                    <span className="day-number">{day}</span>
                    <span className="day-label">kun</span>
                    {progress > 0 && (
                      <motion.div
                        className="day-progress"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ delay: 1.5 + index * 0.02, duration: 0.8 }}
                      />
                    )}
                    {isCompleted && (
                      <motion.div
                        className="completion-badge"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          delay: 2 + index * 0.02,
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      >
                        ✓
                      </motion.div>
                    )}
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  </div>
  )
}

export default Home
