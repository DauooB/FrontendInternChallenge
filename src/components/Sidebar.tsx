"use client"
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, BookOpen, Activity, Settings, User, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ProfileModal } from './modals/ProfileModal'
import { SettingsModal } from './modals/SettingsModal'

const navItems = [
  { 
    id: 'dashboard', 
    label: 'Dashboard', 
    icon: LayoutDashboard, 
    color: 'text-blue-400', 
    hoverColor: 'group-hover:text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20', 
    barBg: 'bg-blue-500',
    shadow: 'shadow-[0_0_15px_rgba(59,130,246,0.15)]',
    gradId: 'url(#grad-blue)'
  },
  { 
    id: 'courses', 
    label: 'Courses', 
    icon: BookOpen, 
    color: 'text-emerald-400', 
    hoverColor: 'group-hover:text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20', 
    barBg: 'bg-emerald-500',
    shadow: 'shadow-[0_0_15px_rgba(16,185,129,0.15)]',
    gradId: 'url(#grad-emerald)'
  },
  { 
    id: 'activity', 
    label: 'Activity', 
    icon: Activity, 
    color: 'text-violet-400', 
    hoverColor: 'group-hover:text-violet-400',
    bg: 'bg-violet-500/10 border-violet-500/20', 
    barBg: 'bg-violet-500',
    shadow: 'shadow-[0_0_15px_rgba(139,92,246,0.15)]',
    gradId: 'url(#grad-violet)'
  },
  { 
    id: 'profile', 
    label: 'Profile', 
    icon: User, 
    color: 'text-amber-400', 
    hoverColor: 'group-hover:text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20', 
    barBg: 'bg-amber-500',
    shadow: 'shadow-[0_0_15px_rgba(245,158,11,0.15)]',
    gradId: 'url(#grad-amber)'
  },
  { 
    id: 'settings', 
    label: 'Settings', 
    icon: Settings, 
    color: 'text-rose-400', 
    hoverColor: 'group-hover:text-rose-400',
    bg: 'bg-rose-500/10 border-rose-500/20', 
    barBg: 'bg-rose-500',
    shadow: 'shadow-[0_0_15px_rgba(244,63,94,0.15)]',
    gradId: 'url(#grad-rose)'
  },
]

export function Sidebar() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [activeModal, setActiveModal] = useState<'profile' | 'settings' | null>(null)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <>

      {isHovered && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 transition-opacity duration-300"
          onClick={() => setIsHovered(false)}
        />
      )}


      <div 
        className="fixed left-0 top-0 bottom-0 w-4 z-40 cursor-w-resize" 
        onMouseEnter={() => setIsHovered(true)}
        onTouchStart={() => setIsHovered(true)}
      />


      <motion.nav 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={{ x: "calc(-100% + 12px)" }}
        animate={{ x: isHovered ? "0%" : "calc(-100% + 12px)" }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="flex flex-col w-64 bg-neutral-950/95 backdrop-blur-2xl h-screen fixed left-0 top-0 bottom-0 py-8 px-4 z-50 shadow-[10px_0_40px_rgba(0,0,0,0.6)] border-r border-blue-500/15 select-none"
      >
        <div className="flex items-center gap-2 px-2 mb-10 justify-center">
          <span className="font-semibold text-lg text-white tracking-wider bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400">
            Menu
          </span>
        </div>

        <ul className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id

            return (
              <li key={item.id} className="relative">
                <button
                  onClick={() => {
                    if (item.id === 'profile' || item.id === 'settings') {
                      setActiveModal(item.id)
                      setIsHovered(false)
                    } else {
                      setActiveTab(item.id)
                      setIsHovered(false)
                    }
                  }}
                  className={cn(
                    "relative flex items-center gap-3 w-full p-3 rounded-xl transition-all duration-200 outline-none select-none justify-start group",
                    isActive 
                      ? `${item.color} font-semibold` 
                      : `text-gray-400 hover:text-white hover:bg-white/5`
                  )}
                >
                  {isActive && (
                    <>
                      <motion.div
                        layoutId="active-tab"
                        className={cn("absolute inset-0 rounded-xl border", item.bg, item.shadow)}
                        initial={false}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                      <motion.div
                        layoutId="active-tab-indicator"
                        className={cn("absolute left-0 top-3 bottom-3 w-1 rounded-r-full", item.barBg)}
                        initial={false}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    </>
                  )}
                  <Icon 
                    className={cn(
                      "w-5 h-5 relative z-10 shrink-0 transition-transform duration-300",
                      isActive ? "scale-110" : "text-gray-400"
                    )} 
                    stroke={isActive ? item.gradId : "currentColor"}
                  />
                  <span className="relative z-10 text-sm">
                    {item.label}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>


        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-8 h-8 rounded-full bg-neutral-950 border border-blue-500/20 flex items-center justify-center text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.3)] pointer-events-none z-50">
          <motion.div
            animate={{ rotate: isHovered ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="flex items-center justify-center"
          >
            <ChevronRight className="w-5 h-5" stroke="url(#grad-blue)" strokeWidth={3} />
          </motion.div>
        </div>
      </motion.nav>

      <ProfileModal isOpen={activeModal === 'profile'} onClose={() => setActiveModal(null)} />
      <SettingsModal isOpen={activeModal === 'settings'} onClose={() => setActiveModal(null)} />
    </>
  )
}
