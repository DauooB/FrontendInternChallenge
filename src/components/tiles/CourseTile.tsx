"use client"
import React, { useEffect, useState } from 'react'
import { motion, Variants } from 'framer-motion'
import { Code, Layers, MonitorPlay, Palette, BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'

const iconStyles: Record<string, { color: string; bg: string; border: string; gradient: string; glow: string; textHover: string; gradId: string }> = {
  Code: { 
    color: 'text-blue-400', 
    bg: 'bg-blue-500/10', 
    border: 'border-blue-500/20', 
    gradient: 'from-blue-500 via-sky-500 to-cyan-500',
    glow: 'from-blue-500/10 to-cyan-500/5',
    textHover: 'group-hover:text-blue-300',
    gradId: 'url(#grad-blue)'
  },
  Layers: { 
    color: 'text-violet-400', 
    bg: 'bg-violet-500/10', 
    border: 'border-violet-500/20', 
    gradient: 'from-violet-500 via-purple-500 to-indigo-500',
    glow: 'from-violet-500/10 to-indigo-500/5',
    textHover: 'group-hover:text-violet-300',
    gradId: 'url(#grad-violet)'
  },
  MonitorPlay: { 
    color: 'text-rose-400', 
    bg: 'bg-rose-500/10', 
    border: 'border-rose-500/20', 
    gradient: 'from-rose-500 via-pink-500 to-red-500',
    glow: 'from-rose-500/10 to-pink-500/5',
    textHover: 'group-hover:text-rose-300',
    gradId: 'url(#grad-rose)'
  },
  Palette: { 
    color: 'text-amber-400', 
    bg: 'bg-amber-500/10', 
    border: 'border-amber-500/20', 
    gradient: 'from-amber-500 via-orange-500 to-yellow-500',
    glow: 'from-amber-500/10 to-yellow-500/5',
    textHover: 'group-hover:text-amber-300',
    gradId: 'url(#grad-amber)'
  },
  BookOpen: { 
    color: 'text-emerald-400', 
    bg: 'bg-emerald-500/10', 
    border: 'border-emerald-500/20', 
    gradient: 'from-emerald-500 via-teal-500 to-green-500',
    glow: 'from-emerald-500/10 to-teal-500/5',
    textHover: 'group-hover:text-emerald-300',
    gradId: 'url(#grad-emerald)'
  },
}


const iconMap: Record<string, React.ComponentType<any>> = {
  Code,
  Layers,
  MonitorPlay,
  Palette,
  BookOpen
}

interface CourseTileProps {
  title: string
  progress: number
  iconName: string
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 150, damping: 20 } }
}

export function CourseTile({ title, progress, iconName }: CourseTileProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0)

  useEffect(() => {

    const timer = setTimeout(() => setAnimatedProgress(progress), 200)
    return () => clearTimeout(timer)
  }, [progress])


  const IconComponent = iconMap[iconName] || BookOpen
  const styles = iconStyles[iconName] || iconStyles.BookOpen

  return (
    <motion.article
      variants={itemVariants}
      className="glass-card rounded-3xl p-6 lg:p-8 border border-white/5 relative overflow-hidden group flex flex-col justify-between min-h-[220px] select-none min-w-[240px] w-fit shrink-0 snap-start"
      whileHover={{ scale: 1.015, y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >

      <div className={cn("absolute inset-0 opacity-40 pointer-events-none bg-gradient-to-br", styles.glow)} />
      

      <div className={cn("absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-r", styles.glow)} />
      

      <div className="absolute inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

      <div className="relative z-10 flex items-start justify-between">
        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.1)]", styles.bg, "group-hover:scale-105")}>
          <IconComponent className="w-5 h-5 transition-colors duration-300" stroke={styles.gradId} />
        </div>
        <div 
          className="text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider"
          style={{ backgroundColor: 'rgba(34, 197, 94, 0.15)', color: '#4ade80' }}
        >
          Active
        </div>
      </div>

      <div className="relative z-10 my-4 flex-1 flex flex-col justify-end">
        <h3 className={cn("text-lg font-bold text-white leading-tight transition-colors duration-200", styles.textHover)}>
          {title}
        </h3>
      </div>

      <div className="relative z-10 mt-2">
        <div className="flex justify-between items-end mb-2">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Progress</span>
          <span className="text-xs font-extrabold text-white bg-white/5 border border-white/10 px-2 py-0.5 rounded-md">
            {animatedProgress}%
          </span>
        </div>
        <div className="h-2 w-full bg-neutral-950/80 rounded-full overflow-hidden border border-white/5 relative">
          <motion.div
            className={cn("h-full rounded-full relative bg-gradient-to-r", styles.gradient)}
            initial={{ width: 0 }}
            animate={{ width: `${animatedProgress}%` }}
            transition={{ type: "spring", stiffness: 40, damping: 12, delay: 0.1 }}
          >

            {animatedProgress > 0 && (
              <div className="absolute right-0 top-0 bottom-0 w-2 bg-white rounded-full blur-[1px] animate-pulse" />
            )}
          </motion.div>
        </div>
      </div>
    </motion.article>
  )
}
