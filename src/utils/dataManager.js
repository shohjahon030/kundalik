class DataManager {
  constructor() {
    this.storagePrefix = "mening-kundaligim-"
  }

  // Get storage key with prefix
  getKey(key) {
    return `${this.storagePrefix}${key}`
  }

  // Save tasks for a specific day
  saveTasks(dayNumber, tasks) {
    try {
      const key = this.getKey(`day-${dayNumber}-tasks`)
      localStorage.setItem(key, JSON.stringify(tasks))
      this.updateLastModified(dayNumber)
      return true
    } catch (error) {
      console.error("Error saving tasks:", error)
      return false
    }
  }

  // Load tasks for a specific day
  loadTasks(dayNumber) {
    try {
      const key = this.getKey(`day-${dayNumber}-tasks`)
      const data = localStorage.getItem(key)
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error("Error loading tasks:", error)
      return null
    }
  }

  // Save notes for a specific day
  saveNotes(dayNumber, notes) {
    try {
      const key = this.getKey(`day-${dayNumber}-notes`)
      localStorage.setItem(key, notes)
      this.updateLastModified(dayNumber)
      return true
    } catch (error) {
      console.error("Error saving notes:", error)
      return false
    }
  }

  // Load notes for a specific day
  loadNotes(dayNumber) {
    try {
      const key = this.getKey(`day-${dayNumber}-notes`)
      return localStorage.getItem(key) || ""
    } catch (error) {
      console.error("Error loading notes:", error)
      return ""
    }
  }

  // Update last modified timestamp for a day
  updateLastModified(dayNumber) {
    try {
      const key = this.getKey(`day-${dayNumber}-modified`)
      localStorage.setItem(key, new Date().toISOString())
    } catch (error) {
      console.error("Error updating last modified:", error)
    }
  }

  // Get last modified timestamp for a day
  getLastModified(dayNumber) {
    try {
      const key = this.getKey(`day-${dayNumber}-modified`)
      const timestamp = localStorage.getItem(key)
      return timestamp ? new Date(timestamp) : null
    } catch (error) {
      console.error("Error getting last modified:", error)
      return null
    }
  }

  // Get progress statistics for all days
  getProgressStats() {
    const stats = {
      totalDays: 30,
      daysWithData: 0,
      totalTasks: 0,
      completedTasks: 0,
      daysCompleted: 0,
    }

    for (let day = 1; day <= 30; day++) {
      const tasks = this.loadTasks(day)
      if (tasks && tasks.length > 0) {
        stats.daysWithData++
        stats.totalTasks += tasks.length
        const completed = tasks.filter((task) => task.completed).length
        stats.completedTasks += completed

        if (completed === tasks.length) {
          stats.daysCompleted++
        }
      }
    }

    return stats
  }

  // Export all data as JSON
  exportData() {
    const exportData = {
      version: "1.0",
      exportDate: new Date().toISOString(),
      days: {},
    }

    for (let day = 1; day <= 30; day++) {
      const tasks = this.loadTasks(day)
      const notes = this.loadNotes(day)
      const lastModified = this.getLastModified(day)

      if (tasks || notes) {
        exportData.days[day] = {
          tasks: tasks || [],
          notes: notes || "",
          lastModified: lastModified ? lastModified.toISOString() : null,
        }
      }
    }

    return exportData
  }

  // Import data from JSON
  importData(importData) {
    try {
      if (!importData.days) {
        throw new Error("Invalid import data format")
      }

      let importedDays = 0
      for (const [day, dayData] of Object.entries(importData.days)) {
        const dayNumber = Number.parseInt(day)
        if (dayNumber >= 1 && dayNumber <= 30) {
          if (dayData.tasks) {
            this.saveTasks(dayNumber, dayData.tasks)
          }
          if (dayData.notes) {
            this.saveNotes(dayNumber, dayData.notes)
          }
          importedDays++
        }
      }

      return { success: true, importedDays }
    } catch (error) {
      console.error("Error importing data:", error)
      return { success: false, error: error.message }
    }
  }

  // Clear all data
  clearAllData() {
    try {
      const keys = []
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key && key.startsWith(this.storagePrefix)) {
          keys.push(key)
        }
      }

      keys.forEach((key) => localStorage.removeItem(key))
      return true
    } catch (error) {
      console.error("Error clearing data:", error)
      return false
    }
  }

  // Get storage usage info
  getStorageInfo() {
    try {
      let totalSize = 0
      let itemCount = 0

      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key && key.startsWith(this.storagePrefix)) {
          const value = localStorage.getItem(key)
          totalSize += key.length + (value ? value.length : 0)
          itemCount++
        }
      }

      return {
        itemCount,
        totalSize,
        formattedSize: this.formatBytes(totalSize),
      }
    } catch (error) {
      console.error("Error getting storage info:", error)
      return { itemCount: 0, totalSize: 0, formattedSize: "0 B" }
    }
  }

  // Format bytes to human readable format
  formatBytes(bytes) {
    if (bytes === 0) return "0 B"
    const k = 1024
    const sizes = ["B", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  // Backup data to file
  downloadBackup() {
    try {
      const data = this.exportData()
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
      const url = URL.createObjectURL(blob)

      const a = document.createElement("a")
      a.href = url
      a.download = `mening-kundaligim-backup-${new Date().toISOString().split("T")[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      return true
    } catch (error) {
      console.error("Error downloading backup:", error)
      return false
    }
  }
}

// Create and export singleton instance
const dataManager = new DataManager()
export default dataManager
