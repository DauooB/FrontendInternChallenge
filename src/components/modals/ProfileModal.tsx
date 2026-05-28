"use client"
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, User, Mail, Calendar, MapPin, Award } from 'lucide-react'

interface ProfileModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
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
            className="relative w-full max-w-md bg-neutral-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden"
          >

            <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="absolute top-4 right-4 z-50">
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex flex-col items-center mb-8 relative z-10">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 via-sky-500 to-cyan-500 p-[2px] mb-4 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                <div className="w-full h-full rounded-full bg-neutral-900 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-blue-500/10" />
                  <User className="w-10 h-10 text-blue-400 relative z-10" />
                </div>
              </div>
              <h2 className="text-2xl font-extrabold text-white tracking-tight">Alex Student</h2>
              <div className="flex items-center gap-1.5 mt-1 text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
                <Award className="w-3.5 h-3.5" />
                <span className="text-xs font-bold uppercase tracking-wider">Pro Member</span>
              </div>
            </div>

            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-4 bg-white/5 border border-white/5 p-3.5 rounded-2xl hover:bg-white/10 transition-colors">
                <div className="p-2 bg-white/5 rounded-xl text-gray-400"><Mail className="w-4 h-4" /></div>
                <span className="text-gray-200 text-sm font-medium">alex.student@example.com</span>
              </div>
              <div className="flex items-center gap-4 bg-white/5 border border-white/5 p-3.5 rounded-2xl hover:bg-white/10 transition-colors">
                <div className="p-2 bg-white/5 rounded-xl text-gray-400"><Calendar className="w-4 h-4" /></div>
                <span className="text-gray-200 text-sm font-medium">Joined September 2023</span>
              </div>
              <div className="flex items-center gap-4 bg-white/5 border border-white/5 p-3.5 rounded-2xl hover:bg-white/10 transition-colors">
                <div className="p-2 bg-white/5 rounded-xl text-gray-400"><MapPin className="w-4 h-4" /></div>
                <span className="text-gray-200 text-sm font-medium">San Francisco, CA</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
