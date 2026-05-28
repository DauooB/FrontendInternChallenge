"use client"
import React, { useState, useMemo } from 'react'
import { motion, Variants } from 'framer-motion'
import { Clock, CheckCircle2, Flame, HelpCircle } from 'lucide-react'

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 150, damping: 20 } }
}

interface ActivityDetail {
  date: string
  hours: number
  level: number
}

export function ActivityTile() {
  const [hoveredDay, setHoveredDay] = useState<ActivityDetail | null>(null)


  const activityData = useMemo(() => {
    const data: ActivityDetail[][] = []
    const today = new Date()
    
    for (let w = 11; w >= 0; w--) {
      const week: ActivityDetail[] = []
      for (let d = 0; d < 7; d++) {
        const dayOffset = (w * 7) + (6 - d)
        const date = new Date(today)
        date.setDate(today.getDate() - dayOffset)
        

        let hours = 0
        const dayOfWeek = date.getDay()
        if (dayOfWeek !== 0 && dayOfWeek !== 6) {
          hours = Math.max(0, Math.round(((dayOffset % 5) * 1.5 + (w % 3) * 0.8) * 10) / 10)
        } else {
          hours = dayOffset % 4 === 0 ? 3.2 : 0
        }
        

        let level = 0
        if (hours > 0 && hours <= 1.5) level = 1
        else if (hours > 1.5 && hours <= 4) level = 2
        else if (hours > 4) level = 3
        
        week.push({
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          hours,
          level
        })
      }
      data.push(week)
    }
    return data
  }, [])

  const getColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-neutral-900 border border-white/5'
      case 1: return 'bg-blue-500/20 border border-blue-500/10'
      case 2: return 'bg-blue-500/50 border border-blue-500/10 shadow-[0_0_8px_rgba(59,130,246,0.15)]'
      case 3: return 'bg-blue-400 border border-blue-300/20 shadow-[0_0_12px_rgba(59,130,246,0.3)]'
      default: return 'bg-neutral-900 border border-white/5'
    }
  }

  return (
    <motion.article
      variants={itemVariants}
      className="col-span-1 md:col-span-2 lg:col-span-3 row-span-1 glass-card rounded-3xl p-6 lg:p-8 border border-white/5 relative overflow-hidden group min-h-[260px] flex flex-col justify-between select-none w-full"
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >

      <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 via-transparent to-blue-500/5 opacity-50 pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-white tracking-wide">Learning Activity</h3>
          <p className="text-xs text-gray-400">Tracking daily study and lab hours</p>
        </div>
        

        <div className="h-9 px-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center min-w-[200px] text-xs transition-all duration-200">
          {hoveredDay ? (
            <span className="text-gray-200 font-medium">
              <strong className="text-blue-400">{hoveredDay.hours} hrs</strong> on {hoveredDay.date}
            </span>
          ) : (
            <span className="text-gray-400 flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
              Hover cells for details
            </span>
          )}
        </div>
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row gap-6 items-stretch justify-between flex-1">

        <div className="grid grid-cols-2 lg:flex lg:flex-col gap-3 min-w-[140px] justify-center">
          <div className="bg-neutral-900/40 border border-white/5 p-3 rounded-2xl flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" stroke="url(#grad-amber)" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-white">42.5 hrs</div>
              <div className="text-[10px] text-gray-400 font-bold uppercase">Study Time</div>
            </div>
          </div>

          <div className="bg-neutral-900/40 border border-white/5 p-3 rounded-2xl flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" stroke="url(#grad-emerald)" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-white">88%</div>
              <div className="text-[10px] text-gray-400 font-bold uppercase">Goal Progress</div>
            </div>
          </div>
        </div>


        <div className="flex-1 flex flex-col justify-end gap-2 overflow-x-auto pb-1 scrollbar-thin">
          <div className="flex gap-1.5 items-start justify-end pr-2">

            <div className="flex flex-col justify-between text-[9px] text-gray-500 h-[100px] pr-2 select-none pt-1">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>


            {activityData.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1.5">
                {week.map((day, dIdx) => (
                  <div
                    key={`${wIdx}-${dIdx}`}
                    onMouseEnter={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    className={`w-[11px] h-[11px] md:w-[13px] md:h-[13px] rounded-[2px] ${getColor(
                      day.level
                    )} transition-all duration-150 cursor-crosshair hover:scale-125 hover:z-10`}
                  />
                ))}
              </div>
            ))}
          </div>


          <div className="flex items-center justify-between text-[9px] text-gray-500 px-2 mt-1 select-none">
            <div className="flex gap-8 pl-8">
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Less</span>
              <div className="w-2.5 h-2.5 rounded-[1px] bg-neutral-900 border border-white/5" />
              <div className="w-2.5 h-2.5 rounded-[1px] bg-blue-500/20" />
              <div className="w-2.5 h-2.5 rounded-[1px] bg-blue-500/50" />
              <div className="w-2.5 h-2.5 rounded-[1px] bg-blue-400" />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
