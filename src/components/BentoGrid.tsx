"use client"
import React from 'react'
import { motion } from 'framer-motion'

export function BentoGrid({ children }: { children: React.ReactNode }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <motion.section
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {children}
    </motion.section>
  )
}
