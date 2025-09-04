"use client"

import { useParams, Link } from "react-router-dom"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import TaskItem from "../components/TaskItem"
import dataManager from "../utils/dataManager"
import "./DailySchedule.css"

function DailySchedule() {
  const { dayNumber } = useParams()
  const [tasks, setTasks] = useState([])
  const [notes, setNotes] = useState("")
  const [isEditingNotes, setIsEditingNotes] = useState(false)
  const [isAddingTask, setIsAddingTask] = useState(false)
  const [newTask, setNewTask] = useState({ time: "", activity: "" })
  const [lastModified, setLastModified] = useState(null)

  // Default schedule template
  const defaultTasks = [
    { id: 1, time: "06:00", activity: "Uyg'onish va ertalabki mashqlar", completed: false },
    { id: 2, time: "07:00", activity: "Nonushta qilish", completed: false },
    { id: 3, time: "08:00", activity: "Ish/o'qish boshlash", completed: false },
    { id: 4, time: "10:00", activity: "Birinchi tanaffus", completed: false },
    { id: 5, time: "12:00", activity: "Tushlik vaqti", completed: false },
    { id: 6, time: "14:00", activity: "Asosiy ish davomi", completed: false },
    { id: 7, time: "16:00", activity: "Ikkinchi tanaffus", completed: false },
    { id: 8, time: "18:00", activity: "Kechki ovqat", completed: false },
    { id: 9, time: "19:00", activity: "Shaxsiy vaqt/dam olish", completed: false },
    { id: 10, time: "21:00", activity: "Ertangi kun rejasini tuzish", completed: false },
    { id: 11, time: "22:00", activity: "Uxlashga tayyorgarlik", completed: false },
  ]

  useEffect(() => {
    const savedTasks = dataManager.loadTasks(dayNumber)
    const savedNotes = dataManager.loadNotes(dayNumber)
    const modified = dataManager.getLastModified(dayNumber)

    if (savedTasks) {
      setTasks(savedTasks)
    } else {
      setTasks(defaultTasks)
    }

    setNotes(savedNotes)
    setLastModified(modified)
  }, [dayNumber])

  const toggleTask = (taskId) => {
    const updatedTasks = tasks.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task))
    setTasks(updatedTasks)
    dataManager.saveTasks(dayNumber, updatedTasks)
    setLastModified(new Date())
  }

  const updateTaskActivity = (taskId, newActivity) => {
    const updatedTasks = tasks.map((task) => (task.id === taskId ? { ...task, activity: newActivity } : task))
    setTasks(updatedTasks)
    dataManager.saveTasks(dayNumber, updatedTasks)
    setLastModified(new Date())
  }

  const addNewTask = () => {
    if (newTask.time && newTask.activity) {
      const newTaskItem = {
        id: Date.now(), // Simple ID generation
        time: newTask.time,
        activity: newTask.activity,
        completed: false,
      }
      const updatedTasks = [...tasks, newTaskItem].sort((a, b) => a.time.localeCompare(b.time))
      setTasks(updatedTasks)
      dataManager.saveTasks(dayNumber, updatedTasks)
      setNewTask({ time: "", activity: "" })
      setIsAddingTask(false)
      setLastModified(new Date())
    }
  }

  const resetTasks = () => {
    if (window.confirm("Barcha vazifalarni standart holatga qaytarishni xohlaysizmi?")) {
      setTasks(defaultTasks)
      dataManager.saveTasks(dayNumber, defaultTasks)
      setLastModified(new Date())
    }
  }

  const saveNotes = () => {
    dataManager.saveNotes(dayNumber, notes)
    setIsEditingNotes(false)
    setLastModified(new Date())
  }

  const completedCount = tasks.filter((task) => task.completed).length
  const progressPercentage = (completedCount / tasks.length) * 100

  const getBackgroundImage = (day) => {
    const backgrounds = [
      "/dark-gaming-setup-with-rgb-keyboard-and-purple-lig.jpg",
      "/cyberpunk-gaming-room-with-neon-blue-lights-and-mu.jpg",
      "/gaming-battlestation-with-led-strips-and-mechanica.png",
      "/esports-gaming-setup-with-rgb-lighting-and-gaming-.jpg",
      "/retro-gaming-room-with-vintage-consoles-and-neon-a.jpg",
      "/minimalist-gaming-desk-with-clean-rgb-setup-and-pl.jpg",
      "/gaming-room-with-purple-and-pink-rgb-lighting-sche.jpg",
      "/professional-gaming-setup-with-dual-monitors-and-b.jpg",
      "/cozy-gaming-corner-with-warm-lighting-and-wooden-d.jpg",
      "/futuristic-gaming-setup-with-holographic-displays-.jpg",
      "/gaming-room-with-green-and-orange-rgb-color-scheme.jpg",
      "/streaming-setup-with-ring-lights-and-colorful-back.jpg",
      "/gaming-desk-with-red-and-black-theme-and-racing-ch.jpg",
      "/tech-workspace-with-multiple-screens-and-cool-blue.jpg",
      "/gaming-setup-with-rainbow-rgb-keyboard-and-dark-at.jpg",
      "/modern-gaming-room-with-white-and-blue-color-schem.jpg",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
      "/placeholder.svg?height=1080&width=1920",
    ]

    // Use day number to select background (1-30)
    const bgIndex = (day - 1) % backgrounds.length
    return backgrounds[bgIndex]
  }

  const getDayTheme = (day) => {
    const themes = [
      { primary: "#6366f1", secondary: "#8b5cf6", accent: "#06b6d4" }, // Purple-blue
      { primary: "#ec4899", secondary: "#f59e0b", accent: "#10b981" }, // Pink-orange
      { primary: "#3b82f6", secondary: "#06b6d4", accent: "#8b5cf6" }, // Blue-cyan
      { primary: "#10b981", secondary: "#06b6d4", accent: "#6366f1" }, // Green-blue
      { primary: "#f59e0b", secondary: "#ec4899", accent: "#8b5cf6" }, // Orange-pink
    ]
    return themes[(day - 1) % themes.length]
  }

  const currentTheme = getDayTheme(Number.parseInt(dayNumber))

  const getPrevDay = () => {
    const prev = Number.parseInt(dayNumber) - 1
    return prev > 0 ? prev : 30
  }

  const getNextDay = () => {
    const next = Number.parseInt(dayNumber) + 1
    return next <= 30 ? next : 1
  }

  const formatLastModified = (date) => {
    if (!date) return null
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return "Hozir"
    if (diffMins < 60) return `${diffMins} daqiqa oldin`
    if (diffHours < 24) return `${diffHours} soat oldin`
    if (diffDays < 7) return `${diffDays} kun oldin`
    return date.toLocaleDateString("uz-UZ")
  }

  return (
    <motion.div
      className="daily-schedule"
      style={{
        "--bg-image": `url(${getBackgroundImage(Number.parseInt(dayNumber))})`,
        "--theme-primary": currentTheme.primary,
        "--theme-secondary": currentTheme.secondary,
        "--theme-accent": currentTheme.accent,
      }}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
    >
      <div className="animated-background"></div>

      <div className="schedule-container">
        <div className="schedule-header">
          <div className="day-navigation">
            <Link to={`/day/${getPrevDay()}`} className="nav-btn prev-btn">
              ← {getPrevDay()}-kun
            </Link>
            <motion.h1
              className="day-title"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {dayNumber}-kun
            </motion.h1>
            <Link to={`/day/${getNextDay()}`} className="nav-btn next-btn">
              {getNextDay()}-kun →
            </Link>
          </div>

          <motion.div
            className="progress-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="progress-info">
              <span>
                Bajarildi: {completedCount}/{tasks.length}
              </span>
              <span className="progress-percentage">{Math.round(progressPercentage)}%</span>
            </div>
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ delay: 0.6, duration: 0.8 }}
              />
              <div className="progress-glow" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            {lastModified && <div className="last-modified">Oxirgi o'zgarish: {formatLastModified(lastModified)}</div>}
          </motion.div>
        </div>

        <div className="schedule-content">
          <motion.div
            className="tasks-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="tasks-header">
              <h2>Kun tartibi</h2>
              <div className="task-controls">
                <button className="add-task-btn" onClick={() => setIsAddingTask(true)}>
                  + Vazifa qo'shish
                </button>
                <button className="reset-tasks-btn" onClick={resetTasks}>
                  Qayta tiklash
                </button>
              </div>
            </div>

            {isAddingTask && (
              <motion.div
                className="add-task-form"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <div className="form-row">
                  <input
                    type="time"
                    className="time-input"
                    value={newTask.time}
                    onChange={(e) => setNewTask({ ...newTask, time: e.target.value })}
                    placeholder="Vaqt"
                  />
                  <input
                    type="text"
                    className="activity-input"
                    value={newTask.activity}
                    onChange={(e) => setNewTask({ ...newTask, activity: e.target.value })}
                    placeholder="Faoliyat nomi..."
                    onKeyPress={(e) => e.key === "Enter" && addNewTask()}
                  />
                </div>
                <div className="form-actions">
                  <button className="save-task-btn" onClick={addNewTask}>
                    Saqlash
                  </button>
                  <button className="cancel-task-btn" onClick={() => setIsAddingTask(false)}>
                    Bekor qilish
                  </button>
                </div>
              </motion.div>
            )}

            <div className="tasks-list">
              {tasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <TaskItem task={task} onToggle={toggleTask} onUpdateActivity={updateTaskActivity} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="notes-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
          >
            <div className="notes-header">
              <h2>Eslatmalar</h2>
              {!isEditingNotes ? (
                <button className="edit-btn" onClick={() => setIsEditingNotes(true)}>
                  Tahrirlash
                </button>
              ) : (
                <div className="notes-actions">
                  <button className="save-btn" onClick={saveNotes}>
                    Saqlash
                  </button>
                  <button className="cancel-btn" onClick={() => setIsEditingNotes(false)}>
                    Bekor qilish
                  </button>
                </div>
              )}
            </div>
            {isEditingNotes ? (
              <textarea
                className="notes-textarea"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Bu kun haqida eslatmalaringizni yozing..."
                rows={6}
              />
            ) : (
              <div className="notes-display">{notes || "Hozircha eslatmalar yo'q. Tahrirlash tugmasini bosing."}</div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default DailySchedule
