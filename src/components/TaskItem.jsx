"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import "./TaskItem.css"

function TaskItem({ task, onToggle, onUpdateActivity }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.activity)

  const handleSave = () => {
    onUpdateActivity(task.id, editValue)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditValue(task.activity)
    setIsEditing(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSave()
    } else if (e.key === "Escape") {
      handleCancel()
    }
  }

  const handleToggle = () => {
    onToggle(task.id)
  }

  return (
    <motion.div
      className={`task-item ${task.completed ? "completed" : ""}`}
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, scale: 0.8 }}
      whileHover={{ y: -2, boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="task-main">
        <motion.button
          className={`task-checkbox ${task.completed ? "checked" : ""}`}
          onClick={handleToggle}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <AnimatePresence>
            {task.completed ? (
              <motion.span
                className="checkmark success"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 180 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                ✓
              </motion.span>
            ) : (
              <motion.span
                className="incomplete-mark"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 180 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                ✗
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        <div className="task-content">
          <motion.span className="task-time" whileHover={{ scale: 1.05 }}>
            {task.time}
          </motion.span>

          <AnimatePresence mode="wait">
            {isEditing ? (
              <motion.input
                key="editing"
                type="text"
                className="task-edit-input"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleKeyPress}
                onBlur={handleSave}
                autoFocus
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              />
            ) : (
              <motion.span
                key="display"
                className={`task-activity ${task.completed ? "completed-text" : ""}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {task.activity}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="task-buttons">
          <AnimatePresence>
            {!isEditing && (
              <motion.button
                className="task-edit-btn"
                onClick={() => setIsEditing(true)}
                title="Tahrirlash"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                ✏️
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {isEditing && (
          <motion.div
            className="task-actions"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.button
              className="save-btn"
              onClick={handleSave}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Saqlash
            </motion.button>
            <motion.button
              className="cancel-btn"
              onClick={handleCancel}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Bekor qilish
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default TaskItem
