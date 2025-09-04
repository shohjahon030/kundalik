"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import dataManager from "../utils/dataManager"
import "./DataSettings.css"

function DataSettings({ isOpen, onClose }) {
  const [stats, setStats] = useState(null)
  const [storageInfo, setStorageInfo] = useState(null)
  const [isExporting, setIsExporting] = useState(false)
  const [isImporting, setIsImporting] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setStats(dataManager.getProgressStats())
      setStorageInfo(dataManager.getStorageInfo())
    }
  }, [isOpen])

  const handleExport = () => {
    setIsExporting(true)
    const success = dataManager.downloadBackup()
    if (success) {
      alert("Ma'lumotlar muvaffaqiyatli eksport qilindi!")
    } else {
      alert("Eksport qilishda xatolik yuz berdi.")
    }
    setIsExporting(false)
  }

  const handleImport = (event) => {
    const file = event.target.files[0]
    if (!file) return

    setIsImporting(true)
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importData = JSON.parse(e.target.result)
        const result = dataManager.importData(importData)

        if (result.success) {
          alert(`${result.importedDays} kun ma'lumotlari muvaffaqiyatli import qilindi!`)
          setStats(dataManager.getProgressStats())
          setStorageInfo(dataManager.getStorageInfo())
        } else {
          alert(`Import qilishda xatolik: ${result.error}`)
        }
      } catch (error) {
        alert("Fayl formatida xatolik bor.")
      }
      setIsImporting(false)
    }
    reader.readAsText(file)
    event.target.value = "" // Reset file input
  }

  const handleClearAll = () => {
    if (window.confirm("Barcha ma'lumotlarni o'chirishni xohlaysizmi? Bu amalni bekor qilib bo'lmaydi!")) {
      const success = dataManager.clearAllData()
      if (success) {
        alert("Barcha ma'lumotlar o'chirildi.")
        setStats(dataManager.getProgressStats())
        setStorageInfo(dataManager.getStorageInfo())
      } else {
        alert("Ma'lumotlarni o'chirishda xatolik yuz berdi.")
      }
    }
  }

  if (!isOpen) return null

  return (
    <motion.div
      className="data-settings-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="data-settings-modal"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>Ma'lumotlar boshqaruvi</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-content">
          {stats && (
            <div className="stats-section">
              <h3>Statistika</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-value">{stats.daysWithData}</span>
                  <span className="stat-label">Ma'lumotli kunlar</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">{stats.daysCompleted}</span>
                  <span className="stat-label">Tugallangan kunlar</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">{stats.completedTasks}</span>
                  <span className="stat-label">Bajarilgan vazifalar</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">
                    {Math.round((stats.completedTasks / stats.totalTasks) * 100) || 0}%
                  </span>
                  <span className="stat-label">Umumiy progress</span>
                </div>
              </div>
            </div>
          )}

          {storageInfo && (
            <div className="storage-section">
              <h3>Xotira ma'lumotlari</h3>
              <p>Saqlangan elementlar: {storageInfo.itemCount}</p>
              <p>Ishlatilgan xotira: {storageInfo.formattedSize}</p>
            </div>
          )}

          <div className="actions-section">
            <h3>Amallar</h3>
            <div className="action-buttons">
              <button className="export-btn" onClick={handleExport} disabled={isExporting}>
                {isExporting ? "Eksport qilinmoqda..." : "Ma'lumotlarni eksport qilish"}
              </button>

              <label className="import-btn">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  disabled={isImporting}
                  style={{ display: "none" }}
                />
                {isImporting ? "Import qilinmoqda..." : "Ma'lumotlarni import qilish"}
              </label>

              <button className="clear-btn" onClick={handleClearAll}>
                Barcha ma'lumotlarni o'chirish
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default DataSettings
 