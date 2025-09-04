"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import DataSettings from "../components/DataSettings"
import "./About.css"

function About() {
  const [isDataSettingsOpen, setIsDataSettingsOpen] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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

  const features = [
    {
      icon: "📅",
      title: "30 Kunlik Reja",
      description: "Har bir kun uchun alohida sahifa va kun tartibi bilan to'liq rejalashtirish imkoniyati.",
    },
    {
      icon: "✅",
      title: "Vazifalar Boshqaruvi",
      description: "Vazifalarni qo'shish, tahrirlash, bajarilgan deb belgilash va o'chirish imkoniyatlari.",
    },
    {
      icon: "📝",
      title: "Eslatmalar",
      description: "Har bir kun uchun shaxsiy eslatmalar va izohlar yozish va saqlash.",
    },
    {
      icon: "💾",
      title: "Ma'lumotlar Saqlash",
      description: "Barcha ma'lumotlar brauzeringizda xavfsiz saqlanadi va eksport/import qilish mumkin.",
    },
    {
      icon: "📊",
      title: "Progress Kuzatuvi",
      description: "Har bir kun va umumiy progress statistikasini real vaqtda kuzatish.",
    },
    {
      icon: "🎨",
      title: "Chiroyli Dizayn",
      description: "Zamonaviy va foydalanuvchi uchun qulay interfeys animatsiyalar bilan.",
    },
  ]

  const tips = [
    "Har kuni ertalab kun tartibingizni ko'rib chiqing",
    "Vazifalarni bajarganingizdan so'ng darhol belgilang",
    "Kun oxirida eslatmalar bo'limiga fikrlaringizni yozing",
    "Haftalik progress statistikangizni tekshiring",
    "Ma'lumotlaringizni vaqti-vaqti bilan eksport qilib saqlang",
  ]

  return (
    <motion.div
      className="about"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="about-container">
        <motion.div className="about-hero" variants={containerVariants} initial="hidden" animate="visible">
          <motion.div className="hero-content" variants={itemVariants}>
            <h1>Men Haqimda</h1>
            <p className="hero-description">
              "Mening Kundaligim" - bu sizning kundalik hayotingizni tartibga solish va maqsadlaringizga erishish uchun
              yaratilgan zamonaviy veb-ilova. 30 kunlik reja asosida o'z vaqtingizni samarali boshqaring.
            </p>
          </motion.div>

          <motion.div className="hero-image" variants={itemVariants}>
            <div className="image-placeholder">
              <motion.div
                className="floating-icon"
                animate={{
                  y: [-10, 10, -10],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                📚
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        <motion.section
          className="features-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <h2>Asosiy Imkoniyatlar</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                whileHover={{
                  y: -5,
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
                }}
              >
                <motion.div
                  className="feature-icon"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {feature.icon}
                </motion.div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="tips-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <h2>Foydali Maslahatlar</h2>
          <div className="tips-list">
            {tips.map((tip, index) => (
              <motion.div
                key={index}
                className="tip-item"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.5 }}
                whileHover={{ x: 10, backgroundColor: "rgba(102, 126, 234, 0.05)" }}
              >
                <motion.span
                  className="tip-number"
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {index + 1}
                </motion.span>
                <span className="tip-text">{tip}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="developer-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <div className="developer-card">
            <motion.div
              className="developer-avatar"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <div className="avatar-placeholder">
                <motion.span
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  👨‍💻
                </motion.span>
              </div>
            </motion.div>
            <div className="developer-info">
              <h3>Dasturchi Haqida</h3>
              <p>
                Bu loyiha zamonaviy veb-texnologiyalar yordamida yaratilgan. React, Vite va Framer Motion
                kutubxonalaridan foydalanilgan. Maqsad - foydalanuvchilar uchun qulay va samarali kun tartibi boshqaruv
                tizimini yaratish.
              </p>
              <div className="tech-stack">
                <span className="tech-item">React</span>
                <span className="tech-item">Vite</span>
                <span className="tech-item">Framer Motion</span>
                <span className="tech-item">CSS3</span>
                <span className="tech-item">LocalStorage</span>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="actions-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
        >
          <h2>Qo'shimcha Amallar</h2>
          <div className="action-buttons">
            <motion.button
              className="action-btn primary"
              onClick={() => setIsDataSettingsOpen(true)}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              Ma'lumotlar Boshqaruvi
            </motion.button>
            <motion.button
              className="action-btn secondary"
              onClick={() => window.location.reload()}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              Sahifani Yangilash
            </motion.button>
          </div>
        </motion.section>
      </div>

      <DataSettings isOpen={isDataSettingsOpen} onClose={() => setIsDataSettingsOpen(false)} />
    </motion.div>
  )
}

export default About
