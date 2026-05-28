"use client"
import React from 'react'
import { motion, Variants } from 'framer-motion'
import { Flame, ArrowUpRight, GraduationCap } from 'lucide-react'

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 18,
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
}

const childVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 200, damping: 20 } }
}

export function HeroTile() {
  return (
    <motion.article
      variants={itemVariants}
      className="col-span-1 md:col-span-2 lg:col-span-3 row-span-1 glass-card rounded-3xl p-6 md:p-8 lg:p-10 border border-white/5 relative overflow-hidden group select-none min-h-[220px] w-full"
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-10 -left-10 w-44 h-44 rounded-full bg-blue-600/10 blur-[60px]"
          animate={{
            x: [0, 20, 0],
            y: [0, -10, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-10 right-1/4 w-52 h-52 rounded-full bg-sky-600/10 blur-[80px]"
          animate={{
            x: [0, -30, 0],
            y: [0, 15, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>


      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl" />


      <div className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 h-full">
        <div className="space-y-3">
          <motion.div
            variants={childVariants}
            className="inline-flex items-center gap-3 px-6 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-blue-300"
          >
            <GraduationCap className="w-3.5 h-3.5" stroke="url(#grad-blue)" />
            <span>Student Dashboard</span>
          </motion.div>
          <motion.h1
            variants={childVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-none"
          >
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-400 to-cyan-400">Alex</span>
          </motion.h1>
          <motion.p
            variants={childVariants}
            className="text-gray-400 text-sm md:text-base max-w-md"
          >
            You're doing great! Keep up the momentum. You have completed 2 courses this week.
          </motion.p>
        </div>

        <motion.div
          variants={childVariants}
          className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md self-start md:self-auto shadow-[0_4px_30px_rgba(0,0,0,0.2)] hover:border-orange-500/20 transition-colors duration-300"
        >
          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-orange-500/30 blur-md animate-pulse" />
            <motion.div
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/10 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.3)] relative z-10"
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 2, -2, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Flame className="w-5 h-5 relative z-10" stroke="url(#grad-amber)" fill="url(#grad-amber)" fillOpacity={0.2} />
            </motion.div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white flex items-center gap-1.5 leading-none mb-1">
              <span>12 Days</span>
            </div>
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
              Learning Streak
            </div>
          </div>
          <div className="h-8 w-px bg-white/10 mx-1 hidden sm:block" />
          <button className="hidden sm:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors duration-200">
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </motion.article>
  )
}
