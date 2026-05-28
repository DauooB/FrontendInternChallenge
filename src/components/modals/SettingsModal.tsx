"use client"
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Bell, Shield, Moon, MonitorSmartphone } from 'lucide-react'

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-neutral-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden"
          >

            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="absolute top-4 right-4 z-50">
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <h2 className="text-2xl font-extrabold text-white mb-6 tracking-tight relative z-10">Settings</h2>

            <div className="space-y-3 relative z-10">

              <div className="flex items-center justify-between bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/20"><Bell className="w-5 h-5" /></div>
                  <div>
                    <h3 className="text-white font-semibold">Notifications</h3>
                    <p className="text-sm text-gray-400">Email and push alerts</p>
                  </div>
                </div>

                <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                  <div className="absolute right-1 top-1 bg-white w-4 h-4 rounded-full shadow-sm" />
                </div>
              </div>
              

              <div className="flex items-center justify-between bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-sky-500/10 rounded-xl text-sky-400 border border-sky-500/20"><Moon className="w-5 h-5" /></div>
                  <div>
                    <h3 className="text-white font-semibold">Dark Mode</h3>
                    <p className="text-sm text-gray-400">Always on by design</p>
                  </div>
                </div>

                <div className="w-12 h-6 bg-sky-500 rounded-full relative cursor-not-allowed opacity-80">
                  <div className="absolute right-1 top-1 bg-white w-4 h-4 rounded-full shadow-sm" />
                </div>
              </div>


              <div className="flex items-center justify-between bg-white/5 border border-white/5 p-4 rounded-2xl opacity-60 cursor-not-allowed">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-neutral-800 rounded-xl text-gray-400 border border-white/10"><Shield className="w-5 h-5" /></div>
                  <div>
                    <h3 className="text-white font-semibold">Privacy & Security</h3>
                    <p className="text-sm text-gray-400">Data usage and tracking</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-white/10 text-gray-300 px-2 py-1 rounded-md">
                  Coming Soon
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
